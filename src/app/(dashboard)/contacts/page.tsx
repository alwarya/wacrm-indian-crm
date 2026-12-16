'use client';

import Link from 'next/link';
import { useState, useEffect, useCallback, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import type { Contact, Tag, ContactTag, AccountMember } from '@/types';
import { computeContactCrmMetrics, type ContactCrmMetrics } from '@/lib/contacts/crm-metrics';
import { addContactTag } from '@/lib/contacts/tag-api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Search,
  Plus,
  Upload,
  MoreHorizontal,
  Pencil,
  Trash2,
  Loader2,
  Users,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Filter,
  X,
  Download,
  Tag as TagIcon,
  UserPlus,
  SearchX,
  Radio,
} from 'lucide-react';
import { ContactsGettingStarted } from '@/components/contacts/getting-started-card';
import { ContactForm } from '@/components/contacts/contact-form';
import { ContactDetailView } from '@/components/contacts/contact-detail-view';
import { ImportModal } from '@/components/contacts/import-modal';
import { CustomFieldsManager } from '@/components/contacts/custom-fields-manager';
import { useCan } from '@/hooks/use-can';
import { GatedButton } from '@/components/ui/gated-button';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { useLocale, useTranslations } from 'next-intl';
import {
  contactSearchFilter,
  contactSearchPattern,
} from '@/lib/contacts/search-filter';
import { pageAfterRangeError, pageAfterShrink } from '@/lib/contacts/page-bounds';
import { csvCell } from '@/lib/csv/cell';
import { formatPhoneDisplay } from '@/lib/whatsapp/wa-identity';

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

interface ContactWithTags extends Contact {
  tags?: Tag[];
}

