export function getReadingTime(text: string, lang = "en"): string {
  if (!text) return lang === "so" ? "1 daqiiqo oo akhris ah" : "1 min read";
  // Strip markdown characters if needed, but a simple word split is usually enough
  const words = text
    .replace(/<[^>]*>?/gm, "")
    .trim()
    .split(/\s+/).length;
  const time = Math.ceil(words / 200); // Average 200 words per minute
  return lang === "so" ? `${time} daqiiqo oo akhris ah` : `${time} min read`;
}
