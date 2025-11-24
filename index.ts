import "dotenv/config";
import { fetchPage } from "./src/fetchPage";
import { extractText } from "./src/extractText";
import { cleanText } from "./src/cleanText";
import { summarizeText } from "./src/summarize";
import { analyzeThemes } from "./src/themeAnalysis";

const urls = [
  "https://politicalwire.com/",
  "https://abcnews.go.com/",
  // …
];

async function run() {
  const pages: Array<{ url: string; summary: string | null; cleanedText: string }> = [];

  for (const url of urls) {
    const html = await fetchPage(url);
    const rawText = extractText(html);
    const cleaned = cleanText(rawText);
    const summary = await summarizeText(cleaned);

    pages.push({
      url,
      summary,
      cleanedText: cleaned
    });
  }

    const globalResults = analyzeThemes(pages.map(p => p.cleanedText));

    const wordCount = globalResults.common_words.flatMap((result) => result).map((word) => {
      return 
    })
  console.dir(globalResults, { 
    depth: null,
    colors: true
  });
}

run();