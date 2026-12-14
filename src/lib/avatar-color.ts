// Quiet, on-brand avatar tints so a chat list isn't a column of identical
// green circles. Every colour keeps white initials above 4.5:1 contrast.
const AVATAR_COLORS = ['#0b5d4f', '#1d6fb8', '#9a5b13', '#5b6b2f', '#2b5f7a', '#7a3e65'] as const;

/** Stable colour for a contact: the same seed always gets the same tint. */
export function avatarColor(seed: string | null | undefined): string {
  if (!seed) return AVATAR_COLORS[0];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
