export function formatTime(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) throw new RangeError("Date value is invalid.");
  return date.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
}
