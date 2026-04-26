export function formatMoney(amount?: number | null) {
  if (amount === null || amount === undefined) return "Consultation required";
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map((item) => Number.parseInt(item, 10));
  const value = new Date();
  value.setHours(hours, minutes, 0, 0);
  return new Intl.DateTimeFormat("en-PH", {
    hour: "numeric",
    minute: "2-digit"
  }).format(value);
}

export function formatDateTime(date: string, time: string) {
  return `${formatDate(date)} at ${formatTime(time)}`;
}

export function formatArrayText(value: string[]) {
  return value.filter(Boolean).join(", ");
}
