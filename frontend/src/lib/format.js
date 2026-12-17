export function parseDate(value) {
  if (!value) return null;
  const text = String(value);
  const date = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(text)
    ? new Date(text.replace(" ", "T") + "Z")
    : new Date(text);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function shortDate(value) {
  const date = parseDate(value);
  if (!date) return "";
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString([], { day: "numeric", month: "short" });
  }
  return date.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
}

export function fullDate(value) {
  const date = parseDate(value);
  if (!date) return String(value ?? "");
  return date.toLocaleString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function senderName(sender) {
  const text = String(sender ?? "").trim();
  const match = text.match(/^"?([^"<]*?)"?\s*<([^>]+)>$/);
  if (match) return match[1].trim() || match[2];
  return text || "Unknown sender";
}

export function addressLabel(address) {
  return address.alias || address.email.split("@")[0];
}