export default function ContactsPage() {
  const t = useTranslations('Contacts.page');
  const locale = useLocale();
  const tGate = useTranslations('GatedButton');
  const supabase = createClient();
  const canEdit = useCan('send-messages');
  const canEditSettings = useCan('edit-settings');

  const [contacts, setContacts] = useState<ContactWithTags[]>([]);
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<number>(25);
  const [totalCount, setTotalCount] = useState(0);
  // Tag filter — contacts shown must have ANY of these tags (OR).
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [optInFilter, setOptInFilter] = useState<string>('all');
  const [members, setMembers] = useState<AccountMember[]>([]);
  const [bulkBusy, setBulkBusy] = useState(false);

  // Modals
  const [formOpen, setFormOpen] = useState(false);
  const [editContact, setEditContact] = useState<Contact | null>(null);
  const [editContactTags, setEditContactTags] = useState<ContactTag[]>([]);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailContactId, setDetailContactId] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [customFieldsOpen, setCustomFieldsOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Bulk selection (page-scoped — only the loaded rows are selectable)
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  // All tags for display
  const [tagsMap, setTagsMap] = useState<Record<string, Tag>>({});
  const [crmMetricsMap, setCrmMetricsMap] = useState<Record<string, ContactCrmMetrics>>({});

  // Guards against out-of-order fetch responses: each fetchContacts run
  // claims a sequence number and only the latest is allowed to commit its
  // results. Without this, rapidly toggling tag filters could let a slower
  // earlier request resolve last and render stale rows.
  const fetchSeq = useRef(0);

  const fetchTags = useCallback(async () => {
    const { data } = await supabase.from('tags').select('*');
    if (data) {
      const map: Record<string, Tag> = {};
      data.forEach((t) => (map[t.id] = t));
      setTagsMap(map);
      // Drop any filter selections whose tag no longer exists (e.g. a tag
      // deleted elsewhere) so it can't linger invisibly in the query.
      setSelectedTagIds((prev) => {
        const pruned = prev.filter((id) => map[id]);
        return pruned.length === prev.length ? prev : pruned;
      });
    }
  }, [supabase]);

  const fetchContacts = useCallback(async () => {
    const seq = ++fetchSeq.current;
    setLoading(true);
    // The visible rows are about to change — drop any selection that
    // referred to the old page/search results so the bulk bar can't
    // act on rows the user can no longer see.
    setSelected(new Set());

    const from = page * pageSize;
    const to = from + pageSize - 1;
    const term = search.trim();

    let contactRows: Contact[];
    let count: number;
    let countIsExact = true;

    if (selectedTagIds.length > 0) {
      // Tag filter active — resolve it server-side (join + distinct +
      // windowed total count + pagination) so a tag covering many
      // contacts can't silently truncate the result or overflow an IN
      // clause. See migration 025_filter_contacts_by_tags.
      const { data, error } = await supabase.rpc('filter_contacts_by_tags', {
        p_tag_ids: selectedTagIds,
        p_search: contactSearchPattern(term),
        p_limit: pageSize,
        p_offset: from,
      });
      if (seq !== fetchSeq.current) return; // superseded by a newer fetch
      if (error) {
        toast.error(t('toastFailedLoad'));
        setLoading(false);
        return;
      }
      const rows = (data ?? []) as { contact: Contact; total_count: number }[];
      contactRows = rows.map((r) => r.contact);
      count = rows.length > 0 ? Number(rows[0].total_count) : 0;
      countIsExact = rows.length > 0;
    } else {
      let query = supabase
        .from('contacts')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to);

      const searchFilter = contactSearchFilter(term, { includeEmail: true });
      if (searchFilter) query = query.or(searchFilter);
      if (stageFilter !== 'all') query = query.eq('lifecycle_stage', stageFilter);
      if (languageFilter !== 'all') query = query.eq('language', languageFilter);
      if (optInFilter === 'opted_in') query = query.eq('opted_in', true);
      if (optInFilter === 'opted_out') query = query.eq('opted_in', false);

      const { data, count: exactCount, error } = await query;
      if (seq !== fetchSeq.current) return; // superseded by a newer fetch
      const pageInRange = error
        ? pageAfterRangeError(page, pageSize, error)
        : null;
      if (pageInRange !== null && pageInRange !== page) {
        setPage(pageInRange);
        return;
      }
      if (error) {
        toast.error(t('toastFailedLoad'));
        setLoading(false);
        return;
      }
      contactRows = data ?? [];
      count = exactCount ?? 0;
    }

    setTotalCount(count);

    const boundedPage = pageAfterShrink(page, count, pageSize, countIsExact);
    if (contactRows.length === 0 && boundedPage !== page) {
      setPage(boundedPage);
      return;
    }

    if (contactRows.length === 0) {
      setContacts([]);
      setLoading(false);
      return;
    }

    // Fetch tags and deals for these contacts in parallel
    const contactIds = contactRows.map((c) => c.id);
    const [{ data: contactTags }, { data: contactDeals }, { data: noteRows }] = await Promise.all([
      supabase
        .from('contact_tags')
        .select('contact_id, tag_id')
        .in('contact_id', contactIds),
      supabase
        .from('deals')
        .select('contact_id, title, value, status, created_at')
        .in('contact_id', contactIds)
        .order('created_at', { ascending: false }),
      supabase
        .from('contact_notes')
        .select('contact_id, note_text, created_at')
        .in('contact_id', contactIds)
        .order('created_at', { ascending: false }),
    ]);
    if (seq !== fetchSeq.current) return; // superseded by a newer fetch

    const latestNotes: Record<string, string> = {};
    (noteRows ?? []).forEach((n: { contact_id: string; note_text: string | null }) => {
      if (n.note_text && !latestNotes[n.contact_id]) latestNotes[n.contact_id] = n.note_text;
    });
    setNotesMap(latestNotes);

    const dealsByContact: Record<string, Array<{ title?: string | null; value?: number | null; status?: string | null; created_at?: string | null }>> = {};
    (contactDeals ?? []).forEach((d: { contact_id?: string | null; title?: string | null; value?: number | null; status?: string | null; created_at?: string | null }) => {
      if (!d.contact_id) return;
      if (!dealsByContact[d.contact_id]) dealsByContact[d.contact_id] = [];
      dealsByContact[d.contact_id].push(d);
    });
    const nextMetrics: Record<string, ContactCrmMetrics> = {};
    contactRows.forEach((c) => {
      nextMetrics[c.id] = computeContactCrmMetrics({
        lastContactedAt: c.last_contacted_at,
        createdAt: c.created_at,
        deals: dealsByContact[c.id] ?? [],
      });
    });
    setCrmMetricsMap(nextMetrics);

    const tagsByContact: Record<string, string[]> = {};
    contactTags?.forEach((ct) => {
      if (!tagsByContact[ct.contact_id]) tagsByContact[ct.contact_id] = [];
      tagsByContact[ct.contact_id].push(ct.tag_id);
    });

    const enriched: ContactWithTags[] = contactRows.map((c) => ({
      ...c,
      tags: (tagsByContact[c.id] ?? [])
        .map((tid) => tagsMap[tid])
        .filter(Boolean),
    }));

    setContacts(enriched);
    setLoading(false);
  }, [supabase, page, pageSize, search, selectedTagIds, stageFilter, languageFilter, optInFilter, tagsMap, t]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/account/members', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: { members?: AccountMember[] } | null) => {
        if (!cancelled && json?.members) setMembers(json.members);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Load-once-on-mount-ish data fetches. Each setter inside runs
  // inside an async promise completion (Supabase await), not
  // synchronously in the effect body, so the cascade the lint rule
  // warns about doesn't apply here.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTags();
  }, [fetchTags]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchContacts();
  }, [fetchContacts]);

  function openAddForm() {
    setEditContact(null);
    setEditContactTags([]);
    setFormOpen(true);
  }

  async function openEditForm(contact: Contact) {
    const { data } = await supabase
      .from('contact_tags')
      .select('*')
      .eq('contact_id', contact.id);
    setEditContact(contact);
    setEditContactTags(data ?? []);
    setFormOpen(true);
  }

  function openDetail(contactId: string) {
    setDetailContactId(contactId);
    setDetailOpen(true);
  }

  function confirmDelete(contact: Contact) {
    setDeleteTarget(contact);
    setDeleteConfirmOpen(true);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', deleteTarget.id);

    if (error) {
      toast.error(t('toastFailedDelete'));
    } else {
      toast.success(t('toastDeleted'));
      fetchContacts();
    }

    setDeleting(false);
    setDeleteConfirmOpen(false);
    setDeleteTarget(null);
  }

  const allOnPageSelected =
    contacts.length > 0 && contacts.every((c) => selected.has(c.id));
  const someOnPageSelected = contacts.some((c) => selected.has(c.id));

  function toggleSelectAll() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        contacts.forEach((c) => next.delete(c.id));
      } else {
        contacts.forEach((c) => next.add(c.id));
      }
      return next;
    });
  }

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleBulkDelete() {
    const ids = [...selected];
    if (ids.length === 0) return;
    setDeleting(true);

    const { error } = await supabase.from('contacts').delete().in('id', ids);

    if (error) {
      toast.error(t('toastBulkFailedDelete'));
    } else {
      toast.success(t('toastBulkDeleted', { count: ids.length }));
      setSelected(new Set());
      fetchContacts();
    }

    setDeleting(false);
    setBulkDeleteOpen(false);
  }

  async function handleBulkTag(tagId: string) {
    const ids = [...selected];
    if (ids.length === 0) return;
    setBulkBusy(true);
    try {
      for (const contactId of ids) {
        await addContactTag(contactId, tagId).catch(() => {});
      }
      toast.success(`Tagged ${ids.length} contact(s)`);
      setSelected(new Set());
      fetchContacts();
    } catch {
      toast.error('Failed to bulk tag contacts');
    } finally {
      setBulkBusy(false);
    }
  }

  async function handleBulkAssign(agentUserId: string) {
    const ids = [...selected];
    if (ids.length === 0) return;
    setBulkBusy(true);
    try {
      const { error } = await supabase
        .from('contacts')
        .update({ assigned_agent_id: agentUserId })
        .in('id', ids);
      if (error) throw error;
      await supabase
        .from('conversations')
        .update({ assigned_agent_id: agentUserId })
        .in('contact_id', ids);
      toast.success(`Assigned ${ids.length} contact(s)`);
      setSelected(new Set());
      fetchContacts();
    } catch {
      toast.error('Failed to bulk assign contacts');
    } finally {
      setBulkBusy(false);
    }
  }

  function handleExportCsv() {
    const headers = [
      'Name',
      'Phone',
      'Email',
      'City',
      'Company',
      'Source',
      'Lead Source',
      'Language',
      'Lifecycle Stage',
      'Opted In',
      'Tags',
      'Last Contacted',
    ];
    const escapeCell = (v: unknown) => csvCell(v);
    const rows = contacts.map((c) => [
      c.name ?? '',
      c.phone,
      c.email ?? '',
      c.city ?? '',
      c.company ?? '',
      c.source ?? 'manual',
      c.lead_source ?? '',
      c.language ?? 'English',
      c.lifecycle_stage ?? 'lead',
      c.opted_in === false ? 'No' : 'Yes',
      (c.tags ?? []).map((tg) => tg.name).join('; '),
      c.last_contacted_at ?? c.created_at,
    ]);
    const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `folloup-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${contacts.length} contacts`);
  }

  const totalPages = Math.ceil(totalCount / pageSize);
  const hasNext = page < totalPages - 1;
  const hasPrev = page > 0;

  // Tag filter helpers. Every change resets to page 0 — the result set
  // shrinks/grows so page N may no longer be valid (mirrors the search box).
  const allTags = Object.values(tagsMap).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedTagIds.length > 0 ||
    stageFilter !== 'all' ||
    languageFilter !== 'all' ||
    optInFilter !== 'all';

  function toggleTagFilter(tagId: string) {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId]
    );
    setPage(0);
  }

  function clearTagFilters() {
    setSelectedTagIds([]);
    setPage(0);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-primary">{t('title')}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {totalCount > 0 ? t('subtitle', { count: totalCount }) : t('subtitleZero')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            onClick={handleExportCsv}
            disabled={contacts.length === 0}
            className="border-border text-muted-foreground hover:bg-muted"
          >
            <Download className="size-4" />
            {t('exportCsv')}
          </Button>
          {canEditSettings && (
            <Button
              variant="outline"
              onClick={() => setCustomFieldsOpen(true)}
              className="border-border text-muted-foreground hover:bg-muted"
            >
              <SlidersHorizontal className="size-4" />
              {t('customFieldsBtn')}
            </Button>
          )}
          <GatedButton
            variant="outline"
            canAct={canEdit}
            gateReason={tGate('reasons.addOrImportContacts')}
            onClick={() => setImportOpen(true)}
            className="border-border text-muted-foreground hover:bg-muted"
          >
            <Upload className="size-4" />
            {t('importBtn')}
          </GatedButton>
          <GatedButton
            canAct={canEdit}
            gateReason={tGate('reasons.addOrImportContacts')}
            onClick={openAddForm}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Plus className="size-4" />
            {t('addContactBtn')}
          </GatedButton>
        </div>
      </div>

      {/* With no contacts at all, the empty state below is the one next step. */}
      {canEdit && totalCount > 0 && totalCount < 3 && !hasActiveFilters && (
        <ContactsGettingStarted onImport={() => setImportOpen(true)} onAdd={openAddForm} />
      )}

      {/* Search + tag filter */}
      <div className="space-y-2">
        {/* Phones: search on its own row, the four filters two by two. */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-row">
          <div className="relative col-span-2 w-full sm:max-w-sm">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                // Reset pagination when the query changes — the result
                // set shrinks/grows, page N may no longer be valid.
                setPage(0);
              }}
              placeholder={t('searchPlaceholder')}
              className="pl-8 bg-card border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  className="h-10 min-w-0 border-border text-muted-foreground hover:bg-muted sm:shrink-0"
                />
              }
            >
              <Filter className="size-4" />
              {t('filterByTags')}
              {selectedTagIds.length > 0 && (
                <span className="ml-1 inline-flex items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                  {selectedTagIds.length}
                </span>
              )}
            </PopoverTrigger>
            <PopoverContent align="start" className="w-64 p-0">
              <div className="flex items-center justify-between px-3 py-2 border-b border-border">
                <span className="text-sm font-medium text-popover-foreground">
                  {t('filterByTags')}
                </span>
                {selectedTagIds.length > 0 && (
                  <button
                    onClick={clearTagFilters}
                    className="text-xs text-muted-foreground hover:text-foreground"
                  >
                    {t('clearAll')}
                  </button>
                )}
              </div>
              {allTags.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground text-center">
                  {t('noTagsYet')}
                </p>
              ) : (
                <div className="max-h-64 overflow-y-auto py-1">
                  {allTags.map((tag) => (
                    <label
                      key={tag.id}
                      className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer hover:bg-muted/50"
                    >
                      <Checkbox
                        checked={selectedTagIds.includes(tag.id)}
                        onCheckedChange={() => toggleTagFilter(tag.id)}
                        aria-label={t('filterByTag', { name: tag.name })}
                      />
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: tag.color }}
                      />
                      <span className="text-sm text-popover-foreground truncate">
                        {tag.name}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </PopoverContent>
          </Popover>

          <select
            aria-label="Filter by lifecycle stage"
            value={stageFilter}
            onChange={(e) => {
              setStageFilter(e.target.value);
              setPage(0);
            }}
            className="h-10 min-w-0 rounded-lg border border-border bg-[#f1f5f5] dark:bg-muted px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="all">{t('filterAllStages')}</option>
            <option value="lead">{t('stageLead')}</option>
            <option value="prospect">{t('stageProspect')}</option>
            <option value="customer">{t('stageCustomer')}</option>
            <option value="repeat">{t('stageRepeat')}</option>
            <option value="churned">{t('stageChurned')}</option>
          </select>

          <select
            aria-label="Filter by language"
            value={languageFilter}
            onChange={(e) => {
              setLanguageFilter(e.target.value);
              setPage(0);
            }}
            className="h-10 min-w-0 rounded-lg border border-border bg-[#f1f5f5] dark:bg-muted px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="all">{t('filterAllLanguages')}</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Hinglish">Hinglish</option>
          </select>

          <select
            aria-label="Filter by opt-in status"
            value={optInFilter}
            onChange={(e) => {
              setOptInFilter(e.target.value);
              setPage(0);
            }}
            className="h-10 min-w-0 rounded-lg border border-border bg-[#f1f5f5] dark:bg-muted px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="all">{t('filterAllConsent')}</option>
            <option value="opted_in">{t('consentIn')}</option>
            <option value="opted_out">{t('consentOut')}</option>
          </select>
        </div>

        {/* Active tag-filter chips */}
        {selectedTagIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedTagIds.map((id) => {
              const tag = tagsMap[id];
              if (!tag) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: tag.color + '20',
                    color: tag.color,
                  }}
                >
                  {tag.name}
                  <button
                    onClick={() => toggleTagFilter(id)}
                    aria-label={t('removeTagFilter', { name: tag.name })}
                    className="hover:opacity-70"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              );
            })}
            <button
              onClick={clearTagFilters}
              className="text-xs text-muted-foreground hover:text-foreground px-1"
            >
              {t('clearAll')}
            </button>
          </div>
        )}
      </div>

      {/* Bulk action bar: only once a row is selected. */}
      {selected.size > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card px-4 py-2 shadow-[0_1px_2px_rgba(11,20,26,0.06)]">
          <p className="text-sm text-foreground">
            {selected.size > 0
              ? t('selectedCount', { count: selected.size })
              : t('bulkHint')}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {allTags.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" disabled={!canEdit || bulkBusy || selected.size === 0} />
                  }
                >
                  <TagIcon className="size-4" />
                  {t('bulkTag')}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {allTags.map((tg) => (
                    <DropdownMenuItem
                      key={tg.id}
                      onClick={() => void handleBulkTag(tg.id)}
                    >
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: tg.color }}
                      />
                      {tg.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {members.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" disabled={!canEdit || bulkBusy || selected.size === 0} />
                  }
                >
                  <UserPlus className="size-4" />
                  {t('bulkAssign')}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  {members.map((m) => (
                    <DropdownMenuItem
                      key={m.user_id}
                      onClick={() => void handleBulkAssign(m.user_id)}
                    >
                      {m.full_name || m.email || m.role}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelected(new Set())}
              className="text-muted-foreground hover:text-foreground"
            >
              {t('clearSelection')}
            </Button>
            <Link
              href="/broadcasts/new"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-primary/60 bg-card px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Radio className="size-4" aria-hidden />
              {t('broadcast')}
            </Link>
            <GatedButton
              variant="destructive"
              size="sm"
              canAct={canEdit}
              gateReason={tGate('reasons.deleteContacts')}
              onClick={() => setBulkDeleteOpen(true)}
              disabled={selected.size === 0}
            >
              <Trash2 className="size-4" />
              {t('deleteSelected')}
            </GatedButton>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border/60 shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
        <Table>
          <TableHeader className="bg-[#0b5d4f] [&_th]:text-white">
            <TableRow className="border-transparent hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox
                  className="border-white/80 bg-white/10"
                  checked={allOnPageSelected}
                  indeterminate={!allOnPageSelected && someOnPageSelected}
                  onCheckedChange={toggleSelectAll}
                  disabled={contacts.length === 0}
                  aria-label={t('selectAllOnPage')}
                />
              </TableHead>
              <TableHead className="">{t('tableColumns.name')}</TableHead>
              <TableHead className="hidden sm:table-cell">{t('tableColumns.phone')}</TableHead>
              <TableHead className="hidden 2xl:table-cell">{t('colEmail')}</TableHead>
              <TableHead className="hidden 2xl:table-cell">{t('colNotes')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('colCitySource')}</TableHead>
              <TableHead className="hidden lg:table-cell">{t('colStageLang')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('tableColumns.tags')}</TableHead>
              <TableHead className="hidden xl:table-cell">{t('colSpentLastOrder')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('colLeadScore')}</TableHead>
              <TableHead className="hidden lg:table-cell">{t('colLastContacted')}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              [0, 1, 2, 3, 4, 5].map((i) => (
                <TableRow key={i} className="border-border hover:bg-transparent" aria-hidden>
                  <TableCell><Skeleton className="size-4 rounded" /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-9 shrink-0 rounded-full" />
                      <div className="space-y-1.5">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-20 sm:hidden" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-28" /></TableCell>
                  <TableCell className="hidden 2xl:table-cell"><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell className="hidden 2xl:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-16 rounded-full" /></TableCell>
                  <TableCell className="hidden xl:table-cell"><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-12 rounded-full" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell />
                </TableRow>
              ))
            ) : contacts.length === 0 ? (
              <TableRow className="border-border hover:bg-transparent">
                <TableCell colSpan={10} className="whitespace-normal p-0">
                  {hasActiveFilters ? (
                    <EmptyState
                      icon={SearchX}
                      title={t('noContactsMatch')}
                      action={
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSearch('');
                            setSelectedTagIds([]);
                            setStageFilter('all');
                            setLanguageFilter('all');
                            setOptInFilter('all');
                            setPage(0);
                          }}
                        >
                          {t('clearFilters')}
                        </Button>
                      }
                    />
                  ) : (
                    <EmptyState
                      icon={Users}
                      title={t('emptyTitle')}
                      hint={t('emptyDesc')}
                      action={
                        <GatedButton
                          canAct={canEdit}
                          gateReason={tGate('reasons.addOrImportContacts')}
                          variant="outline"
                          onClick={openAddForm}
                        >
                          <UserPlus className="size-4" aria-hidden />
                          {t('addContactBtn')}
                        </GatedButton>
                      }
                    />
                  )}
                </TableCell>
              </TableRow>
            ) : (
              contacts.map((contact) => (
                <TableRow
                  key={contact.id}
                  className="border-border hover:bg-muted/50 cursor-pointer"
                  onClick={() => openDetail(contact.id)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selected.has(contact.id)}
                      onCheckedChange={() => toggleSelect(contact.id)}
                      aria-label={t('selectContact', { name: contact.name || contact.phone })}
                    />
                  </TableCell>
                  <TableCell className="text-foreground font-medium">
                    <div>
                      <span>{contact.name || <span className="text-muted-foreground italic">{t('unnamed')}</span>}</span>
                      {contact.company && (
                        <p className="text-xs font-normal text-muted-foreground truncate max-w-44">
                          {contact.company}
                        </p>
                      )}
                      {/* Phones: the number sits under the name (no Phone column). */}
                      <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-normal tabular-nums text-muted-foreground sm:hidden">
                        <span className="whitespace-nowrap">{formatPhoneDisplay(contact.phone)}</span>
                        {contact.opted_in === false && (
                          <span className="rounded bg-red-500/15 px-1.5 py-px text-xs font-medium text-red-600">{t('consentOut')}</span>
                        )}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground text-[13px] tabular-nums sm:table-cell">
                    <div className="flex flex-col gap-0.5">
                      <span className="whitespace-nowrap">{formatPhoneDisplay(contact.phone)}</span>
                      <span
                        className={
                          contact.opted_in === false
                            ? 'inline-block w-fit rounded bg-red-500/15 px-1.5 py-px font-sans text-xs font-medium text-red-600 dark:text-red-300'
                            : 'inline-block w-fit rounded bg-emerald-500/15 px-1.5 py-px font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300'
                        }
                      >
                        {contact.opted_in === false ? t('consentOut') : t('consentIn')}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden max-w-48 truncate text-xs text-muted-foreground 2xl:table-cell">
                    {contact.email || '—'}
                  </TableCell>
                  <TableCell
                    className="hidden max-w-56 truncate text-xs text-muted-foreground 2xl:table-cell"
                    title={notesMap[contact.id] ?? undefined}
                  >
                    {notesMap[contact.id] || '—'}
                  </TableCell>
                  <TableCell className="text-muted-foreground hidden md:table-cell text-xs">
                    <div>
                      <span className="text-foreground">{contact.city || '—'}</span>
                      <p
                        className="text-xs capitalize text-muted-foreground"
                        title={contact.lead_source ? `Lead source: ${contact.lead_source}` : undefined}
                      >
                        {contact.lead_source || contact.source || 'manual'}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-xs">
                    <div className="flex flex-col gap-0.5">
                      <span className="w-fit rounded bg-primary/10 px-1.5 py-0.5 text-xs font-medium capitalize text-primary">
                        {contact.lifecycle_stage || 'lead'}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {contact.language || 'English'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {contact.tags && contact.tags.length > 0 ? (
                        contact.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag.id}
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: tag.color + '20',
                              color: tag.color,
                            }}
                          >
                            {tag.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted-foreground text-xs">-</span>
                      )}
                      {contact.tags && contact.tags.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                          +{contact.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell text-xs">
                    {(() => {
                      const m = crmMetricsMap[contact.id];
                      return (
                        <div>
                          <p className="font-semibold text-foreground">
                            ₹{(m?.totalSpent ?? 0).toLocaleString('en-IN')}
                          </p>
                          <p className="max-w-[140px] truncate text-xs text-muted-foreground">
                            {m?.lastOrder || '—'}
                          </p>
                        </div>
                      );
                    })()}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {(() => {
                      const score = crmMetricsMap[contact.id]?.leadScore ?? 'Cold';
                      return (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold before:size-1.5 before:rounded-full before:bg-current before:content-[''] ${
                            score === 'Hot'
                              ? 'bg-red-500/15 text-red-600 dark:text-red-300'
                              : score === 'Warm'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                          }`}
                        >
                          {t(`leadScore.${score.toLowerCase()}`)}
                        </span>
                      );
                    })()}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs hidden lg:table-cell">
                    {new Date(contact.last_contacted_at || contact.created_at).toLocaleDateString(locale, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground hover:text-foreground"
                            onClick={(e) => e.stopPropagation()}
                          />
                        }
                      >
                        <MoreHorizontal className="size-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-popover border-border"
                      >
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditForm(contact);
                          }}
                          className="text-popover-foreground focus:bg-muted focus:text-foreground"
                        >
                          <Pencil className="size-4" />
                          {t('editAction')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-border" />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            confirmDelete(contact);
                          }}
                        >
                          <Trash2 className="size-4" />
                          {t('deleteAction')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {t('showingPagination', {
              start: page * pageSize + 1,
              end: Math.min((page + 1) * pageSize, totalCount),
              total: totalCount
            })}
          </p>
          <div className="flex items-center gap-3">
            <label className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
              {t('rowsPerPage')}
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(0);
                }}
                className="h-10 rounded-lg border border-border bg-[#f1f5f5] dark:bg-muted px-2 text-sm text-foreground outline-none focus:border-primary"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              disabled={!hasPrev}
              onClick={() => setPage((p) => p - 1)}
              className="border-border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="text-xs text-muted-foreground px-2">
              {t('pageCount', { page: page + 1, total: totalPages })}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              disabled={!hasNext}
              onClick={() => setPage((p) => p + 1)}
              className="border-border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ChevronRight className="size-4" />
            </Button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Dialog */}
      <ContactForm
        open={formOpen}
        onOpenChange={setFormOpen}
        contact={editContact}
        contactTags={editContactTags}
        onSaved={() => {
          fetchContacts();
          fetchTags();
        }}
        onViewExisting={(id) => {
          setFormOpen(false);
          openDetail(id);
        }}
      />

      {/* Contact Detail Sheet */}
      <ContactDetailView
        open={detailOpen}
        onOpenChange={setDetailOpen}
        contactId={detailContactId}
        onUpdated={fetchContacts}
      />

      {/* Import Modal */}
      <ImportModal
        open={importOpen}
        onOpenChange={setImportOpen}
        onImported={fetchContacts}
      />

      {/* Custom Fields Manager (admin+) */}
      {canEditSettings && (
        <CustomFieldsManager
          open={customFieldsOpen}
          onOpenChange={setCustomFieldsOpen}
        />
      )}

      {/* Delete Confirmation */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="bg-popover border-border text-popover-foreground sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-popover-foreground">{t('deleteContactTitle')}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {t('deleteContactDesc', { name: deleteTarget?.name || deleteTarget?.phone || '' })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="bg-popover border-border">
            <Button
              variant="outline"
              onClick={() => setDeleteConfirmOpen(false)}
              className="border-border text-muted-foreground hover:bg-muted"
            >
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && <Loader2 className="size-4 animate-spin" />}
              {t('deleteBtn')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Bulk Delete Confirmation */}
      <Dialog open={bulkDeleteOpen} onOpenChange={setBulkDeleteOpen}>
        <DialogContent className="bg-popover border-border text-popover-foreground sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-popover-foreground">
              {t('deleteBulkTitle')}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {t('deleteBulkDesc', { count: selected.size })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="bg-popover border-border">
            <Button
              variant="outline"
              onClick={() => setBulkDeleteOpen(false)}
              className="border-border text-muted-foreground hover:bg-muted"
            >
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleBulkDelete}
              disabled={deleting}
            >
              {deleting && <Loader2 className="size-4 animate-spin" />}
              {t('deleteBtn')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
