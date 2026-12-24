// Kinds of message the website can receive, shared by the forms, the API and the admin inbox.
export const KINDS = {
  prayer:   { label: "Prayer request", short: "Prayer", statuses: ["new", "praying", "answered", "archived"] },
  visit:    { label: "Planning a visit", short: "Visit", statuses: ["new", "in_progress", "replied", "archived"] },
  bus:      { label: "Bus pick-up request", short: "Bus pick-up", statuses: ["new", "confirmed", "done", "archived"] },
  pastoral: { label: "Pastoral care / counselling", short: "Pastoral", statuses: ["new", "in_progress", "replied", "archived"] },
  occasion: { label: "Baptism, dedication or wedding", short: "Occasion", statuses: ["new", "in_progress", "replied", "archived"] },
  member:   { label: "Membership or joining a ministry", short: "Membership", statuses: ["new", "in_progress", "replied", "archived"] },
  giving:   { label: "Giving & Gift Aid", short: "Giving", statuses: ["new", "in_progress", "replied", "archived"] },
  enquiry:  { label: "General enquiry", short: "Enquiry", statuses: ["new", "in_progress", "replied", "archived"] },
};

export const STATUS_LABEL = {
  new: "New", in_progress: "In progress", praying: "Praying", answered: "Answered",
  replied: "Replied", confirmed: "Confirmed", done: "Done", archived: "Archived",
};

/** Older entries were all saved as prayer requests with a subject line. */
export function kindOf(m) {
  if (m.kind && KINDS[m.kind]) return m.kind;
  const s = String(m.subject || "").toLowerCase();
  if (s.includes("visit")) return "visit";
  if (s.includes("member") || s.includes("ministry")) return "member";
  if (s.includes("giving") || s.includes("gift aid")) return "giving";
  if (s.includes("prayer") || !s) return "prayer";
  return "enquiry";
}
