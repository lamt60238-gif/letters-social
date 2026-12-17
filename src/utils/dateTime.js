function pad2(num) {
  return String(num).padStart(2, "0");
}

/**
 * Formats a Date into "HH:mm • dd/MM/yyyy".
 */
export function formatDateTime(date = new Date()) {
  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const day = pad2(date.getDate());
  const month = pad2(date.getMonth() + 1);
  const year = date.getFullYear();
  return `${hours}:${minutes} • ${day}/${month}/${year}`;
}

/**
 * Formats a Date into full Vietnamese weekday, date, and live clock "Thứ ..., dd/MM/yyyy • HH:mm:ss".
 */
export function formatLiveClock(date = new Date()) {
  const weekdays = [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy"
  ];
  const weekday = weekdays[date.getDay()];
  const day = pad2(date.getDate());
  const month = pad2(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());
  return `${weekday}, ${day}/${month}/${year} • ${hours}:${minutes}:${seconds}`;
}
