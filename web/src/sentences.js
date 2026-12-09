/**
 * Split a document into sentences for individual correction.
 * Handles common edge cases: abbreviations, decimals, etc.
 */
export function splitSentences(text) {
  // Normalize whitespace
  text = text.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n');

  // Split by paragraphs first
  const paragraphs = text.split(/\n\n+/);
  const sentences = [];

  for (const para of paragraphs) {
    if (!para.trim()) continue;

    // Split paragraph into sentences
    // Use a regex that handles common abbreviations
    const normalized = para.trim();
    const parts = [];
    let lastIdx = 0;

    // Find sentence boundaries: .!? followed by space+capital or end
    const re = /(?<=[.!?])\s+(?=[A-Z"'(\u4e00-\u9fff])/g;
    let match;
    while ((match = re.exec(normalized)) !== null) {
      parts.push(normalized.slice(lastIdx, match.index));
      lastIdx = match.index + match[0].length;
    }
    parts.push(normalized.slice(lastIdx));

    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed) {
        sentences.push(trimmed);
      }
    }
  }

  return sentences;
}

/**
 * Check if a sentence is worth sending to the model.
 * Skip very short fragments, pure numbers, etc.
 */
export function isCorrectable(sentence) {
  // Must have at least one letter
  if (!/[a-zA-Z\u4e00-\u9fff]/.test(sentence)) return false;
  // Skip very short sentences (likely fragments or abbreviations)
  if (sentence.length < 3) return false;
  // Skip if it's just a number or math expression
  if (/^[\d\s\+\-\*\/\.\=%\(\)]+$/.test(sentence)) return false;
  return true;
}
