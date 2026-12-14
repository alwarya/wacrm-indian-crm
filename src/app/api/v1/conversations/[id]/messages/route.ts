// ============================================================
// GET /api/v1/conversations/{id}/messages — list a conversation's
// messages (scope: messages:read), newest first, keyset-paginated.
//
// The conversation is verified to belong to the key's account before
// any message is returned — a foreign or unknown id → 404.
// ============================================================

import { requireApiKey } from '@/lib/auth/api-context';
import { okList, fail, toApiErrorResponse } from '@/lib/api/v1/respond';
import {
  parseListParams,
  keysetFilter,
  buildPage,
} from '@/lib/api/v1/pagination';
import { serializeMessage } from '@/lib/api/v1/conversations';
import { signChatMediaUrl } from '@/lib/storage/chat-media-sign';
import type { Message } from '@/types';

const API_MEDIA_URL_TTL_SECONDS = 60 * 60;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireApiKey(request, 'messages:read');
    const { id } = await params;
    const { limit, cursor } = parseListParams(request);

    // Gate on account ownership of the conversation first.
    const { data: conv } = await ctx.supabase
      .from('conversations')
      .select('id')
      .eq('id', id)
      .eq('account_id', ctx.accountId)
      .maybeSingle();
    if (!conv) return fail('not_found', 'Conversation not found', 404);

    let query = ctx.supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', id)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(limit + 1);

    const kf = keysetFilter(cursor);
    if (kf) query = query.or(kf);

    const { data, error } = await query;
    if (error) {
      console.error('[api/v1/messages] list error:', error);
      return fail('internal', 'Failed to list messages', 500);
    }

    const { items, nextCursor } = buildPage(
      (data ?? []) as Array<{ created_at: string; id: string }>,
      limit
    );
    // chat-media is private: hand API clients a signed URL (1 hour)
    // instead of the stored reference, which no longer opens on its own.
    const serialized = await Promise.all(
      items.map(async (m) => {
        const out = serializeMessage(m as unknown as Message);
        if (out.media_url) {
          try {
            out.media_url = await signChatMediaUrl(
              out.media_url,
              ctx.accountId,
              API_MEDIA_URL_TTL_SECONDS
            );
          } catch (err) {
            console.warn('[api/v1/messages] could not sign media_url:', err);
          }
        }
        return out;
      })
    );
    return okList(serialized, nextCursor);
  } catch (err) {
    return toApiErrorResponse(err);
  }
}
