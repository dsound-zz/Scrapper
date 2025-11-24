import { removeStopwords } from "stopword";

export function cleanText(text: string) {
  const lower = text.toLowerCase();
  const noPunc = lower.replace(/[^a-z0-9\s]/g, " ");
  const words = noPunc.split(/\s+/);
  return removeStopwords(words).join(" ");
}
