"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { CURRENCIES } from "@/lib/currency";
import { contactSearchFilter } from "@/lib/contacts/search-filter";
import {
  CONTACT_PICKER_LIMIT,
  withSelectedContact,
} from "@/lib/contacts/contact-picker";
import type {
  ActivityLog,
  Contact,
  ContactNote,
  Conversation,
  Deal,
  DealStatus,
  FollowUpTask,
  Message,
  PipelineStage,
  Profile,
  Tag,
} from "@/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Bell,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

interface DealFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deal?: Deal | null;
  pipelineId: string;
  stages: PipelineStage[];
  defaultStageId?: string;
  onSaved: () => void;
}

export function DealForm({
  open,
  onOpenChange,
  deal,
  pipelineId,
  stages,
  defaultStageId,
  onSaved,
}: DealFormProps) {
  const t = useTranslations("Pipelines.form");
  const supabase = createClient();
  const { accountId, defaultCurrency } = useAuth();

  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [currency, setCurrency] = useState(defaultCurrency);
  const [contactId, setContactId] = useState("");
  const [stageId, setStageId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [expectedCloseDate, setExpectedCloseDate] = useState("");
  const [nextFollowupAt, setNextFollowupAt] = useState("");
  const [followupNote, setFollowupNote] = useState("");
  const [notes, setNotes] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "chat" | "timeline">("details");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactSearch, setContactSearch] = useState("");
  const [pickedContact, setPickedContact] = useState<Contact | null>(null);
  const contactSearchSeq = useRef(0);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [linkedConversation, setLinkedConversation] =
    useState<Conversation | null>(null);
  const [recentMessages, setRecentMessages] = useState<Message[]>([]);
  const [contactTags, setContactTags] = useState<Tag[]>([]);
  const [followupTasks, setFollowupTasks] = useState<FollowUpTask[]>([]);
  const [contactNotes, setContactNotes] = useState<ContactNote[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [newActivityNote, setNewActivityNote] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  const [saving, setSaving] = useState(false);
  const [statusAction, setStatusAction] = useState<DealStatus | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function toLocalInputValue(iso?: string | null): string {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // Reset the form fields every time the sheet opens or its input
  // props change. This is a legitimate prop-driven sync; the rule is
  // over-cautious here, hence the block-level disable.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!open) return;
    setConfirmDelete(false);
    setContactSearch("");
    setActiveTab("details");
    setNewActivityNote("");
    setPickedContact(deal?.contact ?? null);
    if (deal) {
      setTitle(deal.title);
      setValue(String(deal.value ?? ""));
      setCurrency(deal.currency || defaultCurrency);
      // contact_id is nullable when the contact has been deleted
      // (migration 004: ON DELETE SET NULL). "" means "no selection".
      setContactId(deal.contact_id ?? "");
      setStageId(deal.stage_id);
      setAssignedTo(deal.assigned_to ?? "");
      setExpectedCloseDate(deal.expected_close_date ?? "");
      setNextFollowupAt(toLocalInputValue(deal.next_followup_at));
      setFollowupNote(deal.followup_note ?? "");
      setNotes(deal.notes ?? "");
    } else {
      setTitle("");
      setValue("");
      setCurrency(defaultCurrency);
      setContactId("");
      setStageId(defaultStageId || stages[0]?.id || "");
      setAssignedTo("");
      setExpectedCloseDate("");
      setNextFollowupAt("");
      setFollowupNote("");
      setNotes("");
    }
  }, [open, deal, defaultStageId, stages, defaultCurrency]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Load supporting data once the sheet is open
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const p = await supabase.from("profiles").select("*").order("full_name");
      if (cancelled) return;
      setProfiles((p.data ?? []) as Profile[]);
    })();
    return () => {
      cancelled = true;
    };
  }, [open, supabase]);

  useEffect(() => {
    if (!open || !accountId) return;
    const seq = ++contactSearchSeq.current;
    const timer = setTimeout(async () => {
      let query = supabase
        .from("contacts")
        .select("*")
        .eq("account_id", accountId)
        .order("name")
        .limit(CONTACT_PICKER_LIMIT);
      const filter = contactSearchFilter(contactSearch);
      if (filter) query = query.or(filter);
      const { data, error } = await query;
      if (seq !== contactSearchSeq.current || error) return;
      setContacts((data ?? []) as Contact[]);
    }, contactSearch ? 250 : 0);
    return () => clearTimeout(timer);
  }, [open, accountId, contactSearch, supabase]);

  const contactOptions = withSelectedContact(
    contacts,
    contacts.find((c) => c.id === contactId) ??
      (pickedContact?.id === contactId ? pickedContact : null),
  );

  // Fetch linked conversation, recent messages, contact tags, tasks, and activity timeline.
  const loadContextForContact = async (cId: string, dId?: string) => {
    const [convRes, ctRes, notesRes, tasksRes, actRes] = await Promise.all([
      supabase
        .from("conversations")
        .select("*")
        .eq("contact_id", cId)
        .order("last_message_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("contact_tags")
        .select("*, tags(*)")
        .eq("contact_id", cId),
      supabase
        .from("contact_notes")
        .select("*")
        .eq("contact_id", cId)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("follow_up_tasks")
        .select("*")
        .eq("contact_id", cId)
        .order("due_at", { ascending: true })
        .limit(20),
      accountId
        ? supabase
            .from("activity_logs")
            .select("*")
            .eq("account_id", accountId)
            .order("created_at", { ascending: false })
            .limit(40)
        : Promise.resolve({ data: [] }),
    ]);

    const conv = (convRes.data as Conversation | null) ?? null;
    setLinkedConversation(conv);

    if (conv) {
      const { data: msgRows } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conv.id)
        .order("created_at", { ascending: false })
        .limit(15);
      setRecentMessages(((msgRows ?? []) as Message[]).reverse());
    } else {
      setRecentMessages([]);
    }

    const seenTagIds = new Set<string>();
    const extractedTags: Tag[] = [];
    for (const row of (ctRes.data ?? []) as Array<{ tags?: Tag | null }>) {
      if (row.tags && !seenTagIds.has(row.tags.id)) {
        seenTagIds.add(row.tags.id);
        extractedTags.push(row.tags);
      }
    }
    setContactTags(extractedTags);
    setContactNotes((notesRes.data ?? []) as ContactNote[]);
    setFollowupTasks((tasksRes.data ?? []) as FollowUpTask[]);

    const filteredLogs = ((actRes.data ?? []) as ActivityLog[]).filter(
      (log) =>
        log.entity_id === dId ||
        log.entity_id === cId ||
        (log.metadata && (log.metadata as Record<string, unknown>).contact_id === cId),
    );
    setActivityLogs(filteredLogs);
  };

  useEffect(() => {
    if (!open || !contactId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLinkedConversation(null);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecentMessages([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setContactTags([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setContactNotes([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFollowupTasks([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActivityLogs([]);
      return;
    }
    void loadContextForContact(contactId, deal?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, contactId, deal?.id, accountId]);

  function applyQuickFollowup(hoursFromNow: number) {
    const dt = new Date(Date.now() + hoursFromNow * 60 * 60 * 1000);
    setNextFollowupAt(toLocalInputValue(dt.toISOString()));
  }

  async function handleToggleTask(task: FollowUpTask) {
    const nextStatus = task.status === "done" ? "open" : "done";
    setFollowupTasks((prev) =>
      prev.map((item) => (item.id === task.id ? { ...item, status: nextStatus } : item)),
    );
    await supabase
      .from("follow_up_tasks")
      .update({ status: nextStatus })
      .eq("id", task.id);
  }

  async function handleAddTimelineNote() {
    const body = newActivityNote.trim();
    if (!body || !contactId || !accountId) return;
    setAddingNote(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();
    const userId = session?.user?.id ?? null;

    await supabase.from("contact_notes").insert({
      account_id: accountId,
      contact_id: contactId,
      user_id: userId,
      note_text: body,
    });

    await supabase
      .from("activity_logs")
      .insert({
        account_id: accountId,
        actor_user_id: userId,
        entity_type: deal ? "deal" : "contact",
        entity_id: deal?.id ?? contactId,
        action: "note_added",
        summary: body,
        metadata: { contact_id: contactId, deal_id: deal?.id ?? null },
      })
      .then(() => undefined, () => undefined);

    setNewActivityNote("");
    setAddingNote(false);
    await loadContextForContact(contactId, deal?.id);
  }

  async function handleSave() {
    if (!title.trim() || !contactId || !stageId) {
      toast.error(t("toastRequired"));
      return;
    }
    setSaving(true);

    const parsedFollowupIso = nextFollowupAt
      ? new Date(nextFollowupAt).toISOString()
      : null;

    const payload = {
      title: title.trim(),
      value: parseFloat(value) || 0,
      currency,
      contact_id: contactId,
      pipeline_id: pipelineId,
      stage_id: stageId,
      assigned_to: assignedTo || null,
      notes: notes.trim() || null,
      expected_close_date: expectedCloseDate || null,
      next_followup_at: parsedFollowupIso,
      followup_note: followupNote.trim() || null,
    };

    const {
      data: { session },
    } = await supabase.auth.getSession();
    const user = session?.user;

    let savedDealId = deal?.id ?? null;

    if (deal) {
      const { error } = await supabase
        .from("deals")
        .update(payload)
        .eq("id", deal.id);
      if (error) {
        toast.error(t("toastFailedSave"));
        setSaving(false);
        return;
      }
    } else {
      if (!user) {
        toast.error(t("toastNotSignedIn"));
        setSaving(false);
        return;
      }
      if (!accountId) {
        toast.error(t("toastNotLinked"));
        setSaving(false);
        return;
      }
      const { data: insertedDeal, error } = await supabase
        .from("deals")
        .insert({ ...payload, user_id: user.id, account_id: accountId, status: "open" })
        .select("id")
        .single();
      if (error) {
        toast.error(t("toastFailedCreate"));
        setSaving(false);
        return;
      }
      savedDealId = (insertedDeal as { id?: string } | null)?.id ?? null;
    }

    if (accountId && parsedFollowupIso && parsedFollowupIso !== deal?.next_followup_at) {
      await supabase
        .from("follow_up_tasks")
        .insert({
          account_id: accountId,
          contact_id: contactId,
          deal_id: savedDealId,
          assigned_to: assignedTo || user?.id || null,
          title: followupNote.trim() || `Follow up: ${title.trim()}`,
          due_at: parsedFollowupIso,
          status: "open",
          created_by: user?.id ?? null,
        })
        .then(() => undefined, () => undefined);
    }

    if (accountId && savedDealId) {
      await supabase
        .from("activity_logs")
        .insert({
          account_id: accountId,
          actor_user_id: user?.id ?? null,
          entity_type: "deal",
          entity_id: savedDealId,
          action: deal ? "deal_updated" : "deal_created",
          summary: `${deal ? "Updated" : "Created"} deal "${title.trim()}" (₹${(parseFloat(value) || 0).toLocaleString("en-IN")})`,
          metadata: { contact_id: contactId, deal_id: savedDealId },
        })
        .then(() => undefined, () => undefined);
    }

    setSaving(false);
    toast.success(deal ? t("toastUpdated") : t("toastCreated"));
    onOpenChange(false);
    onSaved();
  }

  async function handleStatusChange(status: DealStatus) {
    if (!deal) return;
    setStatusAction(status);
    const { error } = await supabase
      .from("deals")
      .update({ status })
      .eq("id", deal.id);
    setStatusAction(null);
    if (error) {
      toast.error(t("toastFailedStatus"));
      return;
    }
    toast.success(
      status === "won" ? t("toastMarkedWon") : status === "lost" ? t("toastMarkedLost") : t("toastReopened"),
    );
    onOpenChange(false);
    onSaved();
  }

  async function handleDelete() {
    if (!deal) return;
    setDeleting(true);
    const { error } = await supabase.from("deals").delete().eq("id", deal.id);
    setDeleting(false);
    if (error) {
      toast.error(t("toastFailedDelete"));
      return;
    }
    toast.success(t("toastDeleted"));
    setConfirmDelete(false);
    onOpenChange(false);
    onSaved();
  }

  const activeContact =
    contacts.find((c) => c.id === contactId) ?? pickedContact ?? deal?.contact ?? null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full border-border bg-popover p-0 text-popover-foreground sm:max-w-2xl"
      >
        <div className="flex h-full flex-col">
          <SheetHeader className="border-b border-border/50 px-5 py-4">
            <div className="flex items-center justify-between gap-3 pr-10">
              <SheetTitle className="text-popover-foreground">
                {deal ? t("editDeal") : t("newDeal")}
              </SheetTitle>
              {linkedConversation && (
                <Link
                  href={`/inbox?c=${linkedConversation.id}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Open Chat
                  <ExternalLink className="h-3 w-3" />
                </Link>
              )}
            </div>

            {activeContact && (
              <div className="mt-3 rounded-xl border border-border/70 bg-muted/50 p-3 text-left">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {activeContact.name || activeContact.phone}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {activeContact.phone}
                      </span>
                      {activeContact.city && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {activeContact.city}
                        </span>
                      )}
                      {activeContact.language && (
                        <span className="rounded bg-card px-1.5 py-0.5 text-[10px] font-medium">
                          {activeContact.language}
                        </span>
                      )}
                      {activeContact.lifecycle_stage && (
                        <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium capitalize text-primary">
                          {activeContact.lifecycle_stage}
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      activeContact.opted_in === false
                        ? "bg-red-500/10 text-red-600"
                        : "bg-emerald-500/15 text-emerald-700"
                    }`}
                  >
                    {activeContact.opted_in === false ? "Opted Out" : "Opted In"}
                  </span>
                </div>
                {contactTags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {contactTags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[10px] text-foreground"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: tag.color || "#6366f1" }}
                        />
                        {tag.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="mt-3 flex gap-1 rounded-lg bg-muted p-1">
              {(
                [
                  { id: "details", label: "Deal & Follow-up" },
                  { id: "chat", label: `Chat (${recentMessages.length})` },
                  {
                    id: "timeline",
                    label: `Timeline (${activityLogs.length + followupTasks.length + contactNotes.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {activeTab === "details" && (
              <>
            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("title")}</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("titlePlaceholder")}
                className="border-border bg-muted text-foreground"
              />
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("contact")}</Label>
              <Input
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder={t("searchContacts")}
                className="border-border bg-muted text-foreground"
              />
              <select
                value={contactId}
                onChange={(e) => {
                  setContactId(e.target.value);
                  setPickedContact(
                    contactOptions.find((c) => c.id === e.target.value) ?? null,
                  );
                }}
                className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="">{t("selectContact")}</option>
                {contactOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name || c.phone}
                  </option>
                ))}
              </select>

              {linkedConversation && (
                <Link
                  href="/inbox"
                  className="mt-1 inline-flex items-center gap-1.5 self-start rounded-md bg-primary/10 px-2 py-1 text-xs text-primary hover:bg-primary/20"
                >
                  <MessageSquare className="h-3 w-3" />
                  {t("linkToConversation")}
                </Link>
              )}
            </div>

            <div className="grid grid-cols-[1fr_110px] gap-3">
              <div className="grid gap-2">
                <Label className="text-muted-foreground">{t("value")}</Label>
                <div className="relative">
                  <DollarSign className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="0"
                    className="border-border bg-muted pl-7 text-foreground"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label className="text-muted-foreground">{t("currency")}</Label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("expectedCloseDate")}</Label>
              <Input
                type="date"
                value={expectedCloseDate}
                onChange={(e) => setExpectedCloseDate(e.target.value)}
                className="border-border bg-muted text-foreground"
              />
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("stage")}</Label>
              <select
                value={stageId}
                onChange={(e) => setStageId(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                {stages.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("assignedTo")}</Label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="">{t("unassigned")}</option>
                {profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.full_name || p.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">Next Follow-up Reminder</Label>
              <Input
                type="datetime-local"
                value={nextFollowupAt}
                onChange={(e) => setNextFollowupAt(e.target.value)}
                className="border-border bg-muted text-foreground"
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "+24h", hours: 24 },
                  { label: "+3 days", hours: 72 },
                  { label: "+7 days", hours: 168 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyQuickFollowup(preset.hours)}
                    className="rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
                  >
                    <Clock className="mr-1 inline h-3 w-3" />
                    {preset.label}
                  </button>
                ))}
                {nextFollowupAt && (
                  <button
                    type="button"
                    onClick={() => setNextFollowupAt("")}
                    className="rounded-md px-2 py-0.5 text-[11px] text-red-500 hover:bg-red-500/10"
                  >
                    Clear
                  </button>
                )}
              </div>
              <Input
                value={followupNote}
                onChange={(e) => setFollowupNote(e.target.value)}
                placeholder="Reminder note (e.g., Call to confirm batch timing & fee receipt)"
                className="border-border bg-muted text-foreground"
              />
            </div>

            <div className="grid gap-2">
              <Label className="text-muted-foreground">{t("notes")}</Label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t("notesPlaceholder")}
                className="min-h-[90px] border-border bg-muted text-foreground"
              />
            </div>

            {deal && (
              <div className="space-y-2 rounded-lg border border-border bg-muted/50 p-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t("status")}
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={() => handleStatusChange("won")}
                    disabled={!!statusAction || deal.status === "won"}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {statusAction === "won" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Check className="mr-1 h-4 w-4" />
                        {t("markAsWon")}
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleStatusChange("lost")}
                    disabled={!!statusAction || deal.status === "lost"}
                    className="flex-1 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {statusAction === "lost" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <X className="mr-1 h-4 w-4" />
                        {t("markAsLost")}
                      </>
                    )}
                  </Button>
                </div>
                {deal.status && deal.status !== "open" && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => handleStatusChange("open")}
                    disabled={!!statusAction}
                    className="w-full text-muted-foreground hover:text-foreground"
                  >
                    {t("reopenDeal")}
                  </Button>
                )}
              </div>
            )}
              </>
            )}

            {activeTab === "chat" && (
              <div className="space-y-3">
                {recentMessages.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
                    No WhatsApp chat messages found for this contact yet.
                  </div>
                ) : (
                  <div className="space-y-2 rounded-xl border border-border bg-muted/30 p-3">
                    {recentMessages.map((msg) => {
                      const outbound = msg.sender_type === "agent";
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            outbound ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-xl px-3 py-2 text-xs ${
                              msg.is_internal
                                ? "border border-amber-400/50 bg-amber-50 text-amber-950"
                                : outbound
                                  ? "bg-primary text-primary-foreground"
                                  : "border border-border bg-card text-foreground"
                            }`}
                          >
                            {msg.is_internal && (
                              <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                                Internal Note
                              </p>
                            )}
                            <p className="whitespace-pre-wrap">
                              {msg.content_text ?? `[${msg.content_type}]`}
                            </p>
                            <p className="mt-1 text-[10px] opacity-70">
                              {new Date(msg.created_at).toLocaleString("en-IN", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {linkedConversation && (
                  <Link
                    href={`/inbox?c=${linkedConversation.id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Reply in Shared Inbox
                  </Link>
                )}
              </div>
            )}

            {activeTab === "timeline" && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newActivityNote}
                    onChange={(e) => setNewActivityNote(e.target.value)}
                    placeholder="Add internal note or call update..."
                    className="border-border bg-muted text-foreground"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void handleAddTimelineNote();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => void handleAddTimelineNote()}
                    disabled={addingNote || !newActivityNote.trim() || !contactId}
                    size="sm"
                    className="shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {followupTasks.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Follow-up Tasks
                    </p>
                    {followupTasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => void handleToggleTask(task)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-left hover:bg-muted"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              task.status === "done"
                                ? "text-emerald-600"
                                : "text-muted-foreground"
                            }`}
                          />
                          <div className="min-w-0">
                            <p
                              className={`truncate text-xs font-medium ${
                                task.status === "done" ? "line-through text-muted-foreground" : "text-foreground"
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              Due{" "}
                              {new Date(task.due_at).toLocaleString("en-IN", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded bg-card px-1.5 py-0.5 text-[10px] capitalize text-muted-foreground">
                          {task.status}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Activity History
                  </p>
                  {activityLogs.length === 0 && contactNotes.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border py-8 text-center text-xs text-muted-foreground">
                      No activity recorded yet.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {[
                        ...activityLogs.map((a) => ({
                          id: `act-${a.id}`,
                          kind: a.action,
                          text: a.summary,
                          at: a.created_at,
                        })),
                        ...contactNotes.map((n) => ({
                          id: `note-${n.id}`,
                          kind: "note",
                          text: n.note_text,
                          at: n.created_at,
                        })),
                      ]
                        .sort((a, b) => b.at.localeCompare(a.at))
                        .map((entry) => (
                          <div
                            key={entry.id}
                            className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-card/70 px-3 py-2 text-xs"
                          >
                            <Bell className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <div className="min-w-0 flex-1">
                              <p className="text-foreground">{entry.text}</p>
                              <p className="mt-0.5 text-[10px] text-muted-foreground">
                                {entry.kind.replace(/_/g, " ")} •{" "}
                                {new Date(entry.at).toLocaleString("en-IN", {
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border/50 bg-popover/80 p-4">
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1 border-border bg-transparent text-muted-foreground hover:bg-muted"
              >
                {t("cancel")}
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving || !title.trim() || !contactId || !stageId}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {saving ? t("saving") : deal ? t("saveChanges") : t("createDeal")}
              </Button>
            </div>

            {deal &&
              (confirmDelete ? (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs">
                  <span className="text-red-300">{t("deletePrompt")}</span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      disabled={deleting}
                      className="rounded px-2 py-1 text-muted-foreground hover:bg-muted"
                    >
                      {t("cancel")}
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={deleting}
                      className="rounded bg-red-600 px-2 py-1 font-medium text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {deleting ? t("deleting") : t("confirm")}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="mt-3 flex w-full items-center justify-center gap-1 text-xs text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-3 w-3" />
                  {t("deleteDeal")}
                </button>
              ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
