// Apply the same prose and equation layout to worked examples, proofs and answers.
// The Markdown renderer still owns lists, emphasis, display math and KaTeX.
const sentences = new Map(['zh', 'en'].map(lang => [lang, new Intl.Segmenter(lang, { granularity: 'sentence' })]));
const inline = /\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]\n]+\]\([^)\n]+\)|\$[^$\n]+\$/gu;
const token = /\uE000(\d+)\uE001/gu;
const newThought = /^(?:因此|故而|故|所以|从而|于是|最后|综上|反之|另一方面|若|当|再将|再用|代回|验算|Therefore\b|Thus\b|Hence\b|Finally\b|Conversely\b|If\b|When\b|Otherwise\b|Substitut(?:e|ing)\b|It follows\b|Next\b|Check\b)/iu;

function displayBlock(block, render) {
  const display = /^(\$+)\s*\n([\s\S]*?)\n[ \t]*\1$/u.exec(block.trim());
  if (!display) return render(block);
  const tex = display[2].trim();
  if (tex.length < 52 || /\\(?:begin|end|left|right|langle|lvert|lfloor|lceil)\b|\\\\|[&|]/u.test(tex)) return render(block);

  // A comma followed by explicit TeX spacing separates independent expressions
  // in the course manuscripts. Never split within a group, interval or tuple.
  const rows = [];
  let depth = 0, start = 0;
  for (const match of tex.matchAll(/[,;]\s*\\q?quad\b\s*|\\[a-zA-Z]+|\\.|[()[\]{}]/gu)) {
    const [atom] = match;
    if (['(', '[', '{', '\\{'].includes(atom)) depth++;
    else if ([')', ']', '}', '\\}'].includes(atom)) depth--;
    else if (depth === 0 && /^[,;]/u.test(atom)) {
      const end = match.index + atom.length;
      rows.push(tex.slice(start, end).trim());
      start = end;
    }
  }
  if (depth || !rows.length || !tex.slice(start).trim()) return render(block);
  rows.push(tex.slice(start).trim());
  return '<div class="derivation-system">' + rows.map(row => render('$$\n' + row + '\n$$')).join('\n') + '</div>';
}

function needsEquationLine(tex) {
  if (/\\begin\{(?:[pbBvV]?matrix|cases|aligned|array)\}/u.test(tex)) return true;
  if (tex.length < 26) return false;
  const relations = tex.match(/=|\\(?:leq?|geq?|to|sim|approx|Longrightarrow)\b/gu) ?? [];
  return relations.length >= 2 || (tex.length >= 38 && (relations.length || /\\(?:frac|int|sum|lim|prod)\b/u.test(tex)));
}

function proseBlocks(paragraph, lang, render) {
  const fragments = [];
  // Mask math and other inline Markdown before deciding where a sentence ends.
  const masked = paragraph.replace(inline, original => {
    fragments.push(original);
    return '\uE000' + (fragments.length - 1) + '\uE001';
  });
  const restore = text => text.replace(token, (_, index) => fragments[index]);
  const blocks = [];
  let pending = [];
  function flush() {
    if (pending.length) blocks.push(render(restore(pending.join('')).trim()));
    pending = [];
  }
  // Short observations can share a paragraph; a new case, substitution, or
  // conclusion starts its own line even when it fits at the end of the last one.
  function addSentence(part) {
    if (!part.trim()) return;
    const weight = restore(pending.join('') + part).length;
    if (pending.length && (pending.length >= 2 || weight > (lang === 'zh' ? 66 : 158) ||
        newThought.test(restore(part.trimStart()).replace(/^\*\*/u, '')))) flush();
    pending.push(part);
  }
  for (const { segment } of sentences.get(lang).segment(masked)) {
    for (const part of segment.split(/(?<=[;；])/u)) {
      // Keep a formula embedded in its sentence if more prose qualifies it.
      const end = /(\uE000(\d+)\uE001)([。，,.;；:：!?！？]?)\s*$/u.exec(part);
      const original = end && fragments[end[2]];
      if (original?.startsWith('$') && needsEquationLine(original.slice(1, -1))) {
        const at = end.index;
        const lead = part.slice(0, at).trim();
        flush();
        // Keep a short introduction ("故", "we obtain") with its equation.
        const compact = restore(lead).length <= (lang === 'zh' ? 5 : 12);
        if (lead && !compact) blocks.push(render(restore(lead)));
        const line = (compact ? part.slice(0, at) : '') + end[1] + end[3];
        blocks.push(render(restore(line).trim()).replace(/^<p>/u, '<p class="derivation-equation">'));
        continue;
      }
      addSentence(part);
      if (/[;；]\s*$/u.test(part)) flush();
    }
  }
  flush();
  return blocks.join('\n');
}

export function renderDerivation(source, lang, render) {
  const markdown = source.replace(/<!--[\s\S]*?-->/gu, '').trim();
  // A list item can own a display formula, multiple paragraphs and a nested
  // list. Keep that structure together for the Markdown parser.
  if (/^[ \t]*(?:[-*+] |\d+[.)] |>|`{3,}|~{3,})/mu.test(markdown)) return render(markdown);
  const html = [];
  let paragraph = [];
  let fence = '';
  function flush() {
    if (!paragraph.length) return;
    const block = paragraph.join('\n');
    // Structural Markdown keeps its authored line breaks and indentation.
    const structural = /^(?:[ \t]+|#{1,6} |>|[-*+] |\d+[.)] |\||<|```|~~~|\$+$)/mu.test(block) ||
      / {2,}\n|\\\n/u.test(block);
    html.push(structural ? displayBlock(block, render) : proseBlocks(block, lang, render));
    paragraph = [];
  }
  for (const line of markdown.split(/\r?\n/u)) {
    if (fence) {
      paragraph.push(line);
      if (line.trim() === fence) { flush(); fence = ''; }
    } else if (/^\$+$/u.test(line.trim())) {
      flush();
      fence = line.trim();
      paragraph.push(line);
    } else if (!line.trim()) flush();
    else paragraph.push(line);
  }
  flush();
  return html.join('\n');
}
