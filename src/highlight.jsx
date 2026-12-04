// Tiny JavaScript/SuiteScript highlighter that returns React nodes (no HTML injection).
const KEYWORDS = new Set('const let var return if else for of in throw try catch new define true false null undefined typeof await async'.split(' '));
const TOKEN = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)\b(?=\s*\()|\b([A-Za-z_$][\w$]*)\b/g;

export function highlight(src) {
  const out = [];
  let last = 0, m, k = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    if (m[1]) out.push(<span key={k++} className="tk-c">{m[1]}</span>);
    else if (m[2]) out.push(<span key={k++} className="tk-s">{m[2]}</span>);
    else if (m[3]) out.push(<span key={k++} className="tk-n">{m[3]}</span>);
    else if (m[4]) out.push(KEYWORDS.has(m[4]) ? <span key={k++} className="tk-k">{m[4]}</span> : <span key={k++} className="tk-f">{m[4]}</span>);
    else out.push(KEYWORDS.has(m[5]) ? <span key={k++} className="tk-k">{m[5]}</span> : m[5]);
    last = TOKEN.lastIndex;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}
