// TeX 수식 → 읽을 수 있는 글자(RSS 본문용). 화면의 글은 KaTeX가 그대로 그린다.
const SYM = {
  times: '×', div: '÷', pm: '±', cdot: '·', circ: '∘', pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', gamma: 'γ',
  delta: 'δ', Delta: 'Δ', omega: 'ω', sigma: 'σ', Sigma: 'Σ', mu: 'μ', zeta: 'ζ', varphi: 'φ', varepsilon: 'ε',
  le: '≤', ge: '≥', neq: '≠', ne: '≠', approx: '≈', equiv: '≡', sim: '∼', infty: '∞', sum: 'Σ', int: '∫',
  cdots: '⋯', dots: '…', ldots: '…', to: '→', longrightarrow: '⟶', Rightarrow: '⇒', implies: '⇒', iff: '⇔',
  Longleftrightarrow: '⇔', leftrightarrow: '↔', angle: '∠', triangle: '△', square: '□', perp: '⊥', parallel: '∥',
  mid: '|', in: '∈', notin: '∉', cap: '∩', lceil: '⌈', rceil: '⌉', quad: ' ', qquad: ' ', bmod: ' mod ', hline: '',
  Bigl: '', Bigr: '', displaystyle: '',
};
const SUP = Object.fromEntries([...'0123456789+-−=()ni'].map((c, i) => [c, '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿⁱ'[i]]));
const SUB = Object.fromEntries([...'0123456789+-−=()'].map((c, i) => [c, '₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎'[i]]));
const MARK = { overline: '\u0305', bar: '\u0304', vec: '\u20d7', overrightarrow: '\u20d7', overleftrightarrow: '\u20e1', dot: '\u0307' };

const script = (s, map, sign) => {
  if (s && [...s].every((c) => c in map)) return [...s].map((c) => map[c]).join('');
  return [...s].length === 1 ? sign + s : `${sign}(${s})`;
};
const wrap = (s) => (/^([\p{L}\p{N}.²³√%°]+|\(.*\))$/u.test(s) ? s : `(${s})`);

export function texToText(tex) {
  let i = 0;
  const skipSpace = () => { while (/\s/.test(tex[i] ?? '')) i++; };
  // 인자 하나: {묶음}, \명령, 또는 글자 하나
  const arg = () => {
    skipSpace();
    if (tex[i] === '{') { i++; return run('}').trim(); }
    if (tex[i] === '\\') return command();
    return tex[i++] ?? '';
  };
  const environment = () => {
    const name = arg();
    if (name === 'array') arg();
    const body = run('end');
    arg();
    const lines = body.split('\n').map((r) => r.split('\t').map((c) => c.trim()).filter(Boolean)).filter((r) => r.length);
    if (name === 'pmatrix') return `(${lines.map((r) => r.join(', ')).join('; ')})`;
    if (name === 'cases') return `{ ${lines.map((r) => r.join(', ')).join(' ; ')}`;
    if (name === 'array') return lines.map((r) => r.join(' | ')).join('\n');
    return lines.map((r) => r.join(' ')).join('\n');
  };
  const command = () => {
    i++; // 역슬래시
    const word = /^[a-zA-Z]+/.exec(tex.slice(i))?.[0];
    if (!word) {
      const c = tex[i++] ?? '';
      if (c === '\\') { const gap = /^\[[^\]]*\]/.exec(tex.slice(i)); if (gap) i += gap[0].length; return '\n'; }
      return ',;: !'.includes(c) ? ' ' : c;
    }
    i += word.length;
    if (word === 'frac' || word === 'dfrac' || word === 'tfrac') { const a = arg(); const b = arg(); return `${wrap(a)}/${wrap(b)}`; }
    if (word === 'binom') { const a = arg(); return `C(${a}, ${arg()})`; }
    if (word === 'sqrt') {
      skipSpace();
      let n = '';
      if (tex[i] === '[') { i++; n = run(']').trim(); }
      const a = arg();
      return `${n ? script(n, SUP, '^') : ''}√${[...a].length === 1 || /^\d+$/.test(a) ? a : `(${a})`}`;
    }
    if (word === 'text' || word === 'mathrm' || word === 'mathbf' || word === 'operatorname') {
      skipSpace();
      if (tex[i] !== '{') return '';
      i++;
      return run('}');
    }
    if (word === 'underline') return arg();
    if (word === 'phantom') { arg(); return ' '; }
    if (word === 'pmod') return ` (mod ${arg()})`;
    if (word in MARK) return [...arg()].map((c) => c + MARK[word]).join('');
    if (word === 'begin') return environment();
    if (word === 'left' || word === 'right') { skipSpace(); if (tex[i] === '.') i++; return ''; }
    // log 3/2처럼 읽히지 않게, 바로 뒤의 분수는 괄호로 묶는다
    if ((word === 'log' || word === 'ln') && /^\s*\\[dt]?frac/.test(tex.slice(i))) return `${word}(${arg()})`;
    return SYM[word] ?? word; // log, sin, lim 같은 것은 이름 그대로
  };
  const run = (until) => {
    let out = '';
    while (i < tex.length) {
      const c = tex[i];
      if (c === until) { i++; return out; }
      if (c === '\\') {
        if (until === 'end' && /^\\end(?![a-zA-Z])/.test(tex.slice(i))) { i += 4; return out; }
        out += command();
      } else if (c === '{') { i++; out += run('}'); }
      else if (c === '^' || c === '_') {
        i++;
        const a = arg();
        out = out.trimEnd() + (c === '^' && a === '∘' ? '°' : script(a, c === '^' ? SUP : SUB, c));
      } else if (c === '&') { i++; out += until === 'end' ? '\t' : ''; }
      else if (c === '~') { i++; out += ' '; }
      else { i++; out += /\s/.test(c) ? ' ' : c; }
    }
    return out;
  };
  return run().replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
}
