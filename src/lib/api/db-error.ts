import { NextResponse } from "next/server";
import { getT } from "@/lib/i18n/translate";

const t = getT("LibErrors.auth");

/**
 * 500 for a failed database call. The database's own message (table,
 * column and constraint names) is logged on the server and never sent to
 * the client.
 */
export function dbErrorResponse(
  where: string,
  error: unknown,
  extra?: Record<string, unknown>,
): NextResponse {
  console.error(`[${where}] database error:`, error);
  return NextResponse.json({ error: t("internal"), ...extra }, { status: 500 });
}
