const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-10" → "Oct 2024". Fixed English months so server and client always match. */
export function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** ("2024-10", null, "Present") → "Oct 2024 — Present" */
export function formatDateRange(start: string, end: string | null, presentLabel: string): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : presentLabel}`;
}
