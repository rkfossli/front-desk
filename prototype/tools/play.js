// node play.js <pickSeed> <stopTitlePrefix> -> plays from the start, choosing choice index by seeded RNG; logs transcript + console errors
const { chromium } = require("playwright");
const seed = +process.argv[2] || 1, stopAt = process.argv[3] || "End of Chapter 2";
let r = seed; const rnd = n => { r = (r * 1103515245 + 12345) % 2147483648; return r % n; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 860 }, timezoneId: process.env.TZID || undefined });
  await p.route(/^https?:/, rt => rt.abort());
  const errs = []; p.on("console", m => { if (m.type() === "error") errs.push(m.text()); }); p.on("pageerror", e => errs.push("PAGEERR " + e.message));
  await p.addInitScript(() => { const st = window.setTimeout, rn = Date.now.bind(Date), t0 = rn(); Date.now = () => t0 + (rn() - t0) * 25; window.setTimeout = (f, ms, ...a) => st(f, Math.min((ms || 0) / 25, 200), ...a); });
  await p.goto("file:///mnt/project-files/prototype/index.html");
  for (const id of ["marjorie", "tom"]) { await p.click(`button.thread[data-id="${id}"]`); await p.click("#back"); }
  await p.click(`button.thread[data-id="__story"]`);
  const out = []; let steps = 0, end = null; const prefer = JSON.parse(process.env.PREFER || "[]");
  for (let i = 0; i < 20000 && !end; i++) {
    await p.waitForTimeout(60);
    const sheet = await p.$eval("#sheet", e => !e.hidden);
    if (sheet) { const t = await p.textContent("#sheetTitle"), s = await p.textContent("#sheetSub"); out.push("== " + t + " | " + s);
      if (t.startsWith(stopAt) || t === "Dead end" && false) { end = t; break; } await p.click("#sheetPrimary"); continue; }
    const st = await p.evaluate(() => JSON.parse(localStorage.getItem("frontdesk.v2") || "{}"));
    if (st.awaiting && st.awaiting.length) {
      const th = st.awaitingThread || "__story";
      const cur = await p.$eval("#cTitle", e => e.textContent).catch(() => "");
      const drafts = await p.$$("#log .draft");
      if (!drafts.length) { await p.click("#back").catch(()=>{}); await p.click(`button.thread[data-id="${th}"]`); continue; }
      const texts = await Promise.all(drafts.map(d => d.textContent())); let k = prefer.length ? texts.findIndex(t => t.includes(prefer[0])) : -1; if (k >= 0) prefer.shift(); else k = rnd(drafts.length); const txt = texts[k];
      out.push(`> [${st.node}] ${txt}`); await drafts[k].click(); steps++; continue;
    }
  }
  // dump story log + extra threads
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem("frontdesk.v2")));
  for (const m of st.log) out.push((m.system ? "  * " + m.system : (m.from === "me" ? "  me: " : "  D: ") + (m.text || m.image || m.audio)));
  for (const k in st.extra) for (const m of st.extra[k]) out.push(`  [${k}] ` + (m.text || m.system));
  console.log(out.join("\n")); console.log("errors", JSON.stringify(errs)); console.log("steps", steps, "end", end);
  await b.close();
})();
