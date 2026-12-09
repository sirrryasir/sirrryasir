export function formatDate(date: Date | string, lang = "en"): string {
  const parsedDate = typeof date === "string" ? new Date(date) : date;

  return parsedDate.toLocaleDateString(lang === "so" ? "so" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
