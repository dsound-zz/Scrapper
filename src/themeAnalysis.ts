export function analyzeThemes(allTexts: string[]) {
  const freq: Record<string, number> = {};

  for (const text of allTexts) {
    const words = text.split(/\s+/);
    for (const w of words) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }

  const sorted = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50);

  return {
    common_words: sorted
  };
}
