import {
  Building2,
  Coins,
  FileText,
  HandHeart,
  Inbox,
  KeyRound,
  LayoutGrid,
  Megaphone,
  Palette,
  Receipt,
  PlugZap,
  Shield,
  Tags,
  User,
  UsersRound,
  Webhook,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/**
 * Settings information architecture for the redesigned page.
 *
 * The flat tab strip became a grouped left rail with a new Overview
 * landing. The URL query param stays `?tab=` (deep-linkable, and it
 * keeps the existing links in sidebar.tsx / header.tsx working) — we
 * just map the old values onto the new sections.
 */
export const SETTINGS_SECTIONS = [
  'overview',
  'profile',
  'security',
  'appearance',
  'business',
  'whatsapp',
  'templates',
  'lead-sources',
  'invoices',
  'welcome',
  'quick-replies',
  'inbox',
  'fields',
  'deals',
  'members',
  'api',
  'webhooks',
] as const;

export type SettingsSection = (typeof SETTINGS_SECTIONS)[number];

export const DEFAULT_SECTION: SettingsSection = 'overview';

/** Rail grouping. `adminOnly` items are hidden for non-admins. */
export interface SectionMeta {
  id: SettingsSection;
  label: string;
  icon: LucideIcon;
  group: 'top' | 'shop' | 'messages' | 'team' | 'account' | 'advanced' | 'developer';
}

export const SECTION_META: Record<SettingsSection, SectionMeta> = {
  overview: { id: 'overview', label: 'Overview', icon: LayoutGrid, group: 'top' },
  profile: { id: 'profile', label: 'Your profile', icon: User, group: 'account' },
  security: { id: 'security', label: 'Login & security', icon: Shield, group: 'account' },
  appearance: { id: 'appearance', label: 'Appearance', icon: Palette, group: 'account' },
  business: { id: 'business', label: 'Your shop', icon: Building2, group: 'shop' },
  whatsapp: { id: 'whatsapp', label: 'WhatsApp number', icon: PlugZap, group: 'shop' },
  templates: { id: 'templates', label: 'Message templates', icon: FileText, group: 'messages' },
  'lead-sources': { id: 'lead-sources', label: 'Lead sources', icon: Megaphone, group: 'shop' },
  invoices: { id: 'invoices', label: 'Invoices & products', icon: Receipt, group: 'shop' },
  welcome: { id: 'welcome', label: 'Welcome message', icon: HandHeart, group: 'messages' },
  'quick-replies': { id: 'quick-replies', label: 'Quick replies', icon: Zap, group: 'messages' },
  inbox: { id: 'inbox', label: 'Inbox & auto-reply', icon: Inbox, group: 'messages' },
  fields: { id: 'fields', label: 'Fields & tags', icon: Tags, group: 'advanced' },
  deals: { id: 'deals', label: 'Payments & currency', icon: Coins, group: 'shop' },
  members: { id: 'members', label: 'Team members', icon: UsersRound, group: 'team' },
  api: { id: 'api', label: 'API keys (developers)', icon: KeyRound, group: 'developer' },
  webhooks: { id: 'webhooks', label: 'Webhooks', icon: Webhook, group: 'developer' },
};

export const RAIL_GROUPS: { label: string | null; group: SectionMeta['group'] }[] = [
  { label: null, group: 'top' },
  { label: 'Your shop', group: 'shop' },
  { label: 'Messages', group: 'messages' },
  { label: 'Team', group: 'team' },
  { label: 'Account', group: 'account' },
  { label: 'Advanced', group: 'advanced' },
  { label: 'Developer configuration', group: 'developer' },
];

function isSection(value: string | null): value is SettingsSection {
  return !!value && (SETTINGS_SECTIONS as readonly string[]).includes(value);
}

/**
 * Resolve a raw `?tab=` value to a section. Legacy tabs from the old
 * flat layout collapse onto their new home (Tags + Custom fields → the
 * merged "Fields & tags" section). Anything unknown falls back to the
 * Overview landing.
 */
export function resolveSection(raw: string | null): SettingsSection {
  if (raw === 'tags' || raw === 'custom-fields') return 'fields';
  if (isSection(raw)) return raw;
  return DEFAULT_SECTION;
}
