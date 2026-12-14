/**
 * One CSV cell, safe to open in Excel, Google Sheets or LibreOffice.
 *
 * Contact fields come from WhatsApp senders, so a name like
 * `=HYPERLINK("http://…")` would run as a formula when the export is
 * opened. A cell starting with = + - @ or a tab/CR gets a leading `'`,
 * which spreadsheets show as text (OWASP "CSV injection").
 */
const FORMULA_START = /^[=+\-@\t\r]/;

export function csvCell(value: unknown): string {
  let s = value == null ? "" : String(value);
  if (FORMULA_START.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
