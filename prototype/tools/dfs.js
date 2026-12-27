// Memoized story tracer: node dfs.js <startNode> '<flags json>' [stopAtChapterEnd=1]
const fs = require("fs"); const window = {};
eval(fs.readFileSync("/mnt/project-files/prototype/story.js", "utf8").replace(/^\s*window\./m, "window."));
const S = window.NIGHTDESK_STORY, N = S.nodes;
const start = process.argv[2] || S.start, init = JSON.parse(process.argv[3] || "{}");
// flags that matter: any referenced by if/knows; value capped at max threshold+1
const cap = {};
const conds = x => !x ? [] : Array.isArray(x) ? x.flatMap(conds) : [x];
for (const id in N) { const n = N[id];
  const items = [...(n.messages||[]), ...(n.choices||[]), ...(Array.isArray(n.goto)?n.goto:[])];
  for (const it of items) { for (const c of conds(it.if)) cap[c.flag] = Math.max(cap[c.flag]||0, (c.min??0)+1, (c.max??0)+1, (c.is??0)+1); for (const k of it.knows||[]) cap[k] = Math.max(cap[k]||0,1); } }
// per node: flags referenced anywhere reachable from it (later nodes can only care about those)
const refs = {}; for (const id in N) { const n = N[id], r = new Set();
  for (const it of [...(n.messages||[]), ...(n.choices||[]), ...(Array.isArray(n.goto)?n.goto:[])]) { for (const c of conds(it.if)) r.add(c.flag); for (const k of it.knows||[]) r.add(k); } refs[id] = r; }
const succ = id => { const n = N[id] || {}; const out = (n.choices||[]).map(c => c.goto); if (Array.isArray(n.goto)) out.push(...n.goto.map(x => x.goto)); else if (n.goto) out.push(n.goto); if (n.endOfChapter && n.endOfChapter.next && process.argv[4] === "all") out.push(n.endOfChapter.next); return out; };
const live = {}; for (const id in N) { const seen = new Set([id]), q = [id], fl = new Set(); while (q.length) { const x = q.pop(); for (const f of refs[x] || []) fl.add(f); for (const y of succ(x)) if (!seen.has(y)) { seen.add(y); q.push(y); } } live[id] = [...fl].sort(); }
const key = (id, f) => id + "|" + (live[id] || []).filter(k => f[k]).map(k => k + "=" + Math.min(f[k], cap[k])).join(",");
const passes = (c, f) => !c ? true : Array.isArray(c) ? c.every(x => passes(x, f)) : (v => !(c.min!=null&&v<c.min) && !(c.max!=null&&v>c.max) && !(c.is!=null&&v!==c.is))(f[c.flag]||0);
const add = (f, s) => { if (s) for (const k in s) f[k] = (f[k]||0) + s[k]; };
const seen = new Set(), errs = new Map(), ends = {}, dead = new Set(), visited = new Set(); let states = 0;
const err = (t) => errs.set(t, (errs.get(t)||0)+1);
const TOK = /\{(?!(?:time|window)\}|(?:date|weekday|month):[+-]?\d+d\})[^}]*\}/;
function walk(id, f) {
  const k = key(id, f); if (seen.has(k)) return; seen.add(k); states++;
  const n = N[id]; if (!n) { dead.add("MISSING " + id); return; } visited.add(id);
  f = { ...f };
  for (const m of n.messages || []) { if (!passes(m.if, f)) continue;
    for (const kk of m.knows||[]) if (!(f[kk] > 0)) err("KNOW " + id + " " + kk + ": " + (m.text||m.system||"").slice(0,70));
    const t = (m.text||"") + (m.system||""); if (TOK.test(t)) err("TOKEN " + id + ": " + t.slice(0,60));
    add(f, m.set); }
  if (n.choices) { const cs = n.choices.filter(c => passes(c.if, f)); if (!cs.length) dead.add("NOCHOICE " + id);
    for (const c of cs) { for (const kk of c.knows||[]) if (!(f[kk] > 0)) err("KNOWC " + id + " " + kk + ": " + c.text.slice(0,70));
      if (TOK.test(c.text)) err("TOKEN " + id + " choice: " + c.text);
      const g = { ...f }; add(g, c.set); walk(c.goto, g); } return; }
  if (n.deadEnd) { ends["deadEnd " + id] = (ends["deadEnd " + id]||0)+1; return; }
  if (n.endOfChapter) { const t = n.endOfChapter.title; ends[t] = (ends[t]||0)+1; if (TOK.test(n.endOfChapter.subtitle||"")) err("TOKEN sub "+id);
    if (process.argv[4] === "all" && n.endOfChapter.next) walk(n.endOfChapter.next, f); return; }
  const g = Array.isArray(n.goto) ? (n.goto.find(x => passes(x.if, f)) || {}).goto : n.goto;
  if (!g) { dead.add("DEAD " + id); return; } walk(g, f);
}
walk(start, init);
console.log("states", states, "ends", JSON.stringify(ends));
for (const d of dead) console.log(d);
for (const [e, c] of errs) console.log(e, "x" + c);
if (process.env.VISITED) console.log([...visited].join(" "));
