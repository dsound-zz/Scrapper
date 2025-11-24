export function extractText(html: string): string {
  // Remove script and style elements
  const withoutScripts = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  const withoutStyles = withoutScripts.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  
  // Extract text content from HTML tags
  const text = withoutStyles.replace(/<[^>]+>/g, " ");
  
  // Clean up whitespace
  return text.replace(/\s+/g, " ").trim();
}

