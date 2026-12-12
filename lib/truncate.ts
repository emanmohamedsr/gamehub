export const truncate = (text = "", max = 160) => {
  const cleaned = text.replace(/\s+/g, " ").trim()
  return cleaned.length > max ? `${cleaned.slice(0, max - 1).trimEnd()}…` : cleaned;
}