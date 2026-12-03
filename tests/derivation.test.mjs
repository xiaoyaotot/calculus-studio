import test from 'node:test';
import assert from 'node:assert/strict';
import { micromark } from 'micromark';
import { math, mathHtml } from 'micromark-extension-math';
import { renderDerivation } from '../scripts/derivation.mjs';

const render = value => micromark(value, {
  extensions: [math()], htmlExtensions: [mathHtml({ throwOnError: true })],
});

test('a conclusion starts a paragraph and a short single-step answer stays together', () => {
  assert.equal(renderDerivation('取 $x=2$。因此 $y=3$。', 'zh', render),
    render('取 $x=2$。') + '\n' + render('因此 $y=3$。'));
  assert.equal(renderDerivation('Yes. Both sides equal $0.25$.', 'en', render),
    render('Yes. Both sides equal $0.25$.'));
});

test('a concluding matrix gets its own line with its punctuation, while a condition stays inline', () => {
  const matrix = String.raw`$A=\begin{pmatrix}1&0\\0&1\end{pmatrix}$`;
  const result = renderDerivation('Substitution into the matrix identity yields ' + matrix + '.', 'en', render);
  assert.ok(result.startsWith('<p>Substitution into the matrix identity yields</p>'));
  assert.ok(result.includes('<p class="derivation-equation">'));
  assert.ok(result.endsWith('.</p>'));
  assert.equal(renderDerivation('The matrix '+matrix+' is invertible.', 'en', render),render('The matrix '+matrix+' is invertible.'));
});

test('punctuation inside formulas, bold spans and links does not split markup', () => {
  const source = String.raw`Use **the first case; $x=1$** and [the identity](https://example.org/a.b).`;
  assert.equal(renderDerivation(source, 'en', render), render(source));
  const display = '$$\n\\begin{aligned}a&=b\\\\c&=d.\\end{aligned}\n$$';
  assert.equal(renderDerivation(display, 'en', render), render(display));
});

test('a display inside an authored list keeps its nesting and numbering', () => {
  const source = '1. Differentiate.\n   $$\n   y=2x\n   $$\n   Use the first identity.\n2. Substitute the point.';
  assert.equal(renderDerivation(source,'en',render),render(source));
});

test('separate computations share a margin; explicit spacing in a tuple or matrix stays intact', () => {
  const one = String.raw`(A^{\mathsf T}B)_{23}=1\cdot1+(-2)\cdot4=-7,\qquad`;
  const two = String.raw`(A^{\mathsf T}B)_{32}=2(-2)+0\cdot0=-4.`;
  const display = body => '$$\n'+body+'\n$$';
  assert.equal(renderDerivation(display(one+' '+two),'zh',render),
    '<div class="derivation-system">'+render(display(one))+'\n'+render(display(two))+'</div>');
  for(const body of ['('+one+two+')',String.raw`\begin{pmatrix}x&1\\y&0\end{pmatrix}`+one+two]) {
    assert.equal(renderDerivation(display(body),'zh',render),render(display(body)));
  }
});
