const segmenters = new Map(['zh', 'en'].map(lang => [lang, new Intl.Segmenter(lang, { granularity: 'sentence' })]));

// Keep only student-facing prose. Mask inline mathematics before sentence segmentation
// so decimals and punctuation inside formulas do not become sentence boundaries.
export function searchPassages(source, lang, kind) {
  const math = [];
  const prose = source.replace(/<!--[\s\S]*?-->/gu, '')
    .replace(/^[ \t]*(\$+)[ \t]*\r?\n[\s\S]*?^[ \t]*\1[ \t]*\r?$/gmu, '\n\n')
    .replace(/\$\$[\s\S]*?\$\$/gu, '\n\n')
    .replace(/\$([^$\n]+)\$/gu, (formula) => { math.push(formula); return '\uE000' + (math.length - 1) + '\uE001'; })
    .replace(/\[([^\]\n]+)\]\(https?:\/\/[^)\n]+\)/gu, '$1')
    .replace(/\*\*/gu, '').replace(/^\s*(?:[-*]|\d+[.)])\s+/gmu, '');
  return prose.split(/\n\s*\n/gu).flatMap(paragraph =>
    [...segmenters.get(lang).segment(paragraph.replace(/\s+/gu, ' ').trim())]
      .map(({ segment }) => segment.trim())
      .filter(sentence => /\p{L}/u.test(sentence))
      .map(sentence => [kind, lang, sentence.replace(/\uE000(\d+)\uE001/gu, (_, n) => math[n])]));
}
