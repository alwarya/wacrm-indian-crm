-- ============================================================
-- 078: take EXECUTE on SECURITY DEFINER functions away from anon
-- ============================================================
-- Postgres grants EXECUTE to PUBLIC by default, so anon could call these
-- through PostgREST. Each one already refuses a caller without
-- auth.uid() (verified in the Dec 2026 audit), so this is defence in
-- depth: an anonymous call now fails at the permission check instead of
-- inside the function.
--
-- Kept for anon on purpose:
--   * is_account_member: RLS policies call it, and a policy evaluated
--     for anon must be able to run it (it returns false for anon).
--   * peek_invitation: the invite page looks an invitation up before
--     the invitee has signed in; it needs the secret token hash.
--
-- Trigger functions don't need EXECUTE to fire, so revoking it from
-- every API role changes nothing for the triggers.
-- ============================================================

-- Signed-in RPCs: drop PUBLIC and anon, keep authenticated and the
-- service role.
REVOKE EXECUTE ON FUNCTION public.redeem_invitation(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.remove_account_member(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.set_member_role(uuid, public.account_role_enum) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.touch_presence(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.transfer_account_ownership(uuid) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.redeem_invitation(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.remove_account_member(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.set_member_role(uuid, public.account_role_enum) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.touch_presence(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.transfer_account_ownership(uuid) TO authenticated, service_role;

-- Trigger functions: nobody calls these directly.
REVOKE EXECUTE ON FUNCTION public.broadcast_recipient_aggregate_trigger() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.notify_conversation_assigned() FROM PUBLIC, anon, authenticated;
