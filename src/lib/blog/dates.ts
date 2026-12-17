/** A post's YYYY-MM-DD date as midnight in India, for formatting and schema.org. */
export function postDate(day: string): Date {
  return new Date(`${day}T00:00:00+05:30`);
}

/** The same date as an ISO 8601 string with the India offset. */
export function postDateIso(day: string): string {
  return `${day}T00:00:00+05:30`;
}
