{
const C = window.COURSE, WEEKS = window.WEEKS, R = window.READINGS, CASE = window.CASE, TS = window.TERM_SHEETS, EX = window.EXERCISES, SIM = window.SIM;
const main = document.getElementById("main");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (v) => { const a = Math.abs(v), s = v < 0 ? "−" : ""; if (a >= 1e9) return s + "$" + (a / 1e9).toFixed(2) + "B"; if (a >= 1e6) return s + "$" + (a / 1e6).toFixed(a < 1e7 ? 2 : 1) + "M"; if (a >= 1e3) return s + "$" + Math.round(a / 1e3) + "K"; return s + "$" + a.toFixed(a < 10 ? 2 : 0); };
const num = (v) => Math.round(v).toLocaleString("en-US");
const pct = (v, d = 1) => (v * 100).toFixed(d) + "%";
const px = (v) => (!v ? "$0" : v < 0.01 ? "$" + (+v.toPrecision(2)).toString() : "$" + v.toFixed(2));
const PAL = ["#467DFF", "#19285C", "#D3F565", "#303A3E", "#EA342A", "#354214", "#450A10", "#A9B0B2", "#f08a83", "#5b6468", "#9DB8FF", "#7d8a3a"];
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* Shared scenario links: ?s=<encoded numbers>#tool loads someone else's numbers into the tools. */
const SHARE_KEYS = { c: "vcl-cap-v3", t: "vcl-tax-v1", f: "vcl-fund-v1", d: "vcl-dstage", x: "vcl-txtab", s: "vcl-tsel", r: "vcl-recap1" };
const b64e = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = (t) => JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, "+").replace(/_/g, "/")))));
let SHARED = false;
try {
  const q = new URLSearchParams(location.search).get("s");
  if (q) {
    const o = b64d(q);
    if (o && typeof o === "object") Object.keys(SHARE_KEYS).forEach((k) => { if (o[k] !== undefined && o[k] !== null) store.set(SHARE_KEYS[k], o[k]); });
    SHARED = true;
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
  }
} catch (e) {}
const ck = (c) => Object.keys(CASE).find((k) => CASE[k] === c);
const caseFor = (n) => Object.values(CASE).find((c) => c.week === n);

/* ---------- Owner edit mode: text wrapped in ed() can be changed on the page ---------- */
const ROOTS = { C: () => window.COURSE, W: () => window.WEEKS, G: () => window.GUESTS, K: () => window.CASE, R: () => window.READINGS, X: () => window.EXERCISES };
const walk = (p) => { const a = p.split("."); let o = ROOTS[a[0]] && ROOTS[a[0]](); for (const k of a.slice(1, -1)) { if (o == null) return [null]; o = o[k]; } return [o, a[a.length - 1]]; };
const getPath = (p) => { const [o, k] = walk(p); return o == null ? undefined : o[k]; };
const setPath = (p, v) => { const [o, k] = walk(p); if (o != null && typeof o[k] !== "object") o[k] = v; };
const ed = (p, v) => `<span data-ed="${esc(p)}">${esc(v)}</span>`;
const EDIT = { on: false, db: null, owner: false, data: {} };

/* ---------- Readings ---------- */
function item(id, withClass) {
  const r = R[id]; if (!r) return "";
  const cls = withClass ? WEEKS.filter((w) => w.readings.includes(id)).map((w) => w.n) : [];
  const meta = [r.kind, r.status === "2023" ? "Assigned in the 2023 course" : "", r.note || "", cls.length ? "Class " + cls.join(", ") : ""].filter(Boolean).join(" · ");
  const title = ed("R." + id + ".t", r.t);
  return `<li>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${title}</a>` : `<b>${title}</b>`}${r.status === "suggested" ? '<span class="sugg">suggested</span>' : ""}<span class="meta">${esc(meta)}</span></li>`;
}

/* ---------- Course ---------- */
/* Class slides as a PDF (slides/pdf, made by slides/make-pdfs.js). Students see the button when the deck opens: 7 pm on class day. */
const slidesOpen = (w) => (window.teacherOk && window.teacherOk()) || new Date() >= new Date(`${w.date}, 2027 19:00:00 GMT-0${w.n > 9 ? 6 : 7}00`);
window.slidesPdf = (w, cls) => ((window.SLIDES || {})[w.n] || []).length && slidesOpen(w) ? `<a class="${cls || ""} pdfdl" href="slides/pdf/class-${w.n}.pdf" download="Class ${w.n} slides.pdf" aria-label="Download the Class ${w.n} slides as a PDF">Slides PDF</a>` : "";
/* Inside Claude a page can't start a download itself, so it hands the file to Claude's own save prompt. */
const claudeSave = window.claude && window.claude.use ? window.claude.use("downloads").catch(() => null) : null;
document.addEventListener("click", async (e) => {
  const a = e.target.closest && e.target.closest(".pdfdl"); if (!a || !claudeSave) return;
  e.preventDefault(); if (a.dataset.busy) return;
  const label = a.textContent, say = (t) => { a.textContent = t; setTimeout(() => { a.textContent = label; delete a.dataset.busy; }, 2500); };
  a.dataset.busy = "1"; a.textContent = "Getting it…";
  try {
    const d = await claudeSave; if (!d) return say("Not available here");
    const r = await fetch(a.getAttribute("href"), { cache: "no-cache" }); if (!r.ok) throw new Error(r.status);
    await d.save({ filename: a.getAttribute("download"), data: await r.blob() }); say("Saved");
  } catch (err) { say(err && err.code === "declined" ? "Not saved" : "Try again"); }
});
function schedReads(w) {
  const rs = (w.readings || []).map((id) => [id, READINGS[id]]).filter((x) => x[1]);
  /* The class deck opens directly. The deck itself decides when students can see it. */
  const deck = ((window.SLIDES || {})[w.n] || []).map(([, url]) => `<a class="srdeck" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Class ${w.n} slides">Class slides</a>`).join("") + window.slidesPdf(w, "srdeck");
  if (!rs.length) return deck ? `<div class="srd srrow">${deck}</div>` : "";
  const li = ([id, r]) => `<div class="sr">${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.t)}</a>` : esc(r.t)}</div>`;
  const law = rs.filter(([, r]) => /authority|rule|Delaware|statute/i.test(r.kind || "")), rest = rs.filter((x) => !law.includes(x));
  return `<details class="srd"><summary>${rest.length ? `<span>Readings · ${rest.length}</span>` : ""}${law.length ? `<span>The law · ${law.length}</span>` : ""}${deck}</summary><div class="sreads">${rest.length ? `<p><span class="k">Read.</span></p>${rest.map(li).join("")}` : ""}${law.length ? `<p><span class="k">The law.</span></p>${law.map(li).join("")}` : ""}</div></details>`;
}
/* Confirmed guests for a class (from GUESTS[].when), shown as name, title and bio link; otherwise TBD. */
const classGuests = (w) => (window.GUESTS || []).filter((g) => { const m = /Class (\d+)/.exec(g.when || ""); return m && +m[1] === w.n; });
const guestLine = (w, plain) => { const gs = classGuests(w); if (!gs.length) return w.noGuest ? "No guest this week" : "TBD";
  return gs.map((g) => plain ? `${esc(g.name)}, ${esc(g.title || g.org || "")}` : `<b>${esc(g.name)}</b>${g.title || g.org ? `, ${esc(g.title || g.org)}` : ""}${g.li ? ` <a class="gbio" href="${esc(g.li)}" target="_blank" rel="noopener">Bio ↗</a>` : ""}`).join(plain ? "; " : "<br>"); };
function schedRow(w, glance) {
  const i = WEEKS.indexOf(w);
  if (glance) return `<li><div class="dt">${esc(w.date)}<small>Class ${w.n}</small></div><div><a class="tt" href="#week-${w.n}">${ed("W." + i + ".title", w.title)}</a><p class="quiet">Guest: ${guestLine(w, true)}</p></div></li>`;
  const [mon, day] = String(w.date).split(" ");
  const mc = { Jan: 1, Feb: 2, Mar: 3, Apr: 4 }[mon] || 4;
  const faces = classGuests(w).filter((g) => g.photo).length ? classGuests(w).filter((g) => g.photo).map((g) => `<img src="${esc(g.photo)}" alt="" loading="lazy" onerror="this.remove()">`).join("") : "";
  return `<li class="sc gcard c${mc}"><a class="scdate" href="#week-${w.n}"><span class="scmon">${esc(mon)}</span><span class="scday">${esc(day)}</span><span class="scn">Class ${w.n}</span></a>
  <div class="scbody"><a class="tt" href="#week-${w.n}">${ed("W." + i + ".title", w.title)}</a>${w.dateNote ? `<p class="flag">${ed("W." + i + ".dateNote", w.dateNote)}</p>` : ""}
    <p class="scp"><span class="sck">Practice</span>${ed("W." + i + ".focus", w.focus)}</p>
    <p class="scp scg"><span class="sck">Guest</span>${faces ? `<span class="scfaces">${faces}</span>` : ""}<span>${guestLine(w)}</span></p>
    ${(window.INBOX || {})[w.n] ? `<p class="scp"><span class="sck">Inbox</span><a href="#inbox-${w.n}">Practice inbox: ${window.INBOX[w.n].mail.length} emails to answer in class →</a></p>` : ""}${schedReads(w)}</div></li>`;
}
const TOOLNAME = { captable: "Cap table", movie: "Cap table movie", safex: "SAFEs", dilution: "Dilution", waterfall: "Exit waterfall", termsheets: "Term sheets", pref: "Preferred stock", recap: "Recapitalization", tax: "Tax", fund: "Fund economics" };
const classDate = (w) => new Date(w.date + ", 2027 23:59");
function currentWeek() { const now = new Date(); return WEEKS.find((w) => classDate(w) >= now); }
function scenButtons(w) {
  return (w.scenarios || []).length ? `<div class="scen">${w.scenarios.map((sc, i) => `<button type="button" class="ghost" data-sc="${w.n}:${i}">${esc(sc.label)} <span class="quiet">· ${TOOLNAME[sc.tool]}</span></button>`).join("")}</div>` : "";
}
function thisWeekBox() {
  const w = currentWeek(); if (!w) return "";
  const first = WEEKS.indexOf(w) === 0 && new Date() < new Date("Jan 7, 2027");
  return `<a class="tw" href="#week-${w.n}"><span class="quiet">${first ? "First class" : "This week"} · Thursday, ${esc(w.date)}</span><b>${esc(w.title)}</b>${w.dateNote ? `<span class="flag">${esc(w.dateNote)}</span>` : ""}<span class="go">What to read and do →</span></a>${C.thisWeekNote ? `<p class="ask">${ed("C.thisWeekNote", C.thisWeekNote)}</p>` : ""}`;
}
const pdfLink = (cls) => `<a class="${cls || "btn"}" href="${esc(C.publicUrl + "syllabus.pdf")}" target="_blank" rel="noopener">Download the syllabus (PDF)</a>`;
const HOME_CARDS = [
  ["#schedule", "red", "Time is of the essence.", "Fourteen Thursdays, January to April. Every reading and every guest."],
  ["#case", "carbon", "Subject to due diligence.", "One startup, Mostly Human AI, from first check to exit."],
  ["#captable", "hl", "Fully diluted.", "Run the numbers yourself: cap tables, SAFEs, waterfalls, term sheets."],
  ["#dinners", "blue", "Terms of the table.", "Every guest stays for dinner, six students at a time. Pick yours."],
];
const homeMono = () => `<svg class="home-mono" viewBox="0 0 220 96" aria-hidden="true" focusable="false"><rect x="5" y="5" width="210" height="86" rx="43" fill="none" stroke="currentColor" stroke-width="8"/><text x="110" y="66" text-anchor="middle" font-family="Hanken Grotesk, system-ui, sans-serif" font-weight="700" font-size="54" letter-spacing="-5" fill="currentColor">VCL</text></svg>`;
function home() {
  return `<section class="home-lock" aria-labelledby="home-t"><div class="home-row">${homeMono()}<p class="home-cap">Colorado Law · Spring 2027<br>Thursdays, ${esc(C.classTime)}<br>January 14 to April 22</p></div>
  <h1 id="home-t"><span>Venture</span> <span>Capital Law</span></h1><p class="home-tag">${ed("C.tagline", C.tagline)}</p></section>
  <div class="home-now home-full">${thisWeekBox()}</div>
  <div class="home-cards">${HOME_CARDS.map(([h, c, t, cap]) => `<a class="home-card home-${c}" href="${h}"><b>${t}</b><span>${cap}</span></a>`).join("")}</div>`;
}
function schedule() {
  const rows = WEEKS.map((w) => schedRow(w, false));
  rows.splice(WEEKS.findIndex((w) => w.n === 10), 0, `<li class="scbreak"><span>Mar 18</span><b>Spring break</b><span>No class</span></li>`);
  return `<div class="narrow gwide"><h1>Schedule</h1>
  <ul class="sched2">${rows.join("")}</ul>
  <p class="quiet" style="margin-top:18px">Dates follow the CU Law 2026–27 calendar. Final exams run April 26 to May 6.</p>
  <p class="noprint">${pdfLink()}</p></div>`;
}
function syllabusView() {
  const rows = WEEKS.map((w) => {
    const rd = w.readings.filter((id) => R[id] && R[id].status !== "suggested").map((id) => esc(R[id].t));
    const lw = w.readings.filter((id) => R[id] && R[id].status === "suggested" && /authority|rule|Delaware/i.test(R[id].kind || "")).map((id) => esc(R[id].t));
    return `<tr><td>${w.n}</td><td style="white-space:nowrap">${esc(w.date)}</td><td><b>${esc(w.title)}</b><br>${w.dateNote ? `<i>${esc(w.dateNote)}</i><br>` : ""}${esc(w.focus)}<br><span class="quiet">Guest: ${guestLine(w, true)}</span><br>Before class: ${esc(w.prep)}${rd.length ? `<br>Readings: ${rd.join("; ")}` : ""}${lw.length ? `<br>The law: ${lw.join("; ")}` : ""}</td></tr>`;
  });
  rows.splice(WEEKS.findIndex((w) => w.n === 10), 0, `<tr><td></td><td>Mar 18</td><td>Spring break, no class</td></tr>`);
  return `<div class="narrow syl"><p class="noprint">${pdfLink()}</p><h1>Venture Capital Law</h1>
  <p><b>Colorado Law · Spring 2027</b> · Thursdays, ${esc(C.classTime)}, January 14 to April 22 · Dinners with guests at ${esc(C.dinnerTime)} · Instructor: ${esc(C.instructor.name)}</p>
  <p class="noprint quiet">The live version is at <a href="${esc(C.publicUrl)}">${esc(C.publicUrl)}</a>.</p>
  <h2>Course description</h2><p>${ed("C.description", C.description)}</p>
  <h2>Learning objectives</h2><ul>${C.objectives.map((o, i) => `<li>${ed("C.objectives." + i, o)}</li>`).join("")}</ul>
  <h2>Format</h2><p>${ed("C.format", C.format)}</p>
  <h2>Grading</h2><ul>${C.grading.map((g) => `<li>${esc(g[0])}: ${g[1]}%</li>`).join("")}</ul>
  <h2>Instructor and office hours</h2><p>${ed("C.instructor.bio", C.instructor.bio)}</p><p>${ed("C.officeHours", C.officeHours)}</p><p class="noprint">Email: ${ed("C.email", C.email)}</p>
  <h2>Schedule</h2><p class="noprint">The class-by-class schedule, with readings and guests, is on the <a href="#schedule">Schedule page</a>. The PDF includes it.</p><table class="syltab printonly"><thead><tr><th>#</th><th>Date</th><th>Topic, guest and preparation</th></tr></thead><tbody>${rows.join("")}</tbody></table>
  <p class="quiet printonly">Dates follow the CU Law 2026–27 calendar. Final exams run April 26 to May 6. Readings, guests and dates may change; the course site at ${esc(C.publicUrl)} is the current version.</p>
  <h2>Course policies</h2><p>${ed("C.policiesIntro", C.policiesIntro)}</p><dl>${C.policies.map((p, i) => `<dt>${esc(p[0])}</dt><dd>${ed("C.policies." + i + ".1", p[1])}${p[2] ? ` (${esc(p[2])})` : ""}</dd>`).join("")}</dl>
  ${(C.statements || []).length ? `<h2>University statements</h2>${C.statements.map(([t, ps]) => `<h3>${esc(t)}</h3>${ps.map((x) => `<p>${x}</p>`).join("")}`).join("")}` : ""}
  <p>Other university policies: CU Boulder required syllabus statements, ${esc(C.policiesLink)}.</p></div>`;
}
function weekView(n) {
  const w = WEEKS.find((x) => x.n === n); if (!w) return schedule();
  const prev = WEEKS.find((x) => x.n === n - 1), next = WEEKS.find((x) => x.n === n + 1);
  const core = w.readings.filter((id) => R[id] && R[id].status !== "suggested"), more = w.readings.filter((id) => R[id] && R[id].status === "suggested");
  const cs = caseFor(n) || (w.caseCh && CASE[w.caseCh]);
  const ex = EX.filter((e) => e.week === n);
  const TOOL = { captable: "Cap table", dilution: "Dilution", waterfall: "Exit waterfall", termsheets: "Term sheets", recap: "Recapitalization", tax: "Tax", fund: "Fund economics" };
  return `<div class="narrow wk"><p class="quiet"><a href="#schedule">Schedule</a> · Class ${w.n} · Thursday, ${esc(w.date)}, ${esc(C.classTime)}</p>
  <h1>${ed("W." + WEEKS.indexOf(w) + ".title", w.title)}</h1>${w.dateNote ? `<p class="flag">${ed("W." + WEEKS.indexOf(w) + ".dateNote", w.dateNote)}</p>` : ""}
  <div class="halves"><div class="half"><h3>The Practice of Venture Capital Law</h3><p>${ed("W." + WEEKS.indexOf(w) + ".focus", w.focus)}</p></div>
  <div class="half"><h3>The Lived Experience of Venture Capital</h3><p>${guestLine(w)}</p></div></div>
  ${(window.INBOX || {})[n] ? `<a class="ibcta" href="#inbox-${n}"><span class="ibk">In class · Practice inbox</span><b>${window.INBOX[n].mail.length} email${window.INBOX[n].mail.length === 1 ? "" : "s"} from the partner, the client and others</b><span class="ibd">Reply to each one as you would in practice. Nothing is sent.</span><span class="ibgo">Open the inbox →</span></a>` : ""}
  ${window.teacherNotes ? window.teacherNotes(n) : ""}
  
  <h2>Before class</h2><p>${ed("W." + WEEKS.indexOf(w) + ".prep", w.prep)}</p>
  ${core.length ? `<ul class="list">${core.map((id) => item(id)).join("")}</ul>` : ""}
  ${more.length ? `<details><summary>Other sources for this class (${more.length})</summary><ul class="list">${more.map((id) => item(id)).join("")}</ul></details>` : ""}
  ${cs ? `<h2>The case</h2><h3 style="margin-top:0">${ed("K." + ck(cs) + ".title", cs.title)}</h3><p>${ed("K." + ck(cs) + ".body", cs.body)}</p>` : ""}
  ${ex.map((e) => `<div class="ask"><p><b>${esc(e.title)}</b> · ${esc(e.role)}</p><p>${esc(e.prompt)}</p></div>`).join("")}
  ${w.scenarios && w.scenarios.length ? `<h2>Try it in the tools</h2><p class="quiet" style="margin-top:0">Each button opens a tool set up for this class. It replaces the numbers you had in that tool.</p>${scenButtons(w)}` : w.tools.length ? `<p class="quiet">Tools: ${w.tools.map((t) => `<a href="#${t}">${TOOL[t]}</a>`).join(", ")}</p>` : ""}
  <p style="margin-top:36px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap">${prev ? `<a href="#week-${prev.n}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="#week-${next.n}">${esc(next.title)} →</a>` : ""}</p></div>`;
}

/* ---------- Class 1 values survey ----------
   Students pick five values, then cut to three. Answers go to the same Apps Script
   web app as the dinners (a "Values" tab). #values-results is the projector view. */
const VS = { five: store.get("vcl-v5", []), three: store.get("vcl-v3", []), step: store.get("vcl-vdone", false) ? 3 : 1, msg: "", id: store.get("vcl-vid", "") };
if (!VS.id) { VS.id = Math.random().toString(36).slice(2, 10); store.set("vcl-vid", VS.id); }
function valuesView() { setTimeout(drawValues); return `<div class="narrow gwide"><section class="thero gcard c1"><p class="thlab"><a href="#week-1">Class 1 · Thursday, Jan 14</a></p><h1>What do you value?</h1><p class="thblurb">Choose the five values that matter most to you in your work and your life. Then cut them to three. Answers are anonymous. We will look at the whole class’s picks together on the screen.</p></section><div id="vs"></div></div>`; }
function drawValues() {
  const el = document.getElementById("vs"); if (!el) return;
  const V = window.VALUES || [], n5 = VS.five.length;
  const save = () => { store.set("vcl-v5", VS.five); store.set("vcl-v3", VS.three); };
  if (VS.step === 3) { el.innerHTML = `<div class="vdone gcard c2"><p class="thlab">Your three</p><ol class="vthree">${VS.three.map((v) => `<li>${esc(v)}</li>`).join("")}</ol><p>Thanks. Your answer is in. We will look at everyone’s picks together in class.</p><p class="vrow"><a class="btn" href="#values-results">See the class’s picks →</a><button type="button" class="ghost" id="vredo">Change my answer</button></p></div>`;
    document.getElementById("vredo").onclick = () => { VS.step = 1; store.set("vcl-vdone", false); drawValues(); }; return; }
  const two = VS.step === 2, pool = two ? VS.five : V, chosen = two ? VS.three : VS.five, max = two ? 3 : 5;
  el.innerHTML = `<div class="vstep"><span class="gctag ${two ? "" : "on"}">1 · Pick five</span><span class="gctag ${two ? "on" : ""}">2 · Cut to three</span></div>
  <p class="vcount"><b>${chosen.length}</b> of ${max} chosen${two ? " · Keep the three you would not give up." : ""}</p>
  <div class="vgrid">${pool.map((v, i) => { const k = chosen.indexOf(v); return `<button type="button" class="vchip ${k >= 0 ? "on" : ""}" data-v="${esc(v)}" aria-pressed="${k >= 0}">${k >= 0 ? `<span class="vk">${k + 1}</span>` : ""}${esc(v)}</button>`; }).join("")}</div>
  <div class="dnbar show vbar"><div>${two ? `<button type="button" class="ghost" id="vback">← Back to five</button>` : ""}</div><div class="vrow"><span class="quiet" id="vmsg" aria-live="polite">${esc(VS.msg)}</span><button type="button" class="btn" id="vnext" ${chosen.length === max ? "" : "disabled"}>${two ? "Send my three" : "Next: cut to three →"}</button></div></div>`;
  el.querySelectorAll(".vchip").forEach((b) => b.onclick = () => { const v = b.dataset.v, k = chosen.indexOf(v);
    if (k >= 0) chosen.splice(k, 1); else if (chosen.length < max) chosen.push(v); else { VS.msg = `You can choose ${max}. Tap one to drop it first.`; drawValues(); return; }
    if (!two) VS.three = VS.three.filter((x) => VS.five.includes(x)); VS.msg = ""; save(); drawValues(); });
  const back = document.getElementById("vback"); if (back) back.onclick = () => { VS.step = 1; VS.msg = ""; drawValues(); };
  document.getElementById("vnext").onclick = async () => {
    if (!two) { VS.step = 2; VS.msg = ""; drawValues(); window.scrollTo(0, 0); return; }
    VS.msg = "Sending…"; drawValues();
    try {
      const r = await fetch(C.dinnerApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ kind: "values", id: VS.id, five: VS.five, three: VS.three }) });
      const j = await r.json(); if (!j.ok || j.kind !== "values") throw new Error(j.error || "off");
      VS.step = 3; VS.msg = ""; store.set("vcl-vdone", true);
    } catch (e) { VS.msg = "The survey isn’t switched on yet. Your picks are saved on this device; try again in class."; }
    drawValues();
  };
}
let VR_T = null;
function valuesResults() {
  clearInterval(VR_T); const load = async () => { if (!document.getElementById("vr")) { clearInterval(VR_T); return; } try { const r = await fetch(C.dinnerApi + "?view=values", { cache: "no-store" }); const j = await r.json(); if (j.kind !== "values") throw 0; drawResults(j); } catch (e) { drawResults(null); } };
  setTimeout(load); VR_T = setInterval(load, 10000);
  return `<div class="vproj"><p class="thlab">Class 1 · The class’s top value</p><div id="vr"><p class="quiet">Loading…</p></div></div>`;
}
function drawResults(j) {
  const el = document.getElementById("vr"); if (!el) return;
  if (!j) { el.innerHTML = `<h1>The class’s values</h1><p class="sub">Results appear here once the survey is switched on and students start answering. This page refreshes itself every ten seconds.</p>`; return; }
  const t3 = j.three || {}, t5 = j.five || {}, n = j.responses || 0;
  const rows = (window.VALUES || []).map((v) => [v, t3[v] || 0, t5[v] || 0]).filter((r) => r[2] > 0).sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0].localeCompare(b[0]));
  const max = Math.max(1, ...rows.map((r) => r[2]));
  el.innerHTML = `<div class="vrhead"><h1>${rows.length ? esc(rows[0][0]) : "The class’s values"}</h1><p class="vrn"><b>${n}</b> ${n === 1 ? "student" : "students"}</p></div>
  ${rows.length ? `<p class="vrlegend"><span class="k3"></span>In their top three <span class="k5"></span>In their top five</p>
  <ol class="vrbars">${rows.map(([v, a, b], i) => `<li><span class="vrl">${esc(v)}</span><span class="vrt"><span class="b5" style="width:${(b / max) * 100}%"></span><span class="b3" style="width:${(a / max) * 100}%"></span></span><span class="vrv"><b>${a}</b> / ${b}</span></li>`).join("")}</ol>
  <p class="quiet">Never chosen: ${esc((window.VALUES || []).filter((v) => !t5[v]).join(", ") || "none")}</p>` : `<p class="sub">No answers yet. This page refreshes itself every ten seconds.</p>`}`;
}

/* ---------- Library ---------- */
const GROUPS = [["Delaware law", "Delaware law"], ["Resource", "Resources"], ["Form", "Forms"], ["Book", "Books"], ["Essay", "Essays"], ["Tax authority", "Tax"], ["Securities rule", "Securities and funds"], ["Ethics", "Professional responsibility"], ["Market data", "Market research"]];
let LIB = { g: "", q: "" };
function library() {
  setTimeout(() => {
    document.getElementById("chips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; LIB.g = b.dataset.g; drawLib(); });
    document.getElementById("lq").addEventListener("input", (e) => { LIB.q = e.target.value.toLowerCase(); drawLib(); });
    drawLib();
  });
  return `<div class="narrow gwide">${libTabs("library")}<h1>Library</h1>
  <p class="sub">Books, model documents and sources for the course.</p>
  <label class="f" style="margin-bottom:14px">Search<input type="search" id="lq" placeholder="QSBS, NVCA, tender offer"></label>
  <div class="chips" id="chips"></div><div id="lib"></div></div>`;
}
function drawLib() {
  document.getElementById("chips").innerHTML = [["", "All"]].concat(GROUPS).map(([g, l]) => `<button type="button" data-g="${esc(g)}" class="${LIB.g === g ? "on" : ""}">${esc(l)}</button>`).join("");
  const match = (id) => { const r = R[id]; return (!LIB.g || r.kind === LIB.g) && (!LIB.q || (r.t + " " + r.topic + " " + r.kind).toLowerCase().includes(LIB.q)); };
  let gi = 0;
  const html = GROUPS.map(([g, l]) => { const ids = Object.keys(R).filter((id) => R[id].kind === g && match(id)); return ids.length ? `<section class="libsec gcard c${(gi++ % 4) + 1}"><h2 class="libh"><span>${esc(l)}</span><span class="libn">${ids.length}</span></h2><ul class="libgrid">${ids.map((id) => item(id, true)).join("")}</ul></section>` : ""; }).join("");
  document.getElementById("lib").innerHTML = html || '<p class="quiet">Nothing matches that search.</p>';
}

const libTabs = (on) => `<div class="seg" role="tablist" aria-label="Library">${[["library", "Sources"], ["glossary", "Glossary"]].map(([k, l]) => `<a role="tab" aria-selected="${k === on}" class="${k === on ? "on" : ""}" href="#${k}">${l}</a>`).join("")}</div>`;
/* ---------- Case ---------- */
const caseTabs = (on) => `<div class="seg" role="tablist" aria-label="Case">${[["case", "The story"], ["people", "The people"]].map(([k, l]) => `<a role="tab" aria-selected="${k === on}" class="${k === on ? "on" : ""}" href="#${k}">${l}</a>`).join("")}</div>`;
function peopleView() {
  const P = window.PEOPLE || [];
  return `<div class="narrow gwide">${caseTabs("people")}<h1>The people</h1>
  <p class="sub">Everyone you will hear from in the case and the practice inboxes. You are a second-year associate at Hart & Lowell.</p>
  ${P.map((g, pi) => `<section class="libsec gcard c${(pi % 4) + 1}"><h2 class="libh"><span>${esc(g.group)}</span><span class="libn">${g.people.length}</span></h2><p class="pnote">${esc(g.note)}</p><div class="cast">${g.people.map((p) => `<details class="person"><summary>${window.avatarSvg ? window.avatarSvg(p.name, 64) : ""}<div class="pinfo"><b>${esc(p.name)}</b><span>${esc(p.role)}</span><span class="quiet">${esc(p.line)}</span></div></summary>
    <dl><dt>What they’re like</dt><dd>${esc(p.like)}</dd><dt>What they want</dt><dd>${esc(p.wants)}</dd>${p.habits ? `<dt>Habits that make work for you</dt><dd>${esc(p.habits)}</dd>` : ""}${p.irks ? `<dt>What irritates them</dt><dd>${esc(p.irks)}</dd>` : ""}${p.says ? `<dt>Things they say</dt><dd>${esc(p.says)}</dd>` : ""}<dt>How they write</dt><dd>${esc(p.writes)}</dd><dt>Where they show up</dt><dd>${esc(p.classes)}</dd></dl></details>`).join("")}</div></section>`).join("")}</div>`;
}
function caseView() {
  const S = window.STORY || [], now = new Date(), T = !!(window.teacherOn && window.teacherOn());
  const rel = (c) => { const pw = WEEKS.find((x) => x.n === c.w - 1); return c.w === 1 || !pw ? null : classDate(pw); };
  const seen = S.filter((c) => { const r = rel(c); return !r || now > r || T; });
  const next = S.find((c) => !seen.includes(c));
  const day = (d) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  return `<div class="narrow gwide">${caseTabs("case")}<h1>Mostly Human AI</h1>
  <p class="sub">A story told over the semester. A new chapter appears after each class, and each one sets up the next class.</p>
  ${seen.map((c, i) => { const r = rel(c), early = T && r && now <= r; return `<article class="chap gcard c${(S.indexOf(c) % 4) + 1}"><div class="chpanel"><span class="chlab">Chapter</span><span class="chnum">${S.indexOf(c) + 1}</span></div><div class="chbody"><h2>${esc(c.t)}</h2>${c.p.map((x) => `<p>${x}</p>`).join("")}${early ? `<p class="flag">Students see this chapter after class on ${esc(day(r))}.</p>` : ""}${(window.INBOX || {})[c.w] ? `<p><a class="chinbox" href="#inbox-${c.w}">Practice inbox for this chapter →</a></p>` : ""}</div></article>`; }).join("")}
  ${next ? `<p class="nextch">The next chapter, “${esc(next.t)},” appears after class on ${esc(day(rel(next)))}.</p>` : ""}
  </div>`;
}

/* ---------- Tools: shared rounds model ---------- */
const DEFAULT = {
  founders: [{ name: "Abigail", shares: 4e6 }, { name: "Bernard", shares: 4e6 }, { name: "Charlie", shares: 1.5e6 }],
  pool: 1e6,
  fmv: { inc: 0.0001, pre: 0.10, Seed: 0.20, A: 0.30, B: 0.45 },
  grants: [{ name: "Dana (first engineer)", n: 250000, at: "Incorporation" }, { name: "Eli (head of product)", n: 200000, at: "Pre-seed" },
    { name: "Farah (VP Sales)", n: 350000, at: "Seed" }, { name: "Gabe (engineer)", n: 150000, at: "Seed" },
    { name: "Hana (CFO)", n: 400000, at: "Series A" }, { name: "Other employees (15)", n: 900000, at: "Series A" }, { name: "Other employees (25)", n: 1200000, at: "Series B" }],
  safes: [{ name: "Pre-seed angels", inv: 6e5, cap: 25e6, disc: 0 }, { name: "Leo", inv: 2.5e5, cap: 25e6, disc: 0 }, { name: "Seed funds", inv: 20e6, cap: 100e6, disc: 0 }],
  Seed: { investor: "Seed lead", pre: 170e6, inv: 30e6, poolPost: 0.10 },
  A: { investor: "Series A lead", pre: 880e6, inv: 120e6, poolPost: 0.12 },
  B: { investor: "Series B lead", pre: 9e9, inv: 1e9, poolPost: 0.10, seller: "Charlie", sec: 5e5 },
  terms: { Seed: { mult: 1, part: false, capMult: 0 }, A: { mult: 1, part: false, capMult: 0 }, B: { mult: 1, part: false, capMult: 0 } },
  wf: { exit: 600e6, debt: 0, fees: 0.02, seniority: "pari", poolGranted: 0.7, who: "Abigail" }
};
let ST = (() => { const d = JSON.parse(JSON.stringify(DEFAULT)), s = store.get("vcl-cap-v4", {}); Object.keys(d).forEach((k) => { if (s[k] !== undefined) d[k] = (typeof d[k] === "object" && !Array.isArray(d[k])) ? Object.assign(d[k], s[k]) : s[k]; }); return d; })();
const save = () => store.set("vcl-cap-v4", ST);
const TOOLS = [["captable", "Cap table"], ["movie", "Cap table movie"], ["safex", "SAFEs"], ["dilution", "Dilution"], ["waterfall", "Exit waterfall"], ["termsheets", "Term sheets"], ["pref", "Preferred stock"], ["recap", "Recapitalization"], ["tax", "Tax"], ["fund", "Fund economics"]];
// Each tool opens on the day of the first class that uses it (its tools list or a scenario button).
const TOOL_OPEN = (() => { const m = { safex: 3, movie: 12 }; WEEKS.forEach((w) => [...(w.tools || []), ...(w.scenarios || []).map((x) => x.tool)].forEach((t) => { if (t && (!(t in m) || w.n < m[t])) m[t] = w.n; })); return m; })();
const toolWeek = (k) => WEEKS.find((w) => w.n === TOOL_OPEN[k]);
// A tool opens a week before the class that first uses it, so students can work with it before class.
const toolOpensOn = (k) => { const d = new Date(toolWeek(k).date + ", 2027 00:00"); d.setDate(d.getDate() - 7); return d; };
const toolOpenDay = (k) => toolOpensOn(k).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
const toolOpen = (k) => !TOOL_OPEN[k] || !!C.toolsPreview || !!(window.teacherOn && window.teacherOn()) || new Date() >= toolOpensOn(k);
const toolOrder = () => Object.keys(TOOL_OPEN).sort((a, b) => TOOL_OPEN[a] - TOOL_OPEN[b]);
function tabNext() { const k = toolOrder().find((t) => !toolOpen(t)); return k ? `<span class="quiet tnext">Next: ${esc(TOOLNAME[k])}, opens ${esc(toolOpenDay(k).replace(/^\w+, /, ""))}</span>` : ""; }
function toolLocked(k) {
  const w = toolWeek(k);
  return `<div class="narrow"><h1>Tools</h1><p class="sub">The tools open one at a time, a week before the class that uses them. ${esc(TOOLNAME[k])} opens on ${esc(toolOpenDay(k))}, a week before Class ${w.n}.</p>
  <ul class="list">${toolOrder().map((t) => { const x = toolWeek(t), o = toolOpen(t); return `<li>${o ? `<a href="#${t}">${esc(TOOLNAME[t])}</a>` : `<b>${esc(TOOLNAME[t])}</b>`}<span class="meta">${o ? "Open" : `Opens ${esc(toolOpenDay(t))}, a week before Class ${x.n}`}</span></li>`; }).join("")}</ul></div>`;
}
const TOOLBLURB = { captable: "Who owns what, holder by holder.", movie: "The cap table, round by round, as a film.", safex: "How SAFEs convert at the next priced round.", dilution: "What each round does to everyone’s stake.", waterfall: "Who gets paid, and how much, when the company sells.", termsheets: "How the key terms move the money.", pref: "Participation, the pref stack and anti-dilution, in dollars.", recap: "Reset the pref stack and refill the pool. See who gets diluted, and who gets paid.", tax: "What founders and employees owe, and when.", fund: "How fees and carry shape what investors get back." };
const toolSeq = () => TOOLS.map(([k]) => k).sort((a, b) => (TOOL_OPEN[a] || 0) - (TOOL_OPEN[b] || 0));
const toolColor = (k) => "c" + ((toolSeq().indexOf(k) % 8) + 1);
// Each class's key concepts (slide 2 of its deck), and the tool that puts each one in numbers.
const CONCEPTS = [
  [1, [["The power law: one winner has to return the fund", "fund"], ["Gross v. net multiple: what fees and carry take", "fund"]]],
  [2, [["The first cap table and the option pool", "captable"], ["Founder vesting and the 83(b) election", "tax"]]],
  [3, [["Pre-money + new money = post-money", "dilution"], ["The cap: amount ÷ cap = what you own", "safex"], ["The discount", "safex"], ["Pro rata: what it costs to keep your percentage", "safex"], ["Dilution, round by round", "dilution"]]],
  [4, [["The spread and the 409A", "tax"], ["ISO v. NSO, and what it costs to exercise", "tax"], ["Fully diluted ownership", "captable"], ["QSBS", "tax"]]],
  [5, [["What goes in the pre-money: the pool shuffle", "dilution"], ["Participating v. non-participating", "pref"], ["The pref stack: senior v. pari passu", "pref"], ["Anti-dilution: full ratchet v. weighted average", "pref"], ["Price v. terms: three Series A term sheets", "termsheets"]]],
  [10, [["Why recaps are so dilutive", "recap"], ["Repricing options after a reset", "recap"], ["Pull-through: getting the preference back", "recap"]]]
];
function conceptMap() {
  return `<h2 style="margin-top:44px">Key concepts, by class</h2><div class="scroll"><table class="cmap"><tbody>${CONCEPTS.map(([n, items]) => items.map(([c, k], i) => `<tr>${i ? "" : `<th scope="rowgroup" rowspan="${items.length}">Class ${n}</th>`}<td>${esc(c)}</td><td>${toolOpen(k) ? `<a href="#${k}">${esc(TOOLNAME[k])}</a>` : `<span class="quiet">${esc(TOOLNAME[k])} (opens ${esc(toolOpenDay(k).replace(/^\w+, /, ""))})</span>`}</td></tr>`).join("")).join("")}</tbody></table></div>`;
}
function toolsHome() {
  const all = toolSeq();
  return `<div class="narrow gwide"><h1>Tools</h1>
  <p class="sub">Small calculators built on the Mostly Human AI case. Each one opens a week before the class that uses it.</p>
  <div class="gcards tcards">${all.map((k, i) => { const w = toolWeek(k), open = toolOpen(k);
    return `<a class="gcard tcard ${toolColor(k)}${open ? "" : " locked"}" href="#${k}">
      <span class="gctop"><span class="tcnum">${String(i + 1).padStart(2, "0")}</span>${w ? `<span class="gctag">Class ${w.n}</span>` : ""}</span>
      <span class="gcmain"><span class="gcname">${esc(TOOLNAME[k])}</span><span class="gcbio">${esc(TOOLBLURB[k] || "")}</span></span>
      <span class="gcdate">${open ? `<b>Open</b><span>Try it →</span>` : `<b>Opens ${esc(toolOpenDay(k).replace(/^\w+, /, ""))}</b><span>Locked</span>`}</span></a>`; }).join("")}</div>${conceptMap()}</div>`;
}
const tabs = (on) => `<section class="thero gcard ${toolColor(on)}"><p class="thlab"><a href="#tools">← All tools</a></p><h1>${esc((TOOLS.find(([k]) => k === on) || [, "Tools"])[1])}</h1><p class="thblurb">${esc(TOOLBLURB[on] || "")}</p><div class="tabs">${TOOLS.filter(([k]) => toolOpen(k)).map(([k, l]) => `<a href="#${k}" class="${k === on ? "on" : ""}">${l}</a>`).join("")}${tabNext()}</div></section>${SHARED ? `<p class="ask" style="margin-top:-12px">You opened a shared link, so these are the sender’s numbers. Press Start over to go back to the class defaults.</p>` : ""}<p class="sharerow"><button type="button" class="ghost" id="share">Copy link to these numbers</button><span class="quiet" id="sharemsg" aria-live="polite"></span></p><p class="quiet" id="sharebox" hidden></p>`;

const GRANT_STAGES = ["Incorporation", "Pre-seed", "Seed", "Series A", "Series B"];
// Options granted at a stage come out of the unallocated pool and are held by named employees.
function grantAt(state, st, stage, strike) {
  const holders = state.holders.map((h) => ({ ...h })); let pool = state.pool;
  (st.grants || []).filter((g) => g.at === stage && +g.n > 0).forEach((g) => {
    const n = Math.min(+g.n, Math.max(0, pool)); if (n <= 0) return;
    holders.push({ name: g.name, cls: "Options", shares: n, option: true, strike, at: stage }); pool -= n;
  });
  return { ...state, holders, pool };
}
function computeCap(st) {
  const F = Object.assign({}, DEFAULT.fmv, st.fmv || {});
  const fmvInc = +F.inc || 0;
  const s0 = grantAt({ holders: st.founders.map((f) => ({ name: f.name, cls: "Common", shares: +f.shares || 0 })), pool: +st.pool || 0 }, st, "Incorporation", fmvInc);
  const safes = st.safes.filter((s) => s.inv > 0);
  // Before a priced round there is no preferred price, so the pre-seed 409A is taken off the price implied by the lowest SAFE cap.
  const capsP = safes.filter((s) => s.cap > 0);
  const S00 = SIM.sum(s0.holders.map((h) => h.shares)) + s0.pool;
  const capPrice = capsP.length ? Math.min(...capsP.map((s) => s.cap)) / (S00 / (1 - Math.min(0.9, SIM.sum(capsP.map((s) => s.inv / s.cap))))) : 0;
  const fmvPre = Math.max(fmvInc, capPrice * (+F.pre || 0));
  const pre = grantAt(s0, st, "Pre-seed", fmvPre);
  // Angel stage: what the capped SAFEs would own if they converted at their caps (an estimate; they hold no shares yet).
  const capped = safes.filter((s) => s.cap > 0);
  const frac = SIM.sum(capped.map((s) => s.inv / s.cap));
  const S0 = SIM.sum(pre.holders.map((h) => h.shares)) + pre.pool;
  const Ccap = frac < 1 ? S0 / (1 - frac) : S0;
  const angelEst = { holders: pre.holders.concat(capped.map((s) => ({ name: s.name, cls: "Seed", shares: s.inv / s.cap * Ccap }))), pool: pre.pool };
  const seedR = SIM.pricedRound(pre, safes, { ...st.Seed, cls: "Seed" });
  const fmvSeed = seedR.price * (+F.Seed || 0);
  const seed = { ...seedR, ...grantAt(seedR, st, "Seed", fmvSeed) };
  const aR = SIM.pricedRound({ holders: seed.holders, pool: seed.pool }, [], { ...st.A, cls: "A" });
  const fmvA = aR.price * (+F.A || 0);
  const a = { ...aR, ...grantAt(aR, st, "Series A", fmvA) };
  const bR = SIM.pricedRound({ holders: a.holders, pool: a.pool }, [], { ...st.B, cls: "B" });
  const fmvB = bR.price * (+F.B || 0);
  const b = { ...bR, ...grantAt(bR, st, "Series B", fmvB) };
  const last = SIM.secondary(b, st.B.seller, st.B.investor, +st.B.sec || 0, "Common");
  last.post = b.post;
  const stages = [
    { name: "Incorporation", s: s0, fmv: fmvInc, pref: 0 },
    { name: "Pre-seed", s: angelEst, est: true, safes, fmv: fmvPre, pref: capPrice, prefLabel: "SAFE cap price" },
    { name: "Seed", s: seed, r: seed, round: st.Seed, fmv: fmvSeed, pref: seedR.price },
    { name: "Series A", s: a, r: a, round: st.A, fmv: fmvA, pref: aR.price },
    { name: "Series B", s: last, r: b, round: st.B, fmv: fmvB, pref: bR.price }
  ];
  return { stages, last, seed, a, b };
}
// Ownership with every employee's granted options shown as one slice, for the pies.
function ownG(state) {
  const opt = state.holders.filter((h) => h.option), rest = state.holders.filter((h) => !h.option);
  const holders = opt.length ? rest.concat([{ name: "Options granted", cls: "Options", shares: SIM.sum(opt.map((h) => h.shares)) }]) : rest;
  return SIM.ownership({ ...state, holders });
}
const FOUNDER_C = ["#19285C", "#EA342A", "#354214", "#303A3E"];
function colorFor(name, i) {
  const n = String(name), fi = ST.founders.findIndex((f) => f.name === n);
  if (fi >= 0) return FOUNDER_C[fi % FOUNDER_C.length];
  if (/^(Option pool|Unallocated pool|Available for grant)$/.test(n)) return "#d6d8d6";
  const gi = (ST.grants || []).findIndex((g) => g.name === n);
  if (gi >= 0) return ["#D3F565", "#a9cc3c", "#e6fa9e", "#7d8a3a", "#c3e655", "#eefcc4", "#93b52a"][gi % 7];
  if (/Employees|Options granted|options/i.test(n)) return "#D3F565";
  if (/^Founders$/.test(n)) return "#19285C";
  if (/^Other common$/.test(n)) return "#A9B0B2";
  if (/secondary/i.test(n)) return "#f08a83";
  if (/Series B/i.test(n) || n === ST.B.investor) return "#a23b2a";
  if (/Series A/i.test(n) || n === ST.A.investor) return "#5b4a8b";
  if (/^Seed/i.test(n) || n === ST.Seed.investor) return "#2f7f7a";
  if (/Angel|SAFE|Ruth/i.test(n)) return "#8e4f7a";
  if (/Marcus/i.test(n)) return "#b07aa1";
  if (/lender|Debt/i.test(n)) return "#4a4f57";
  if (/fees/i.test(n)) return "#9aa1a9";
  return PAL[i % PAL.length];
}
// Text color that stays readable on a given fill.
function inkOn(hex) {
  const h = String(hex).replace("#", ""); if (h.length < 6) return "#1a1917";
  const [r, g, b] = [0, 2, 4].map((k) => { const c = parseInt(h.slice(k, k + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? "#1a1917" : "#ffffff";
}
const colorMap = (names) => { const m = {}, seen = {}; names.forEach((n, i) => { let c = colorFor(n, i); if (/^Angel/.test(n)) { seen.angel = (seen.angel || 0) + 1; if (seen.angel === 2) c = "#b07aa1"; if (seen.angel > 2) c = PAL[i % PAL.length]; } m[n] = c; }); return m; };
function bind(root, obj, after) {
  root.addEventListener("input", (e) => {
    const el = e.target, k = el.dataset.k; if (!k) return;
    let v = el.type === "checkbox" ? el.checked : el.value;
    if (el.dataset.u) { v = parseFloat(v); if (isNaN(v)) return; v = el.dataset.u === "M" ? v * 1e6 : el.dataset.u === "%" ? v / 100 : v; }
    const p = k.split("."); let o = obj; p.slice(0, -1).forEach((x) => (o = o[x])); o[p[p.length - 1]] = v;
    after();
  });
}
const inp = (k, val, u, label, cls = "") => {
  const shown = u === "M" ? +(val / 1e6).toFixed(4) : u === "%" ? +(val * 100).toFixed(3) : val;
  const unit = u === "M" ? " ($M)" : u === "%" ? " (%)" : "";
  return `<label class="f ${cls}">${esc(label)}${unit}<input id="i-${k.replace(/\./g, "-")}" ${u ? 'type="number" step="any" inputmode="decimal"' : 'type="text"'} data-k="${k}" ${u ? `data-u="${u}"` : ""} value="${esc(shown)}"></label>`;
};
const BAD = '<p class="quiet">These numbers don’t make a valid round. Check that each pre-money and raise is above zero.</p>';

/* ---------- Cap table (Carta-style) ---------- */
let ASOF = "Series B";
const CLS = [["Common", "Common"], ["Seed", "Seed Pref."], ["A", "Series A Pref."], ["B", "Series B Pref."]];
function capRows(stage) {
  const s = stage.s, total = SIM.sum(s.holders.map((h) => h.shares)) + s.pool, rows = {}, order = [];
  s.holders.forEach((h) => {
    const key = h.name.replace(/ \(secondary\)$/, "");
    if (!rows[key]) { rows[key] = { name: key, by: {}, inv: 0, founder: ST.founders.some((f) => f.name === key), emp: !!h.option, strike: h.strike, at: h.at }; order.push(key); }
    rows[key].by[h.cls] = (rows[key].by[h.cls] || 0) + h.shares;
    rows[key].inv += h.secondary ? 0 : h.invested || 0;
  });
  const list = order.map((k) => rows[k]);
  list.forEach((r) => { r.fd = SIM.sum(Object.values(r.by)); r.pct = r.fd / total; });
  const used = CLS.filter(([c]) => s.holders.some((h) => h.cls === c && h.shares > 0));
  return { list, total, used, pool: s.pool };
}
function captable() {
  setTimeout(drawCarta);
  return `${tabs("captable")}
  <p class="sub">Mostly Human AI’s cap table, holder by holder. The rounds come from the <a href="#dilution">Dilution</a> tab: change a number there and this updates.</p>
  <div id="carta"></div>`;
}
function drawCarta() {
  const el = document.getElementById("carta"); if (!el) return;
  let out; try { out = computeCap(ST); } catch (e) { el.innerHTML = BAD; return; }
  const stage = out.stages.find((s) => s.name === ASOF) || out.stages[out.stages.length - 1];
  const { list, total, used, pool } = capRows(stage);
  const latestR = [...out.stages].slice(0, out.stages.indexOf(stage) + 1).reverse().find((s) => s.r);
  const raised = SIM.sum(list.map((r) => r.inv));
  const cell = (v) => (v ? num(v) : "");
  const tot = (c) => SIM.sum(list.map((r) => r.by[c] || 0));
  let h = `<div class="seg" role="group" aria-label="Show the cap table as of">${out.stages.map((s) => `<button type="button" class="${s === stage ? "on" : ""}" data-asof="${esc(s.name)}">${esc(s.name)}</button>`).join("")}</div>
  <div class="kpis"><div><b>${num(total)}</b><span>Fully diluted shares</span></div><div><b>${latestR ? money(latestR.r.price) : "—"}</b><span>${latestR ? esc(latestR.name) + " price per share" : "No priced round yet"}</span></div><div><b>${latestR ? money(latestR.r.post) : "—"}</b><span>Post-money valuation</span></div><div><b>${money(raised + (stage.est ? SIM.sum(stage.safes.map((s) => s.inv)) : 0))}</b><span>Total raised</span></div><div><b>${px(stage.fmv)}</b><span>409A value of a common share${stage.pref ? `, ${pct(stage.fmv / stage.pref, 0)} of the ${stage.prefLabel || "preferred price"}` : ""}</span></div></div>`;
  h += `<div class="scroll"><table class="carta"><thead><tr><th>Stakeholder</th>${used.map(([, l]) => `<th class="n">${l}</th>`).join("")}<th class="n">Options</th><th class="n">Fully diluted</th><th class="n">FD %</th><th class="n">Invested</th></tr></thead><tbody>`;
  const row = (r) => `<tr><td>${esc(r.name)}${stage.est && !r.founder && !r.emp ? ' <span class="tag">as converted</span>' : ""}${r.emp ? ` <span class="tag">strike ${px(r.strike)}</span>` : ""}</td>${used.map(([c]) => `<td class="n">${cell(r.by[c])}</td>`).join("")}<td class="n">${cell(r.by.Options)}</td><td class="n">${num(r.fd)}</td><td class="n">${pct(r.pct)}</td><td class="n">${r.inv ? money(r.inv) : ""}</td></tr>`;
  const f = list.filter((r) => r.founder), emp = list.filter((r) => r.emp), inv = list.filter((r) => !r.founder && !r.emp);
  const granted = SIM.sum(emp.map((r) => r.by.Options || 0));
  h += `<tr class="grp"><td colspan="${used.length + 5}">Founders</td></tr>` + f.map(row).join("");
  if (inv.length) h += `<tr class="grp"><td colspan="${used.length + 5}">Investors</td></tr>` + inv.map(row).join("");
  h += `<tr class="grp"><td colspan="${used.length + 5}">Option holders</td></tr>` + (emp.length ? emp.map(row).join("") : `<tr><td colspan="${used.length + 5}" class="quiet">No options granted yet.</td></tr>`);
  h += `<tr><td>Available for grant</td>${used.map(() => `<td class="n"></td>`).join("")}<td class="n">${num(pool)}</td><td class="n">${num(pool)}</td><td class="n">${pct(pool / total)}</td><td class="n"></td></tr>`;
  h += `<tr class="tot"><td>Total</td>${used.map(([c]) => `<td class="n">${num(tot(c))}</td>`).join("")}<td class="n">${num(pool + granted)}</td><td class="n">${num(total)}</td><td class="n">100%</td><td class="n">${money(raised)}</td></tr></tbody></table></div>`;
  if (stage.est && stage.safes.length) {
    h += `<h3>SAFEs outstanding</h3><p class="quiet">SAFEs aren’t shares yet. They convert into Seed Preferred at the Seed round. The table above shows what the capped SAFEs would own if they converted at their caps today.</p>
    <div class="scroll"><table class="carta"><thead><tr><th>Holder</th><th class="n">Amount</th><th class="n">Valuation cap</th><th class="n">Discount</th><th>Type</th></tr></thead><tbody>${stage.safes.map((s) => `<tr><td>${esc(s.name)}</td><td class="n">${money(s.inv)}</td><td class="n">${s.cap ? money(s.cap) : "None"}</td><td class="n">${s.disc ? pct(s.disc, 0) : "None"}</td><td>Post-money SAFE</td></tr>`).join("")}</tbody></table></div>`;
  }
  h += `<h3>Option grants</h3><p class="quiet">Each grant comes out of the unallocated pool at the stage you pick, so it shows from that stage on. If the pool runs short, the grant is cut to what is left. A round’s pool top-up is sized on the unallocated pool.</p>
  <form id="grants" onsubmit="return false"><div class="scroll"><table class="carta"><thead><tr><th>Employee</th><th class="n">Options</th><th>Granted at</th><th></th></tr></thead><tbody>${(ST.grants || []).map((g, i) => `<tr><td><input type="text" data-g="${i}" data-f="name" value="${esc(g.name)}" aria-label="Employee name"></td><td class="n"><input type="number" step="1000" min="0" data-g="${i}" data-f="n" value="${+g.n}" aria-label="Options" style="max-width:9em"></td><td><select data-g="${i}" data-f="at" aria-label="Granted at">${GRANT_STAGES.map((st) => `<option ${st === g.at ? "selected" : ""}>${st}</option>`).join("")}</select></td><td><button type="button" class="ghost" data-gdel="${i}" aria-label="Remove ${esc(g.name)}">Remove</button></td></tr>`).join("")}</tbody></table></div>
  <p><button type="button" class="ghost" id="gadd">Add a grant</button></p></form>`;
  const F = Object.assign({}, DEFAULT.fmv, ST.fmv || {});
  const fi = (k, l, unit) => `<label class="f">${l}${unit}<input type="number" step="any" min="0" data-fmv="${k}" value="${k === "inc" ? F[k] : +(F[k] * 100).toFixed(2)}"></label>`;
  h += `<h3>409A valuation</h3><p class="quiet">Every option’s strike price must be at least the 409A value of a common share on the grant date, so each grant above takes the 409A value of its stage. Common is worth less than preferred because it has no liquidation preference, no special control rights and can’t easily be sold. As the company matures, a sale above the preference stack becomes likelier, so common’s value moves closer to preferred’s.</p>
  <form id="fmvf" onsubmit="return false"><fieldset><legend>409A value of a common share</legend>${fi("inc", "At incorporation", " ($/share)")}${fi("pre", "Pre-seed", " (% of SAFE cap price)")}${fi("Seed", "After the Seed", " (% of preferred)")}${fi("A", "After the Series A", " (% of preferred)")}${fi("B", "After the Series B", " (% of preferred)")}</fieldset></form>
  <div class="scroll"><table class="carta"><thead><tr><th>Stage</th><th class="n">Preferred price</th><th class="n">409A common</th><th class="n">Common ÷ preferred</th></tr></thead><tbody>${out.stages.map((s) => `<tr><td>${esc(s.name)}</td><td class="n">${s.pref ? px(s.pref) + (s.prefLabel ? " (cap)" : "") : "—"}</td><td class="n">${px(s.fmv)}</td><td class="n">${s.pref ? pct(s.fmv / s.pref, 0) : "—"}</td></tr>`).join("")}</tbody></table></div>
  <details><summary>Where the defaults come from</summary><p>Appraisers usually value common with an option pricing model “backsolved” from the latest preferred price, then take a 25% to 35% discount for lack of marketability. Published benchmarks put common at roughly 10% to 30% of the preferred price after a seed round, 20% to 40% after a Series A, 35% to 60% after a Series B and 45% to 70% later on (<a href="https://409a-valuation.com/insights/409a-valuation-benchmarks" target="_blank" rel="noopener">409A Valuations, 2026</a>; <a href="https://www.1752.vc/learn/409a-valuation-investor-guide" target="_blank" rel="noopener">1752vc</a>). The defaults here sit near the middle of each range. Richer preferred terms, such as participation or a 2x preference, push common lower.</p></details>`;
  h += `<p style="margin-top:18px"><button type="button" class="ghost" id="csv">Download as a spreadsheet</button></p>`;
  el.innerHTML = h;
  el.onchange = (e) => {
    const t = e.target;
    if (t.dataset.fmv) { const k = t.dataset.fmv, v = Math.max(0, parseFloat(t.value) || 0); ST.fmv = Object.assign({}, DEFAULT.fmv, ST.fmv || {}); ST.fmv[k] = k === "inc" ? v : v / 100; save(); drawCarta(); return; }
    if (t.dataset.g === undefined) return;
    const g = ST.grants[+t.dataset.g]; if (!g) return;
    g[t.dataset.f] = t.dataset.f === "n" ? Math.max(0, +t.value || 0) : t.value; save(); drawCarta();
  };
  el.onclick = (e) => {
    const a = e.target.dataset && e.target.dataset.asof; if (a) { ASOF = a; drawCarta(); }
    if (e.target.dataset && e.target.dataset.gdel !== undefined) { ST.grants.splice(+e.target.dataset.gdel, 1); save(); drawCarta(); return; }
    if (e.target.id === "gadd") { ST.grants = ST.grants || []; ST.grants.push({ name: "New hire", n: 50000, at: ASOF }); save(); drawCarta(); return; }
    if (e.target.id === "csv") {
      const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const lines = [["Stakeholder", ...used.map(([, l]) => l), "Options and pool", "Fully diluted", "Ownership", "Invested"]]
        .concat(list.map((r) => [r.name, ...used.map(([c]) => Math.round(r.by[c] || 0)), Math.round(r.by.Options || 0), Math.round(r.fd), (r.pct * 100).toFixed(2) + "%", Math.round(r.inv)]))
        .concat([["Available for grant", ...used.map(() => ""), Math.round(pool), Math.round(pool), (pool / total * 100).toFixed(2) + "%", ""]]);
      const url = URL.createObjectURL(new Blob([lines.map((l) => l.map(q).join(",")).join("\n")], { type: "text/csv" }));
      const link = document.createElement("a"); link.href = url; link.download = `Mostly Human AI cap table - ${stage.name}.csv`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };
}

/* ---------- Dilution ---------- */
let DSTAGE = store.get("vcl-dstage", "Incorporation");
const STAGE_NOTE = {
  "Incorporation": "Three founders split the common stock and set aside an option pool for future hires.",
  "Pre-seed": "Angels invest on post-money SAFEs. They hold no shares yet: the chart shows what they would own if the SAFEs converted at their caps.",
  "Seed": "A lead investor prices the company. The angels’ SAFEs convert into Seed Preferred, and the option pool is topped up before the new money comes in.",
  "Series A": "A new lead buys Series A Preferred. The pool is topped up again, so everyone already on the cap table is diluted.",
  "Series B": "A growth investor buys Series B Preferred, and one founder sells some common stock to that investor in a secondary."
};
function pieSvg(rows, col, label) {
  const tot = SIM.sum(rows.map((r) => r.shares)) || 1; let a = -Math.PI / 2, p = "";
  rows.filter((r) => r.shares > 0).forEach((r) => {
    const f = r.shares / tot, b = a + f * 2 * Math.PI, big = f > 0.5 ? 1 : 0;
    const x1 = 50 + 48 * Math.cos(a), y1 = 50 + 48 * Math.sin(a), x2 = 50 + 48 * Math.cos(b), y2 = 50 + 48 * Math.sin(b);
    p += f > 0.9999 ? `<circle cx="50" cy="50" r="48" fill="${col[r.name]}"><title>${esc(r.name)} ${pct(f)}</title></circle>` : `<path d="M50,50 L${x1.toFixed(3)},${y1.toFixed(3)} A48,48 0 ${big} 1 ${x2.toFixed(3)},${y2.toFixed(3)} Z" fill="${col[r.name]}" stroke="var(--bg)" stroke-width="0.6"><title>${esc(r.name)} ${pct(f)}</title></path>`;
    a = b;
  });
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(label)}">${p}</svg>`;
}
function dilution() {
  setTimeout(() => {
    const c = document.getElementById("dil");
    c.addEventListener("click", (e) => {
      const s = e.target.dataset.stage; if (s) { DSTAGE = s; store.set("vcl-dstage", s); paintDil(); return; }
      const d = e.target.dataset.del;
      if (d !== undefined) { ST.safes.splice(+d, 1); save(); paintDil(); }
      if (e.target.id === "addsafe") { ST.safes.push({ name: "Angel " + (ST.safes.length + 1), inv: 1e5, cap: 10e6, disc: 0 }); save(); paintDil(); }
      if (e.target.id === "reset") { ST = JSON.parse(JSON.stringify(DEFAULT)); SHARED = false; save(); route(); }
    });
    bind(c, ST, () => { save(); drawDil(); });
    c.addEventListener("change", (e) => { if (e.target.tagName === "SELECT") { save(); drawDil(); } });
    paintDil();
  });
  return `${tabs("dilution")}
  <p class="sub">Walk Mostly Human AI through each stage, from incorporation to a Series B. Change any number and every later stage updates.</p>
  <div id="dil"></div>
  <details><summary>How the numbers are calculated</summary><p>The pre-seed SAFEs follow the YC post-money form and convert at the Seed round into Seed Preferred. Each SAFE owns its amount divided by its cap, measured against every share, option and converting SAFE, but not the new pool added in the round. A SAFE with a discount converts at the cap price or the discounted Seed price, whichever is lower.</p><p>In each priced round, the new option pool is counted in the pre-money, so it dilutes the existing holders, not the new investor. That is why the effective pre-money is lower than the headline number. The Series B secondary moves existing shares to the buyer and does not change the share count.</p></details>`;
}
function dilInputs(stage) {
  const round = (k) => inp(`${k}.pre`, ST[k].pre, "M", "Pre-money") + inp(`${k}.inv`, ST[k].inv, "M", "Raise") + inp(`${k}.poolPost`, ST[k].poolPost, "%", "Option pool after the round", "w");
  if (stage === "Incorporation") return `<fieldset><legend>Founders</legend>${ST.founders.map((f, i) => inp(`founders.${i}.name`, f.name, "", "Name") + inp(`founders.${i}.shares`, f.shares, "n", "Shares")).join("")}${inp("pool", ST.pool, "n", "Option pool shares", "w")}</fieldset>`;
  if (stage === "Pre-seed") return `<fieldset><legend>Angels on post-money SAFEs</legend>${ST.safes.map((s, i) => `<div class="safe-row">${inp(`safes.${i}.name`, s.name, "", "Angel", "nm")}${inp(`safes.${i}.inv`, s.inv, "M", "Amount")}${inp(`safes.${i}.cap`, s.cap, "M", "Cap")}${inp(`safes.${i}.disc`, s.disc, "%", "Disc.")}<button class="ghost" data-del="${i}" type="button" aria-label="Remove ${esc(s.name)}">×</button></div>`).join("")}<button class="ghost w" id="addsafe" type="button">Add an angel</button></fieldset>`;
  if (stage === "Seed") return `<fieldset><legend>Seed round</legend>${round("Seed")}</fieldset>`;
  if (stage === "Series A") return `<fieldset><legend>Series A</legend>${round("A")}</fieldset>`;
  return `<fieldset><legend>Series B</legend>${round("B")}<label class="f">Founder selling<select id="i-B-seller" data-k="B.seller">${ST.founders.map((f) => `<option ${f.name === ST.B.seller ? "selected" : ""}>${esc(f.name)}</option>`).join("")}</select></label>${inp("B.sec", ST.B.sec, "n", "Shares sold")}</fieldset>`;
}
function paintDil() {
  const el = document.getElementById("dil"); if (!el) return;
  const names = ["Incorporation", "Pre-seed", "Seed", "Series A", "Series B"];
  if (!names.includes(DSTAGE)) DSTAGE = names[0];
  const i = names.indexOf(DSTAGE);
  el.innerHTML = `<div class="seg" role="tablist" aria-label="Stage">${names.map((n) => `<button type="button" role="tab" aria-selected="${n === DSTAGE}" class="${n === DSTAGE ? "on" : ""}" data-stage="${esc(n)}">${esc(n)}</button>`).join("")}</div>
  <div class="tool"><form class="ctl" onsubmit="return false"><p class="quiet" style="margin:0 0 8px">${esc(STAGE_NOTE[DSTAGE])}</p>${dilInputs(DSTAGE)}
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">${i > 0 ? `<button type="button" class="ghost" data-stage="${esc(names[i - 1])}">Back to ${esc(names[i - 1])}</button>` : ""}${i < names.length - 1 ? `<button type="button" data-stage="${esc(names[i + 1])}">Next: ${esc(names[i + 1])}</button>` : ""}</p>
    <button class="ghost" id="reset" type="button">Start over</button></form>
  <div class="res" id="res"></div></div>
  <h2 style="margin-top:40px">Dilution by round</h2><div id="byround"></div>`;
  drawDil();
}
function drawDil() {
  const res = document.getElementById("res"), br = document.getElementById("byround"); if (!res) return;
  let out; try { out = computeCap(ST); } catch (e) { res.innerHTML = BAD; br.innerHTML = ""; return; }
  const all = [...new Set(out.stages.flatMap((s) => ownG(s.s).rows.map((r) => r.name)))].filter((n) => n !== "Option pool").concat("Option pool");
  const col = colorMap(all);
  const isF = (n) => ST.founders.some((f) => f.name === n);
  const fo = (s) => SIM.sum(SIM.ownership(s).rows.filter((r) => isF(r.name)).map((r) => r.pct));
  const k = out.stages.findIndex((s) => s.name === DSTAGE), st = out.stages[k], prev = out.stages[k - 1];
  const rows = ownG(st.s).rows.filter((r) => r.shares > 0);
  let h = `<p class="quiet" style="margin:0">After ${esc(st.name === "Incorporation" ? "incorporation" : "the " + st.name)}, the founders own</p><div class="big">${pct(fo(st.s))}</div>
  <p class="quiet">${prev ? `down from ${pct(fo(prev.s))} before this stage` : "of the fully diluted company"}</p>
  ${st.r ? `<div class="kpis"><div><b>${money(st.r.price)}</b><span>Price per share</span></div><div><b>${money(st.r.post)}</b><span>Post-money</span></div><div><b>${money(st.r.effectivePre)}</b><span>Effective pre-money</span></div></div>` : ""}
  <div class="piewrap"><div class="pie">${pieSvg(rows, col, "Ownership after " + st.name)}</div>
  <ul class="plegend">${rows.map((r) => `<li><i style="background:${col[r.name]}"></i><span>${esc(r.name)}</span><b>${pct(r.pct)}</b></li>`).join("")}</ul></div>`;
  if (st.name === "Seed") h += `<p class="quiet">SAFE conversion prices: ${out.seed.safePrices.map((p, i) => esc(ST.safes.filter((s) => s.inv > 0)[i].name) + " " + money(p)).join(", ") || "no SAFEs"}.</p>`;
  res.innerHTML = h;
  br.innerHTML = `<div class="pies">${out.stages.map((s) => `<button type="button" class="minipie ${s.name === DSTAGE ? "on" : ""}" data-stage="${esc(s.name)}"><span class="pie">${pieSvg(ownG(s.s).rows, col, "Ownership after " + s.name)}</span><b>${esc(s.name)}</b><span class="quiet">Founders ${pct(fo(s.s))}</span></button>`).join("")}</div>
  <div class="legend">${all.map((n) => `<span><i style="background:${col[n]}"></i>${esc(n)}</span>`).join("")}</div>
  <div class="scroll"><table><thead><tr><th>Holder</th>${out.stages.map((s) => `<th class="n">${esc(s.name)}</th>`).join("")}</tr></thead><tbody>${all.map((n) => `<tr><td>${esc(n)}</td>${out.stages.map((s) => { const r = ownG(s.s).rows.find((x) => x.name === n); return `<td class="n">${r && r.shares ? pct(r.pct) : "—"}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
  <p class="quiet">Pre-seed shows the SAFEs as if converted at their caps. See every holder’s shares on the <a href="#captable">Cap table</a> tab.</p>`;
}

/* ---------- Exit waterfall ---------- */
const MAXEX = 1e9;
const sliderToExit = (v) => Math.round((v / 1000) ** 2 * MAXEX / 1e5) * 1e5;
const exitToSlider = (e) => Math.round(Math.sqrt(Math.min(e, MAXEX) / MAXEX) * 1000);
function waterfallView() {
  const t = ST.terms, cls = ["Seed", "A", "B"];
  const termF = (c) => `<fieldset><legend>${c === "Seed" ? "Seed preferred" : "Series " + c}</legend>${inp(`terms.${c}.mult`, t[c].mult, "n", "Preference ×")}<label class="f">Participates<select id="i-terms-${c}-part" data-k="terms.${c}.part"><option value="">No</option><option value="1" ${t[c].part ? "selected" : ""}>Yes</option></select></label>${inp(`terms.${c}.capMult`, t[c].capMult, "n", "Participation cap × (0 for none)", "w")}</fieldset>`;
  setTimeout(() => {
    const c = document.getElementById("ctl");
    bind(c, ST, () => { save(); drawWF(); flowInit(); });
    c.addEventListener("change", (e) => { if (e.target.tagName === "SELECT") { const k = e.target.dataset.k; if (k && k.endsWith(".part")) ST.terms[k.split(".")[1]].part = !!e.target.value; save(); drawWF(); } });
    const sl = document.getElementById("exs");
    sl.addEventListener("input", () => { ST.wf.exit = sliderToExit(+sl.value); document.getElementById("i-wf-exit").value = +(ST.wf.exit / 1e6).toFixed(1); save(); drawWF(); });
    drawWF(); flowInit();
  });
  const holders = computeCap(ST).last.holders.map((h) => h.name).concat("Employees (granted options)");
  return `${tabs("waterfall")}
  <p class="sub">Pick a sale price and see who gets paid. This uses the rounds from the Dilution tab.</p>
  <div class="tool"><form class="ctl" id="ctl" onsubmit="return false">
    <fieldset><legend>The sale</legend><label class="f w">Sale price<input type="range" id="exs" min="0" max="1000" step="1" value="${exitToSlider(ST.wf.exit)}" aria-label="Sale price"></label>${inp("wf.exit", ST.wf.exit, "M", "Sale price")}${inp("wf.debt", ST.wf.debt, "M", "Debt repaid")}${inp("wf.fees", ST.wf.fees, "%", "Deal fees")}${inp("wf.poolGranted", ST.wf.poolGranted, "%", "Options granted")}
    <label class="f w">Whose payout<select id="i-wf-who" data-k="wf.who">${holders.map((n) => `<option ${n === ST.wf.who ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
    <label class="f w">Preferred ranking<select id="i-wf-sen" data-k="wf.seniority"><option value="pari" ${ST.wf.seniority === "pari" ? "selected" : ""}>Equal (pari passu)</option><option value="stacked" ${ST.wf.seniority === "stacked" ? "selected" : ""}>Latest round paid first</option></select></label></fieldset>
    <details><summary>Preferred stock terms</summary><div class="ctl">${cls.map(termF).join("")}</div></details></form>
  <div class="res" id="res"></div></div>
  <p class="quiet">Granted options are treated as exercised, ignoring the strike price. Unallocated options get nothing. Preferred stock converts to common whenever that pays more.</p>${flowHTML()}`;
}
function wfRun(state, exit) {
  const terms = {}; Object.keys(ST.terms).forEach((k) => (terms[k] = { mult: +ST.terms[k].mult || 0, part: !!ST.terms[k].part, capMult: +ST.terms[k].capMult || 0 }));
  return SIM.waterfall(state, terms, { exit, debt: +ST.wf.debt || 0, fees: +ST.wf.fees || 0, seniority: ST.wf.seniority, order: ["B", "A", "Seed"], poolGranted: +ST.wf.poolGranted });
}
function drawWF() {
  const res = document.getElementById("res"); if (!res) return;
  let cap; try { cap = computeCap(ST); } catch (e) { res.innerHTML = '<p class="quiet">Fix the cap table first.</p>'; return; }
  const state = cap.last, ex = ST.wf.exit, w = wfRun(state, ex);
  const sl = document.getElementById("exs"); if (sl && document.activeElement !== sl) sl.value = exitToSlider(ex);
  const rows = w.byHolder.filter((r) => r.value > 0.5 || state.holders.some((h) => h.name === r.name));
  const col = colorMap(rows.map((r) => r.name)), maxV = Math.max(1, ...rows.map((r) => r.value));
  const me = w.byHolder.find((r) => r.name === ST.wf.who), mine = me ? me.value : 0;
  const own = SIM.ownership(state);
  const myPct = ST.wf.who.startsWith("Employees") ? own.rows.find((r) => r.name === "Option pool").pct * ST.wf.poolGranted : (own.rows.find((r) => r.name === ST.wf.who) || {}).pct || 0;
  const conv = Object.keys(w.conv).filter((k) => w.conv[k]).map((c) => (c === "Seed" ? "Seed" : "Series " + c));
  let h = `<p class="quiet" style="margin:0">${esc(ST.wf.who)} gets</p><div class="big">${money(mine)}</div>
  <p>That is ${pct(ex ? mine / ex : 0)} of a ${money(ex)} sale, for someone who owns ${pct(myPct)} of the company. ${conv.length ? conv.join(" and ") + (conv.length > 1 ? " convert" : " converts") + " to common at this price." : "No preferred stock converts at this price."}</p>`;
  h += rows.map((r) => `<div class="hrow"><span>${esc(r.name)}</span><div class="track"><div style="width:${(r.value / maxV) * 100}%;background:${col[r.name]}"></div></div><span class="v">${money(r.value)}</span></div>`).join("");
  h += `<h3>Each holder’s share as the price rises</h3><div class="fig"><svg id="wsvg" role="img" aria-label="Share of sale proceeds by holder at different sale prices"></svg></div><div class="legend">${rows.map((r) => `<span><i style="background:${col[r.name]}"></i>${esc(r.name)}</span>`).join("")}</div>`;
  res.innerHTML = h;
  const svg = document.getElementById("wsvg");
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
    const m = { l: 44, r: 10, t: 10, b: 28 }, iw = W - m.l - m.r, ih = H - m.t - m.b, N = 80, top = Math.max(ex * 2, cap.last.post || 1e8);
    const xs = Array.from({ length: N }, (_, i) => top * (i + 1) / N);
    const shares = xs.map((x) => { const r = wfRun(state, x); return rows.map((row) => { const f = r.byHolder.find((b) => b.name === row.name); return f ? f.value / x : 0; }); });
    const X = (i) => m.l + (i / (N - 1)) * iw, Y = (v) => m.t + ih * (1 - v);
    let acc = xs.map(() => 0), paths = "";
    rows.forEach((row, j) => {
      const lo = acc.slice(); acc = acc.map((a, i) => a + shares[i][j]);
      const up = acc.map((v, i) => `${X(i)},${Y(Math.min(1, v))}`).join(" "), dn = lo.map((v, i) => `${X(i)},${Y(Math.min(1, v))}`).reverse().join(" ");
      paths += `<polygon points="${up} ${dn}" fill="${col[row.name]}"><title>${esc(row.name)}</title></polygon>`;
    });
    const ticks = [0, 0.5, 1].map((v) => `<text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${v * 100}%</text>`).join("");
    const xt = [0.25, 0.5, 0.75, 1].filter((v, i) => W > 520 || i % 2).map((v) => `<text x="${m.l + v * iw}" y="${H - 8}" text-anchor="${v === 1 ? "end" : "middle"}">${money(top * v)}</text>`).join("");
    const cx = m.l + Math.min(1, ex / top) * iw;
    svg.innerHTML = paths + ticks + xt + `<line x1="${cx}" x2="${cx}" y1="${m.t}" y2="${m.t + ih}" stroke="var(--ink)" stroke-width="2"/><text x="${Math.min(cx + 6, W - 70)}" y="${m.t + 14}" class="halo">This sale</text>`;
  };
  if (window._wro) window._wro.disconnect();
  window._wro = new ResizeObserver(draw); window._wro.observe(svg);
}

/* ---------- Term sheets ---------- */
let TSEL = store.get("vcl-tsel", "a");
function termsheets() {
  let seed; try { seed = computeCap(ST).seed; } catch (e) { return `${tabs("termsheets")}${BAD}`; }
  const base = { holders: seed.holders, pool: seed.pool };
  const exits = [600e6, 2e9, 6e9];
  const isF = (n) => ST.founders.some((f) => f.name === n);
  const calc = TS.map((t) => {
    const r = SIM.pricedRound(base, [], { pre: t.pre, inv: t.inv, poolPost: t.pool, investor: "Series A lead", cls: "A" });
    const terms = { Seed: { mult: 1, part: false, capMult: 0 }, A: { mult: t.pref, part: t.participating, capMult: t.cap } };
    const fo = SIM.sum(SIM.ownership(r).rows.filter((x) => isF(x.name)).map((x) => x.pct));
    const pays = exits.map((e) => SIM.sum(SIM.waterfall(r, terms, { exit: e, debt: 0, fees: 0, seniority: /^Senior/.test(t.rank || "") ? "stacked" : "pari", order: ["A", "Seed"], poolGranted: 1 }).byHolder.filter((b) => isF(b.name)).map((b) => b.value)));
    return { t, r, fo, pays };
  });
  const k = Math.max(0, TS.findIndex((t) => t.id === TSEL)), c = calc[k];
  const names = [...new Set(calc.flatMap((x) => x.r.holders.map((h) => h.name)))].concat("Options granted", "Option pool");
  const col = colorMap(names);
  const best = (vals, i) => vals[i] === Math.max(...vals);
  const short = (t) => t.name.replace(/:.*$/, "");
  const pref = (t) => t.pref + "×" + (t.participating ? `, participating${t.cap ? ` to ${t.cap}×` : ""}` : ", non-participating");
  const rows = ownG(c.r).rows.filter((r) => r.shares > 0);
  const terms = [["Pre-money", money(c.t.pre)], ["Raise", money(c.t.inv)], ["Option pool after", pct(c.t.pool, 0)], ["Preference", pref(c.t)], ["Ranking", c.t.rank || "Pari passu with the Seed"], ["Anti-dilution", c.t.antidilution], ["Board", c.t.board], ["Protective provisions", c.t.protective], ["Other", c.t.other]];
  setTimeout(() => {
    document.getElementById("tsw").addEventListener("click", (e) => { const b = e.target.closest("[data-ts]"); if (b) { TSEL = b.dataset.ts; store.set("vcl-tsel", TSEL); route(); } });
  });
  const row = (label, f, vals) => `<tr><th scope="row">${label}</th>${calc.map((x, i) => `<td class="n"${vals && best(vals, i) ? ' style="font-weight:700"' : ""}>${f(x)}</td>`).join("")}</tr>`;
  return `${tabs("termsheets")}
  <p class="sub">Three Series A offers for Mostly Human AI. The highest price isn’t always the best deal once you count the option pool and the preference.</p>
  <div id="tsw"><div class="seg" role="tablist" aria-label="Offer">${TS.map((t) => `<button type="button" role="tab" aria-selected="${t === c.t}" class="${t === c.t ? "on" : ""}" data-ts="${esc(t.id)}">${esc(short(t))}</button>`).join("")}</div>
  <div class="tool"><div><h2 style="margin-top:0">${esc(c.t.name.replace(/^[^:]*:\s*/, "").replace(/^./, (m) => m.toUpperCase()))}</h2>
    <table class="ts"><tbody>${terms.map(([l, v]) => `<tr><th scope="row">${esc(l)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">${k > 0 ? `<button type="button" class="ghost" data-ts="${esc(TS[k - 1].id)}">Back to ${esc(short(TS[k - 1]))}</button>` : ""}${k < TS.length - 1 ? `<button type="button" data-ts="${esc(TS[k + 1].id)}">Next: ${esc(short(TS[k + 1]))}</button>` : ""}</p></div>
  <div class="res"><p class="quiet" style="margin:0">With this offer, the founders own</p><div class="big">${pct(c.fo)}</div>
    <div class="kpis"><div><b>${money(c.r.price)}</b><span>Price per share</span></div><div><b>${money(c.r.effectivePre)}</b><span>Effective pre-money</span></div></div>
    <div class="piewrap"><div class="pie">${pieSvg(rows, col, "Ownership after " + c.t.name)}</div><ul class="plegend">${rows.map((r) => `<li><i style="background:${col[r.name]}"></i><span>${esc(r.name)}</span><b>${pct(r.pct)}</b></li>`).join("")}</ul></div>
    <h3>What the founders get in a sale</h3>${exits.map((e, i) => `<div class="hrow"><span>${money(e)} sale</span><div class="track"><div style="width:${(c.pays[i] / e) * 100}%;background:var(--pine)"></div></div><span class="v">${money(c.pays[i])}</span></div>`).join("")}</div></div>
  <h2 style="margin-top:40px">Side by side</h2>
  <div class="pies" style="grid-template-columns:repeat(3,minmax(0,1fr))">${calc.map((x) => `<button type="button" class="minipie ${x === c ? "on" : ""}" data-ts="${esc(x.t.id)}"><span class="pie">${pieSvg(ownG(x.r).rows, col, "Ownership after " + x.t.name)}</span><b>${esc(short(x.t))}</b><span class="quiet">Founders ${pct(x.fo)}</span></button>`).join("")}</div>
  <div class="legend">${names.map((n) => `<span><i style="background:${col[n]}"></i>${esc(n)}</span>`).join("")}</div>
  <div class="scroll"><table><thead><tr><th></th>${calc.map((x) => `<th class="n">${esc(short(x.t))}</th>`).join("")}</tr></thead><tbody>
  ${row("Pre-money", (x) => money(x.t.pre))}
  ${row("Effective pre-money", (x) => money(x.r.effectivePre), calc.map((x) => x.r.effectivePre))}
  ${row("Founders own after", (x) => pct(x.fo), calc.map((x) => x.fo))}
  ${exits.map((e, i) => row(`Founders get in a ${money(e)} sale`, (x) => money(x.pays[i]), calc.map((x) => x.pays[i]))).join("")}
  </tbody></table></div>
  <p class="quiet">Bold marks the best number for the founders. Each offer starts from the cap table after the Seed round on the Dilution tab. Compare with the <a href="https://nvca.org/model-legal-documents/" target="_blank" rel="noopener">NVCA model term sheet</a>.</p></div>`;
}

/* ---------- Tax ---------- */
const TX_DEFAULT = { issuedAfterJuly2025: true, years: 5, gain: 25e6, basis: 0.1e6, ltcg: 0.2, niit: 0.038, shares: 1e6, paid: 0.0001, fmvGrant: 0.0001, fmvVest: 2, vy: 4, exitPrice: 10, ordRate: 0.37, capRate: 0.238,
  oN: 50000, oFmvGrant: 1, oStrike: 1, oFmvEx: 5, oSale: 20, oHeld: true, oOrd: 0.37, oCap: 0.238, oAmt: 0.28, oVest: 4, xIso: true };
let TX = Object.assign({}, TX_DEFAULT, store.get("vcl-tax-v1", {}));
let TXTAB = store.get("vcl-txtab", "qsbs");
const TXTABS = [["qsbs", "QSBS"], ["83b", "83(b) election"], ["options", "Stock options and 409A"], ["exercise", "Exercise cost and tax"]];
const AMT_HELP = `<details class="amt"><summary>What is the AMT?</summary>
  <p>The alternative minimum tax is a second way of computing federal income tax. You work out your tax the regular way, then again under the AMT rules, which add back some breaks and tax the result at 26% or 28% above an exemption. You pay whichever is higher.</p>
  <p>For startup employees the break that matters is the ISO. When you exercise an ISO and keep the shares past December 31, the spread (the value at exercise minus the strike price) is not income for regular tax, but it is income for the AMT. A large exercise can produce a real tax bill on a gain that exists only on paper, with no shares sold to pay it. NSOs never trigger the AMT, because their spread is already taxed as ordinary income at exercise.</p>
  <p>Three things soften it. The exemption (about $90,000 for a single filer and $140,000 for a married couple in 2026, phased out at higher incomes) shelters smaller exercises. AMT paid because of ISOs becomes a credit against regular tax in later years. And selling the shares in the same calendar year as the exercise removes the AMT adjustment, though the sale is then disqualifying and the spread is taxed as ordinary income.</p>
  <p>The usual planning: exercise early, when the spread is small; exercise in slices each year to stay under the AMT line; or exercise in January, to have the most time to see where the stock goes before the tax is due. The tool above treats the AMT as a flat rate on the whole spread, so it overstates the bill for small exercises.</p></details>`;
function tax() {
  if (!TXTABS.some(([k]) => k === TXTAB)) TXTAB = "qsbs";
  setTimeout(() => {
    const c = document.getElementById("txc");
    bind(c, TX, () => { store.set("vcl-tax-v1", TX); drawTax(); });
    c.addEventListener("change", (e) => {
      if (e.target.id === "i-qsbs-date") TX.issuedAfterJuly2025 = e.target.value === "1";
      if (e.target.id === "i-oHeld") TX.oHeld = e.target.value === "1";
      if (e.target.id === "i-xIso") TX.xIso = e.target.value === "1";
      store.set("vcl-tax-v1", TX); drawTax();
    });
    document.getElementById("txw").addEventListener("click", (e) => { const b = e.target.closest("[data-tx]"); if (b) { TXTAB = b.dataset.tx; store.set("vcl-txtab", TXTAB); route(); } });
    drawTax();
  });
  const i = TXTABS.findIndex(([k]) => k === TXTAB);
  const nav = `<p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">${i > 0 ? `<button type="button" class="ghost" data-tx="${TXTABS[i - 1][0]}">Back to ${TXTABS[i - 1][1]}</button>` : ""}${i < TXTABS.length - 1 ? `<button type="button" data-tx="${TXTABS[i + 1][0]}">Next: ${TXTABS[i + 1][1]}</button>` : ""}</p>`;
  let body = "";
  if (TXTAB === "qsbs") body = `<div class="tool"><div class="ctl"><p class="quiet" style="margin:0 0 8px">Section 1202 lets a holder of qualified small business stock exclude some or all of the gain on a sale.</p><fieldset><legend>The stock</legend>
    <label class="f w">Issued<select id="i-qsbs-date"><option value="1" ${TX.issuedAfterJuly2025 ? "selected" : ""}>After July 4, 2025</option><option value="0" ${TX.issuedAfterJuly2025 ? "" : "selected"}>On or before July 4, 2025</option></select></label>
    ${inp("years", TX.years, "n", "Years held")}${inp("basis", TX.basis, "M", "Basis")}${inp("gain", TX.gain, "M", "Gain on sale", "w")}${inp("ltcg", TX.ltcg, "%", "Capital gains rate")}${inp("niit", TX.niit, "%", "NIIT")}</fieldset>${nav}</div><div class="res" id="qres"></div></div>`;
  if (TXTAB === "83b") body = `<div class="tool"><div class="ctl"><p class="quiet" style="margin:0 0 8px">Founder stock that vests over time is taxed as it vests, unless the founder files an 83(b) election within 30 days of the grant.</p><fieldset><legend>Founder stock</legend>
    ${inp("shares", TX.shares, "n", "Shares")}${inp("vy", TX.vy, "n", "Years to vest")}${inp("paid", TX.paid, "n", "Paid per share ($)")}${inp("fmvGrant", TX.fmvGrant, "n", "Worth at grant ($)")}${inp("fmvVest", TX.fmvVest, "n", "Worth when fully vested ($)")}${inp("exitPrice", TX.exitPrice, "n", "Sale price ($)")}${inp("ordRate", TX.ordRate, "%", "Income tax rate")}${inp("capRate", TX.capRate, "%", "Capital gains rate")}</fieldset>${nav}</div><div class="res" id="bres"></div></div>`;
  if (TXTAB === "options") body = `<div class="tool"><div class="ctl"><p class="quiet" style="margin:0 0 8px">An employee’s options can be incentive stock options (ISOs, the “qualified” kind) or non-qualified options (NSOs). The strike price must be at least the stock’s 409A value on the grant date.</p>
    <fieldset><legend>The grant</legend>${inp("oN", TX.oN, "n", "Options")}${inp("oVest", TX.oVest, "n", "Years to vest")}${inp("oFmvGrant", TX.oFmvGrant, "n", "409A value at grant ($)")}${inp("oStrike", TX.oStrike, "n", "Strike price ($)")}</fieldset>
    <fieldset><legend>Exercise and sale</legend>${inp("oFmvEx", TX.oFmvEx, "n", "Value at exercise ($)")}${inp("oSale", TX.oSale, "n", "Sale price ($)")}
    <label class="f w">Sold more than a year after exercise and two years after grant?<select id="i-oHeld"><option value="1" ${TX.oHeld ? "selected" : ""}>Yes</option><option value="0" ${TX.oHeld ? "" : "selected"}>No, sold sooner</option></select></label></fieldset>
    <fieldset><legend>Rates</legend>${inp("oOrd", TX.oOrd, "%", "Income tax rate")}${inp("oCap", TX.oCap, "%", "Capital gains rate")}${inp("oAmt", TX.oAmt, "%", "AMT rate", "w")}</fieldset>${nav}</div><div class="res" id="ores"></div></div>`;
  if (TXTAB === "exercise") body = `<div class="tool"><div class="ctl"><p class="quiet" style="margin:0 0 8px">Exercising takes cash twice: the strike price, and any tax due when you exercise. When you exercise changes both, and the tax on the sale.</p>
    <fieldset><legend>The options</legend><label class="f w">Type<select id="i-xIso"><option value="1" ${TX.xIso ? "selected" : ""}>ISO</option><option value="0" ${TX.xIso ? "" : "selected"}>NSO</option></select></label>${inp("oN", TX.oN, "n", "Options")}${inp("oStrike", TX.oStrike, "n", "Strike price ($)")}${inp("oFmvGrant", TX.oFmvGrant, "n", "409A value at grant ($)")}${inp("oFmvEx", TX.oFmvEx, "n", "409A value today ($)")}${inp("oSale", TX.oSale, "n", "Price in a sale ($)", "w")}</fieldset>
    <fieldset><legend>Rates</legend>${inp("oOrd", TX.oOrd, "%", "Income tax rate")}${inp("oCap", TX.oCap, "%", "Capital gains rate")}${inp("oAmt", TX.oAmt, "%", "AMT rate", "w")}</fieldset>${nav}</div><div class="res" id="xres"></div></div>`;
  return `${tabs("tax")}
  <p class="sub">The federal tax questions founders and employees ask most: QSBS on a sale, the 83(b) election, and how stock options are taxed.</p>
  <div id="txw"><div class="seg" role="tablist" aria-label="Tax topic">${TXTABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === TXTAB}" class="${k === TXTAB ? "on" : ""}" data-tx="${k}">${l}</button>`).join("")}</div>
  <form id="txc" onsubmit="return false">${body}</form>${TXTAB === "options" || TXTAB === "exercise" ? AMT_HELP : ""}</div>
  <details><summary>What these leave out</summary><p>Federal tax only, and simplified. QSBS follows the 2025 amendments to § 1202: for stock issued after July 4, 2025, 50%, 75% or 100% of the gain is excluded after three, four or five years, up to the greater of $15 million (indexed after 2026) or ten times basis, and the company’s gross assets can be up to $75 million. Older stock keeps the five-year, $10 million rule. Gain that qualifies but isn’t excluded is taxed at up to 28%.</p><p>The 83(b) model assumes equal yearly vesting and a value that rises evenly to the fully vested figure. It ignores AMT and state tax.</p><p>The options model treats the AMT as a flat rate on the ISO spread, with no exemption and no later credit, and ignores payroll taxes on NSO income. A disqualifying ISO sale is taxed at the income rate. The 409A figure shows only the extra 20% tax on a discounted option’s spread, before interest and before the earlier timing of the income. Check the Code and regulations before relying on any of this.</p></details>`;
}
function drawTax() {
  const qr = document.getElementById("qres");
  if (qr) { const q = SIM.qsbs({ issuedAfterJuly2025: TX.issuedAfterJuly2025, years: +TX.years, gain: +TX.gain, basis: +TX.basis, ltcg: +TX.ltcg, niit: +TX.niit });
    qr.innerHTML = `<p class="quiet" style="margin:0">QSBS saves</p><div class="big">${money(q.saved)}</div><div class="kpis"><div><b>${pct(q.pct, 0)}</b><span>of the gain excluded</span></div><div><b>${money(q.excluded)}</b><span>tax-free gain</span></div><div><b>${money(q.limit)}</b><span>cap for this holder</span></div><div><b>${money(q.tax)}</b><span>tax owed, instead of ${money(q.noQsbsTax)}</span></div></div>`; }
  const br = document.getElementById("bres");
  if (br) { const b = SIM.eightyThreeB({ shares: +TX.shares, paid: +TX.paid, fmvGrant: +TX.fmvGrant, fmvVest: +TX.fmvVest, years: Math.max(1, +TX.vy), exitPrice: +TX.exitPrice, ordRate: +TX.ordRate, capRate: +TX.capRate });
    const t = (o) => `<td class="n">${money(o.ordinary)}</td><td class="n">${money(o.ordTax + o.capTax)}</td>`;
    br.innerHTML = `<p class="quiet" style="margin:0">Filing the 83(b) saves</p><div class="big">${money(b.noB.total - b.withB.total)}</div><div class="scroll"><table><thead><tr><th></th><th class="n">Taxed as income</th><th class="n">Total tax</th></tr></thead><tbody><tr><th scope="row">With 83(b)</th>${t(b.withB)}</tr><tr><th scope="row">Without</th>${t(b.noB)}</tr></tbody></table></div><p class="quiet">Without the election, each slice of stock is taxed as income when it vests, usually before there is any cash to pay the bill.</p>`; }
  const xr = document.getElementById("xres");
  if (xr) {
    const x = SIM.exercise({ n: +TX.oN, strike: +TX.oStrike, fmvGrant: +TX.oFmvGrant, fmvNow: +TX.oFmvEx, sale: +TX.oSale, iso: !!TX.xIso, ord: +TX.oOrd, cap: +TX.oCap, amt: +TX.oAmt });
    const rs = [x.early, x.now, x.atSale], z = (v) => (v ? money(v) : "$0");
    xr.innerHTML = `<p class="quiet" style="margin:0">To exercise today you need</p><div class="big">${money(x.now.outOfPocket)}</div>
    <p class="quiet">${money(x.now.cost)} to pay the strike price, plus ${z(x.now.taxNow)} ${TX.xIso ? "in possible AMT" : "in income tax"} on the ${money(Math.max(0, +TX.oFmvEx - +TX.oStrike) * +TX.oN)} spread.</p>
    <div class="scroll"><table><thead><tr><th>When you exercise</th><th class="n">Cash now</th><th class="n">Tax now</th><th class="n">Total tax by the sale</th><th class="n">Kept after tax</th></tr></thead><tbody>
    ${rs.map((r) => `<tr><th scope="row">${esc(r.label)}</th><td class="n">${z(r.outOfPocket)}</td><td class="n">${z(r.taxNow)}${r.amtOnly ? '<br><span class="quiet">AMT</span>' : ""}</td><td class="n">${money(r.totalTax)}</td><td class="n">${money(r.kept)}</td></tr>`).join("")}</tbody></table></div>
    <p class="quiet">Exercising early costs the least in tax but puts cash at risk if the company fails. Waiting for a sale costs nothing up front, but the whole gain is taxed as income. Exercising also starts the clock for long-term capital gains and QSBS.${TX.xIso ? " AMT is counted here as a cost, though much of it can come back later as a credit." : ""}</p>`;
  }
  const or = document.getElementById("ores");
  if (or) {
    const o = SIM.options({ n: +TX.oN, strike: +TX.oStrike, fmvGrant: +TX.oFmvGrant, fmvEx: +TX.oFmvEx, sale: +TX.oSale, held: !!TX.oHeld, ord: +TX.oOrd, cap: +TX.oCap, amt: +TX.oAmt, vestYears: +TX.oVest });
    const diff = o.nso.total - o.iso.total;
    const row = (l, a, b) => `<tr><th scope="row">${l}</th><td class="n">${a}</td><td class="n">${b}</td></tr>`;
    const z = (v) => (v ? money(v) : "$0");
    let h = `<p class="quiet" style="margin:0">${diff >= 0 ? "An ISO saves" : "An NSO saves"}</p><div class="big">${money(Math.abs(diff))}</div>
    <p class="quiet">${TX.oHeld ? "Held long enough, all of the ISO’s gain is capital gain." : "Selling within a year is a disqualifying disposition: the ISO is taxed much like an NSO."}</p>
    <div class="scroll"><table><thead><tr><th></th><th class="n">NSO</th><th class="n">ISO</th></tr></thead><tbody>
    ${row("Cash to exercise", money(o.cashToExercise), money(o.cashToExercise))}
    ${row("Taxed as income", z(o.nso.ordinary), z(o.iso.ordinary))}
    ${row("Tax when exercised", z(o.nso.exTax), z(o.iso.exTax))}
    ${row("Tax when sold", money(o.nso.saleTax), money(o.iso.saleTax))}
    ${row("<b>Total tax</b>", `<b>${money(o.nso.total)}</b>`, `<b>${money(o.iso.total)}</b>`)}
    ${row("Kept after tax", money(o.net.nso), money(o.net.iso))}</tbody></table></div>`;
    if (o.iso.amt > 0) h += `<div class="ask"><p><b>AMT risk on the ISO: about ${money(o.iso.amt)}</b> in the year of exercise. The ${money(o.iso.amtPref)} spread counts for the alternative minimum tax even though nothing was sold. Much of it can come back later as a credit.</p></div>`;
    if (o.discount > 0) h += `<div class="ask" style="border-left-color:var(--rock)"><p><b>Strike below the 409A value.</b> This option is discounted by ${money(o.discount)} a share, so it can’t be an ISO and fails § 409A: the spread is taxed as it vests, plus an extra 20% tax (about ${money(o.penalty)} here) and interest. This is why companies get a 409A valuation before granting options.</p></div>`;
    if (o.isoCapShares > 0) h += `<div class="ask"><p><b>The $100,000 ISO limit.</b> Only $100,000 of grant-date value can first become exercisable in any year. About ${num(o.isoCapShares)} of these options would be treated as NSOs.</p></div>`;
    or.innerHTML = h;
  }
}

/* ---------- Fund economics ---------- */
const FD_DEFAULT = { size: 100e6, feeRate: 0.02, feeYears: 10, carry: 0.2, grossMoic: 3 };
let FD = store.get("vcl-fund-v1", Object.assign({}, FD_DEFAULT));
function fundView() {
  setTimeout(() => { const c = document.getElementById("ctl"); bind(c, FD, () => { store.set("vcl-fund-v1", FD); drawFund(); }); drawFund(); });
  return `${tabs("fund")}
  <p class="sub">How fees and carry turn a fund’s gross returns into what its investors actually get back.</p>
  <div class="tool"><form class="ctl" id="ctl" onsubmit="return false"><fieldset><legend>The fund</legend>${inp("size", FD.size, "M", "Fund size", "w")}${inp("feeRate", FD.feeRate, "%", "Yearly fee")}${inp("feeYears", FD.feeYears, "n", "Years of fees")}${inp("carry", FD.carry, "%", "Carry")}${inp("grossMoic", FD.grossMoic, "n", "Gross multiple")}</fieldset></form><div class="res" id="res"></div></div>
  <p class="quiet">Kept simple: flat fees on commitments, no recycling, no hurdle, and carry only after investors get all their money back.</p>`;
}
function drawFund() {
  const f = SIM.fund({ size: +FD.size, feeRate: +FD.feeRate, feeYears: +FD.feeYears, carry: +FD.carry, grossMoic: +FD.grossMoic });
  const mx = Math.max(f.gross, +FD.size);
  const bar = (l, v, c) => `<div class="hrow"><span>${l}</span><div class="track"><div style="width:${(v / mx) * 100}%;background:${c}"></div></div><span class="v">${money(v)}</span></div>`;
  const gm = +FD.grossMoic;
  document.getElementById("res").innerHTML = `<div style="display:flex;gap:32px;flex-wrap:wrap"><div style="flex:1;min-width:180px"><p class="quiet" style="margin:0">Gross multiple</p><div class="big">${gm.toFixed(2)}×</div><p class="quiet">what the companies return on the money invested in them</p></div><div style="flex:1;min-width:180px"><p class="quiet" style="margin:0">Net multiple</p><div class="big">${f.tvpi.toFixed(2)}×</div><p class="quiet">what investors get back on what they committed, after fees and carry</p></div></div>
  <p>Fees and carry take the fund from ${gm.toFixed(2)}× gross to ${f.tvpi.toFixed(2)}× net. Investors only see the net.</p>
  <div style="margin:18px 0">${bar("Committed", +FD.size, "#467DFF")}${bar("Paid in fees", f.fees, "#A9B0B2")}${bar("Returned to investors", f.net, "#303A3E")}${bar("Carry to the GP", f.carry, "#EA342A")}</div>
  <p>Only ${money(f.investable)} of the ${money(+FD.size)} goes into companies. To give investors their money back, those companies have to return ${(FD.size / f.investable).toFixed(2)}× what was put in.</p>`;
}


/* ---------- Guests ---------- */
// A guest's photo if we have one (photo: a file in photos/ or a URL the guest sent), otherwise their initials.
function guestPic(g, i) {
  const ini = g.name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const circle = `<span class="gpic" style="background:${["#19285C", "#303A3E", "#EA342A", "#354214", "#450A10", "#5b6468", "#7d8a3a", "#5b6468"][i % 8]}" aria-hidden="true">${esc(ini)}</span>`;
  // If the photo can't load (moved, or blocked here), fall back to the initials.
  if (g.photo) return `<span class="gpicw"><img class="gpic" src="${esc(g.photo)}" alt="" loading="lazy" onerror="this.parentNode.innerHTML=this.parentNode.dataset.fb" ></span>`.replace('class="gpicw"', `class="gpicw" data-fb="${esc(circle)}"`);
  return circle;
}
const gdTabs = (on) => `<div class="seg" role="tablist" aria-label="Guests and dinners">${[["guests", "Guests"], ["dinners", "Dinners"]].map(([k, l]) => `<a role="tab" aria-selected="${k === on}" class="${k === on ? "on" : ""}" href="#${k}">${l}</a>`).join("")}</div>`;
function guestsView() {
  const cls = (g) => { const m = /Class (\d+)/.exec(g.when || ""); return m ? +m[1] : 99; };
  const order = window.GUESTS.map((g, gi) => [g, gi]).sort((x, y) => cls(x[0]) - cls(y[0]) || x[1] - y[1]);
  const ini = (g) => g.name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const day = (g) => { const m = /(Mon|Tues|Wednes|Thurs|Fri)day, ([A-Z][a-z]{2} \d+)/.exec(g.when || ""); return m ? m[0] : ""; };
  const card = ([g, gi], k) => {
    const n = cls(g), fb = `<span class="gcini">${esc(ini(g))}</span>`;
    const pic = g.photo ? `<img src="${esc(g.photo)}" alt="" loading="lazy" onerror="this.outerHTML='${fb.replace(/"/g, "&quot;")}'">` : fb;
    return `<article class="gcard c${(k % 4) + 1}">
    <div class="gctop"><div class="gcpic">${pic}</div><div class="gctags"><span class="gctag">${n < 99 ? "Class " + n : "Invited"}</span>${g.maybe ? `<span class="gctag">maybe</span>` : ""}</div></div>
    <div class="gcmain">
      <h2 class="gcname">${ed("G." + gi + ".name", g.name)}</h2>
      ${g.org ? `<b class="gcorg">${ed("G." + gi + ".org", g.org)}</b>` : ""}
      <p class="gcbio">${ed("G." + gi + ".bio", g.bio)}</p>${g.with ? `<p class="gcbio">Same session as ${esc(g.with)}.</p>` : ""}${g.li ? `<a class="gcli" href="${esc(g.li)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ""}
    </div>
    <div class="gcdate">${day(g) ? `<b>${esc(day(g))}</b><span>Class 6 pm · dinner 7:30</span>` : `<b>Date to come</b>`}</div>
  </article>`;
  };
  return `<div class="narrow gwide">${gdTabs("guests")}<h1>Guests</h1>
  <p class="sub">The people joining us for The Lived Experience of Venture Capital.</p>
  <div class="gdcall"><p><b>Every guest stays for dinner.</b> Small dinners of about six students, right after class.</p><a class="btn" href="#dinners">Pick your dinners →</a></div>
  <div class="gcards">${order.map(card).join("")}</div>${window.teacherOn && window.teacherOn() && (window.GUEST_IDEAS || []).length ? `<h2 style="margin-top:44px">People to maybe invite <span class="quiet" style="font-size:16px;font-weight:400">(teacher view only)</span></h2><ul class="list">${window.GUEST_IDEAS.map((p) => `<li><b>${esc(p.name)}</b>${p.org ? ` · ${esc(p.org)}` : ""}<span class="meta">${esc(p.note || "")}</span></li>`).join("")}</ul>` : ""}</div>`;
}

/* ---------- Dinners: tap to rank ----------
   Sign-ups go to a small Google Apps Script web app attached to the
   "VC Law Dinners" sheet (dinners/dinner-signup.gs). The sheet holds the
   dinners, the picks and the matching. Until the web app's URL is set in
   COURSE.dinnerApi, the page shows a preview. */
const DMAX = 5;
const DS = { list: null, status: "preview", counts: {}, err: "", sent: null, busy: false,
  picks: store.get("vcl-dn-picks", []), name: store.get("vcl-dn-name", ""), email: store.get("vcl-dn-email", ""), done: store.get("vcl-dn-done", false) };
function stopDinners() {}
function dinnersView() {
  setTimeout(loadDinners);
  return `<div class="narrow gwide">${gdTabs("dinners")}<h1>Dinners</h1>
  <p class="sub">Small dinners of about six students with one of our guests, at ${esc(C.dinnerTime)} after class. Tap the dinners you’d most like to join, in order. That’s it.</p>
  <div id="dn"><p class="quiet">Loading…</p></div></div>`;
}
async function loadDinners() {
  const api = C.dinnerApi;
  if (api) {
    try {
      const r = await fetch(api, { cache: "no-store" }); const j = await r.json();
      DS.list = (j.dinners || []).map((d) => ({ guest: d.guest, date: d.date || "", seats: d.seats || 6 }));
      DS.status = j.status || "open"; DS.counts = j.firstChoiceCounts || {}; DS.err = "";
    } catch (e) { DS.err = "offline"; }
  }
  if (!DS.list) {
    DS.list = Object.keys(window.DINNER_INFO || {}).filter((k) => !(window.GUESTS.find((g) => g.name === k) || {}).maybe).map((k) => ({ guest: k, date: "", seats: 6 }));
    if (!api || DS.err) DS.status = "preview";
  }
  DS.picks = DS.picks.filter((p) => DS.list.some((d) => d.guest === p));
  drawDinners();
}
function dnSave() { store.set("vcl-dn-picks", DS.picks); store.set("vcl-dn-name", DS.name); store.set("vcl-dn-email", DS.email); store.set("vcl-dn-done", DS.done); }
function drawDinners() {
  const el = document.getElementById("dn"); if (!el) return;
  const open = DS.status === "open", preview = DS.status === "preview";
  if (DS.status === "closed") {
    el.innerHTML = `<div class="dnnote"><b>Sign-ups are closed.</b> Everyone gets an email with their dinner. If you didn’t sign up in time, email the instructor.</div>`;
    return;
  }
  const one = (name) => { const gi = window.GUESTS.findIndex((g) => g.name === name); return gi >= 0 ? guestPic(window.GUESTS[gi], gi) : guestPic({ name }, 0); };
  const gp = (name) => `<span class="dnpics">${String(name).split(/\s+(?:and|&)\s+/).map(one).join("")}</span>`;
  const info = (name) => { const i = (window.DINNER_INFO || {})[name]; if (i) return i; const g = window.GUESTS.find((x) => x.name === name); return g ? { org: g.org, blurb: (String(g.bio || "").match(/^.*?\.(\s|$)/) || [""])[0].trim() } : {}; };
  const org = (name) => info(name).org || (window.GUESTS.find((g) => g.name === name) || {}).org || "";
  let h = "";
  if (preview) h += `<div class="dnnote">${DS.err ? `Sign-ups happen on the <a href="${esc(C.publicUrl || "#")}">public course site</a>. This is a preview.` : "Sign-ups open soon. You can try it out now; nothing is sent until they open."}</div>`;
  if (DS.done && open) h += `<div class="dnnote ok"><b>You’re in the draw.</b> We emailed you a copy of your picks. You can change them below until sign-ups close.</div>`;
  DS.list.forEach((d) => { if (!d.date) { const g = window.GUESTS.find((x) => x.when && (x.name === d.guest || String(d.guest).split(/\s+(?:and|&)\s+/).includes(x.name))); if (g) { const parts = String(g.when).split(" · "); const dn = parts.find((x) => /^(dinner|drinks) \w+day/.test(x)); d.date = dn ? dn.replace(/^(dinner|drinks) /, "").replace(/, \d.*$/, "") : parts[1] || ""; } } });
  const when = (d) => d.date ? new Date(d.date.replace(/^\w+,\s*/, "") + ", 2027").getTime() || 9e15 : 9e15;
  const ini = (n) => String(n).split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const pic1 = (name) => { const g = window.GUESTS.find((x) => x.name === name) || {}; const fb = `<span class="gcini">${esc(ini(name))}</span>`;
    return `<span class="gcpic">${g.photo ? `<img src="${esc(g.photo)}" alt="" loading="lazy" onerror="this.outerHTML='${fb.replace(/"/g, "&quot;")}'">` : fb}</span>`; };
  const pics = (name) => `<span class="dnpics2">${String(name).split(/\s+(?:and|&)\s+/).map(pic1).join("")}</span>`;
  h += `<div class="dncards gcards">${DS.list.slice().sort((a, b) => when(a) - when(b)).map((d, ci) => {
    const k = DS.picks.indexOf(d.guest), hot = DS.counts[d.guest] || 0;
    return `<button type="button" class="dncard gcard c${(ci % 4) + 1} ${k >= 0 ? "on" : ""} ${DS.last === d.guest ? (k >= 0 ? "pop" : "unpop") : ""}" data-g="${esc(d.guest)}" aria-pressed="${k >= 0}">
      <span class="gctop">${pics(d.guest)}${k >= 0 ? `<span class="dnrank">${k + 1}</span>` : `<span class="gctag">Tap to pick</span>`}</span>
      <span class="gcmain"><span class="dnlab">Dinner with</span><span class="gcname">${esc(d.guest)}</span>${org(d.guest) ? `<b class="gcorg">${esc(org(d.guest))}</b>` : ""}${info(d.guest).blurb ? `<span class="gcbio">${esc(info(d.guest).blurb)}</span>` : ""}<span class="gcbio dnseats">${esc(d.seats + " seats")}${hot ? ` · ${hot} picked this first` : ""}</span></span>
      <span class="gcdate">${d.date ? `<b>${esc(d.date)}</b><span>${esc((C.dinnerTimes || {})[d.guest] || C.dinnerTime)}</span>` : `<b>Date to come</b>`}</span></button>`; }).join("")}</div>`;
  const n = DS.picks.length;
  h += `<div class="dnbar ${n ? "show" : ""}"><div class="dnpicks">${n ? `<b>Your picks:</b> ${DS.picks.map((p, i) => `${i + 1}. ${esc(p)}`).join(" · ")}` : ""}${n >= DMAX ? ` <span class="quiet">(that’s the most)</span>` : ""}</div>
    <form id="dnform" class="dnform" onsubmit="return false">
      <label class="f">Your name<input id="dnname" autocomplete="name" value="${esc(DS.name)}"></label>
      <label class="f">School email<input id="dnemail" type="email" autocomplete="email" value="${esc(DS.email)}"></label>
      <button type="submit" id="dngo" class="mvplay" ${DS.busy ? "disabled" : ""}>${DS.busy ? "Sending…" : DS.done ? "Update my picks" : "Done"}</button></form>
    <p class="quiet" id="dnmsg">${esc(DS.sent || "")}</p></div>
  <details class="dnhow"><summary>How seats are assigned</summary><p>After sign-ups close, everyone’s first choices are filled first. If a dinner has more first choices than seats, a random draw decides. Then second choices are filled for anyone still without a seat, and so on. Ranking more dinners makes it more likely you get a seat. You’ll get one dinner, and an email telling you which.</p></details>`;
  el.innerHTML = h;
  el.querySelectorAll(".dncard").forEach((b) => b.addEventListener("click", () => {
    const g = b.dataset.g, k = DS.picks.indexOf(g);
    if (k >= 0) DS.picks.splice(k, 1); else if (DS.picks.length < DMAX) DS.picks.push(g);
    DS.last = g; DS.sent = null; dnSave(); drawDinners(); DS.last = null;
  }));
  const nm = document.getElementById("dnname"), em = document.getElementById("dnemail");
  nm.addEventListener("input", () => { DS.name = nm.value; dnSave(); });
  em.addEventListener("input", () => { DS.email = em.value; dnSave(); });
  document.getElementById("dnform").addEventListener("submit", submitDinners);
}
async function submitDinners() {
  const msg = (t) => { DS.sent = t; const m = document.getElementById("dnmsg"); if (m) m.textContent = t; };
  if (!DS.picks.length) return msg("Tap at least one dinner first.");
  if (!DS.name.trim()) return msg("Add your name.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(DS.email.trim())) return msg("Add your school email, so we can tell you which dinner you got.");
  if (DS.status !== "open") return msg("Sign-ups aren’t open yet, so nothing was sent. Your picks are saved on this device.");
  DS.busy = true; drawDinners();
  try {
    const r = await fetch(C.dinnerApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ name: DS.name.trim(), email: DS.email.trim(), ranks: DS.picks }) });
    const j = await r.json();
    DS.busy = false;
    if (j.ok) { DS.done = true; DS.sent = ""; dnSave(); drawDinners(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    drawDinners(); msg(j.error === "closed" ? "Sign-ups just closed, so this didn’t go through." : "That didn’t go through. Check your name and email and try again.");
  } catch (e) { DS.busy = false; drawDinners(); msg("Couldn’t reach the sign-up sheet. Try again in a minute."); }
}

/* ---------- Share these numbers ---------- */
function shareUrl() {
  const o = { c: ST, t: TX, f: FD, d: DSTAGE, x: TXTAB, s: TSEL, r: RC };
  const base = (C.publicUrl || (location.origin + location.pathname)).replace(/[?#].*$/, "");
  const h = (location.hash || "#captable").slice(1);
  return base + "?s=" + b64e(o) + "#" + (/^[a-z-]+$/.test(h) ? h : "captable");
}
document.addEventListener("click", async (e) => {
  if (!e.target || e.target.id !== "share") return;
  const url = shareUrl(), msg = document.getElementById("sharemsg"), box = document.getElementById("sharebox");
  box.hidden = false; box.textContent = url; msg.textContent = "Anyone who opens this link sees these numbers.";
  try { await Promise.race([navigator.clipboard.writeText(url), new Promise((_, no) => setTimeout(no, 1500))]); msg.textContent = "Copied. Anyone who opens this link sees these numbers."; } catch (err) {}
});

/* ---------- Owner edit mode ---------- */
const encKey = (k) => k.replace(/\./g, "~"), decKey = (k) => k.replace(/~/g, ".");
function applyEditMode() {
  document.querySelectorAll("[data-ed]").forEach((el) => { if (EDIT.on) { el.setAttribute("contenteditable", "true"); el.setAttribute("spellcheck", "true"); } else el.removeAttribute("contenteditable"); });
  document.body.classList.toggle("editing", EDIT.on);
  const b = document.getElementById("edbtn"); if (b) b.textContent = EDIT.on ? "Done editing" : "Edit the site";
  const bar = document.getElementById("edbar"); if (bar) bar.hidden = !EDIT.on;
}
function edToast(t) { const el = document.getElementById("edmsg"); if (el) el.textContent = t; }
(async () => {
  const db = (await window.claude?.use?.("db")) || null; if (!db) return;
  EDIT.db = db;
  db.doc("site/edits").onSnapshot((d) => {
    const v = (d.exists && d.data().v) || {};
    EDIT.data = {}; Object.keys(v).forEach((k) => { EDIT.data[decKey(k)] = String(v[k]); setPath(decKey(k), String(v[k])); });
    if (!document.activeElement || !document.activeElement.closest || !document.activeElement.closest("[data-ed]")) { const y = window.scrollY; route(); window.scrollTo(0, y); }
  }, () => {});
  const user = (await window.claude?.use?.("user")) || null;
  EDIT.owner = (await user?.isOwner?.()) ?? false;
  if (!EDIT.owner) return;
  const wrap = document.createElement("div"); wrap.className = "edwrap";
  wrap.innerHTML = `<div id="edbar" hidden><b>Editing.</b> Click any outlined text and type. It saves when you click away, and everyone sees it. <span id="edmsg" aria-live="polite"></span></div><button type="button" id="edbtn">Edit the site</button>`;
  document.body.appendChild(wrap);
  document.getElementById("edbtn").addEventListener("click", () => { EDIT.on = !EDIT.on; applyEditMode(); });
})();
document.addEventListener("click", (e) => { if (EDIT.on && e.target.closest && e.target.closest("[data-ed]") && e.target.closest("a")) e.preventDefault(); }, true);
document.addEventListener("keydown", (e) => { const el = e.target.closest && e.target.closest("[data-ed]"); if (EDIT.on && el && e.key === "Enter") { e.preventDefault(); el.blur(); } if (EDIT.on && el && e.key === "Escape") { el.textContent = getPath(el.dataset.ed) ?? ""; el.blur(); } });
document.addEventListener("focusout", async (e) => {
  const el = e.target.closest && e.target.closest("[data-ed]"); if (!EDIT.on || !el || !EDIT.db) return;
  const p = el.dataset.ed, v = el.innerText.replace(/\s+/g, " ").trim();
  if (!v) { el.textContent = getPath(p) ?? ""; edToast("Text can’t be empty, so it was put back."); return; }
  if (v === getPath(p)) return;
  setPath(p, v); EDIT.data[p] = v;
  const out = {}; Object.keys(EDIT.data).forEach((k) => (out[encKey(k)] = EDIT.data[k]));
  edToast("Saving…");
  try { await EDIT.db.doc("site/edits").set({ v: out, at: new Date().toISOString() }); edToast("Saved."); }
  catch (err) { edToast("That didn’t save. Try again."); }
});

/* ---------- Class scenarios: one click sets up a tool for that class ---------- */
function runScenario(sc) {
  const d = JSON.parse(JSON.stringify(DEFAULT));
  if (sc.c) Object.keys(sc.c).forEach((k) => { d[k] = (d[k] && typeof d[k] === "object" && !Array.isArray(d[k])) ? Object.assign(d[k], sc.c[k]) : sc.c[k]; });
  ST = d; save();
  if (sc.tool === "fund") { FD = Object.assign({}, FD_DEFAULT, sc.f || {}); store.set("vcl-fund-v1", FD); }
  if (sc.tool === "tax") { TX = Object.assign({}, TX_DEFAULT, sc.t || {}); store.set("vcl-tax-v1", TX); }
  if (sc.d) { DSTAGE = sc.d; store.set("vcl-dstage", sc.d); }
  if (sc.x) { TXTAB = sc.x; store.set("vcl-txtab", sc.x); }
  if (sc.s) { TSEL = sc.s; store.set("vcl-tsel", sc.s); }
  if (sc.pf) { Object.assign(PF, PF_DEFAULT); store.set("vcl-pref1", PF); PFTAB = sc.pf; store.set("vcl-pftab", sc.pf); }
  if (sc.rc) { Object.assign(RC, RC_DEFAULT, sc.rc); store.set("vcl-recap1", RC); }
  if (sc.asof) ASOF = sc.asof;
  SHARED = false;
  if (location.hash === "#" + sc.tool) route(); else location.hash = sc.tool;
  window.scrollTo(0, 0);
}
main.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-sc]"); if (!b || EDIT.on) return;
  const [n, i] = b.dataset.sc.split(":").map(Number), w = WEEKS.find((x) => x.n === n);
  if (w && w.scenarios && w.scenarios[i]) runScenario(w.scenarios[i]);
});

/* ---------- Practice inbox (in-class, nothing is sent) ---------- */
let INBOX_TIMER = null;
function inboxView(n) {
  const box = (window.INBOX || {})[n], w = WEEKS.find((x) => x.n === n);
  if (!box || !w) return schedule();
  const key = "vcl-inbox-" + n;
  const S = store.get(key, { start: 0, open: "", sent: {}, all: false });
  if (!S.start && !S.all) { S.start = Date.now(); S.open = (box.mail.find((x) => x.at === 0) || box.mail[0]).id; store.set(key, S); }
  const save2 = () => store.set(key, S);
  const elapsed = () => (S.start ? (Date.now() - S.start) / 60000 : -1);
  const arrived = () => box.mail.filter((m) => S.all || (S.start && elapsed() >= m.at));
  const nextAt = () => { const up = box.mail.filter((m) => !S.all && S.start && elapsed() < m.at); return up.length ? Math.min(...up.map((m) => m.at)) : null; };
  const para = (t) => esc(t).split(/\n\n+/).map((x) => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("");
  // Narrow screens show either the list or one email. Wide screens show both.
  let listing = false, lastList = "";
  const toMail = () => { const x = document.querySelector("#ibx .mail"); if (x && matchMedia("(max-width:900px)").matches) x.scrollIntoView({ block: "start" }); };
  function draw(paneToo = true) {
    const el = document.getElementById("ibx"); if (!el) { clearInterval(INBOX_TIMER); return; }
    const got = arrived(), na = nextAt();
    if (S.open && !got.some((m) => m.id === S.open)) S.open = "";
    const clk = (m) => { if (!S.start) return ""; const d = new Date(S.start + m.at * 60000); return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); };
    const prev = (m) => esc(m.body.replace(/^(Hi|Hey|Hello|Diane|Dear)[^\n]*\n+/i, "").replace(/\s+/g, " ").slice(0, 80)) + "…";
    S.read = S.read || {};
    const m = got.find((x) => x.id === S.open);
    if (m && !S.read[m.id]) { S.read[m.id] = 1; save2(); }
    const list = got.slice().reverse().map((m) => `<button type="button" class="ibm ${m.id === S.open ? "on" : ""} ${S.sent[m.id] ? "done" : ""} ${S.read[m.id] ? "" : "unread"}" data-open="${m.id}">${window.avatarSvg ? window.avatarSvg(m.from, 36) : ""}<span class="ibmt"><span class="ibmr"><b>${esc(m.from)}</b><small>${S.sent[m.id] ? "↩ " : ""}${clk(m)}</small></span><span class="ibms">${esc(m.subject)}</span><span class="ibmp">${prev(m)}</span></span></button>`).join("");
    const unread = got.filter((m) => !S.read[m.id]).length, nsent = Object.keys(S.sent).length;
    let status = "";
    if (!S.start && !S.all) status = `<p>Press Start when your instructor says go. Emails will arrive over the next ${Math.max(...box.mail.map((m) => m.at))} minutes or so.</p><p><button type="button" id="ibstart">Start</button></p>`;
    else if (na !== null) { const sec = Math.max(0, Math.round((na - elapsed()) * 60)); status = `<p class="quiet">Next email in ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}</p>`; }
    let pane = `<p class="quiet">${got.length ? "Pick an email from the list." : "No email yet."}</p>`;
    if (m) {
      const r = S.sent[m.id];
      pane = `<h2 class="ibsubj">${esc(m.subject)}</h2><div class="ibfrom">${window.avatarSvg ? window.avatarSvg(m.from, 44) : ""}<div class="ibhead"><b>${esc(m.from)}</b><span>${esc(m.role)} · To: You · ${clk(m)}</span></div>${!r ? `<button type="button" class="ghost ibreply" onclick="document.getElementById('ibtext').focus()">↩ Reply</button>` : ""}</div><div class="ibbody">${para(m.body)}</div>`;
      if (!r) pane += `<label class="f w">Your reply<textarea id="ibtext" rows="9" placeholder="Write your reply as you would send it.">${esc(S.draft && S.draft[m.id] || "")}</textarea></label><p><button type="button" id="ibsend">Send</button></p>`;
      else pane += `<div class="ibsent"><span class="quiet">You replied</span>${para(r.text)}</div>
        <div class="ibscore"><b>Score your reply: tick each point you covered</b><ul>${m.good.map((g, i) => `<li><label><input type="checkbox" data-sc="${i}" ${(S.score && S.score[m.id] || [])[i] ? "checked" : ""}> ${esc(g)}</label></li>`).join("")}</ul><p class="ibtally">${(S.score && S.score[m.id] || []).filter(Boolean).length} of ${m.good.length} points</p></div>
        <details><summary>One way a senior lawyer might answer</summary><div class="ibbody">${para(m.model)}</div></details>
        <p><button type="button" class="ghost" id="ibredo">Try this one again</button></p>`;
    }
    if (paneToo || !el.querySelector(".ibpane")) el.innerHTML = `<div class="ibstatus"></div><div class="mail"><div class="mtop"><span class="mapp">Hart &amp; Lowell Mail</span><span class="msearch">Search mail</span><span class="mme">${window.avatarSvg ? window.avatarSvg("You", 28) : "You"}</span></div><div class="inbox"><nav class="mfold"><span class="mnew">New message</span><span class="on">Inbox <i class="mun"></i></span><span>Sent <i class="msn"></i></span><span>Drafts</span><span>Archive</span></nav><div class="iblist"></div><div class="ibpane"><button type="button" class="ghost ibback" id="ibback"></button>${pane}</div></div></div>`;
    const mu = el.querySelector(".mun"), ms = el.querySelector(".msn"); if (mu) mu.textContent = unread || ""; if (ms) ms.textContent = nsent || "";
    el.querySelector(".ibstatus").innerHTML = status;
    el.querySelector(".mail").classList.toggle("listing", listing || !m);
    el.querySelector(".ibback").textContent = "← Inbox" + (unread ? ` (${unread} new)` : "");
    // The timer calls this every second. Replacing unchanged rows can swallow a tap.
    const lb = el.querySelector(".iblist");
    if (list !== lastList || !lb.innerHTML) { lb.innerHTML = list || '<p class="quiet">Inbox empty.</p>'; lastList = list; }
  }
  setTimeout(() => {
    const el = document.getElementById("ibx");
    el.addEventListener("input", (e) => { if (e.target.id === "ibtext") { S.draft = S.draft || {}; S.draft[S.open] = e.target.value; save2(); } });
    el.addEventListener("change", (e) => { const i = e.target.dataset && e.target.dataset.sc; if (i === undefined) return; S.score = S.score || {}; const a = S.score[S.open] = S.score[S.open] || []; a[+i] = e.target.checked; save2(); const t = el.querySelector(".ibtally"); if (t) t.textContent = `${a.filter(Boolean).length} of ${el.querySelectorAll("[data-sc]").length} points`; });
    el.addEventListener("click", (e) => {
      const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.open) { S.open = t.dataset.open; listing = false; save2(); draw(); toMail(); }
      if (t.id === "ibback") { listing = true; draw(false); toMail(); }
      if (t.id === "ibstart") { S.start = Date.now(); const first = box.mail.find((x) => x.at === 0); if (first) S.open = first.id; save2(); draw(); }
      if (t.id === "ibsend") { const v = (document.getElementById("ibtext").value || "").trim(); if (!v) return; S.sent[S.open] = { text: v, at: Date.now() }; save2(); draw(); }
      if (t.id === "ibredo") { delete S.sent[S.open]; if (S.score) delete S.score[S.open]; save2(); draw(); }
    });
    document.getElementById("iball").addEventListener("click", () => { S.all = true; listing = true; save2(); draw(); toMail(); });
    document.getElementById("ibnext").addEventListener("click", () => { if (!S.start) S.start = Date.now(); const na = nextAt(); if (na === null) return; S.start -= Math.ceil((na - elapsed()) * 60000) + 50; const nm = box.mail.find((x) => x.at === na); if (nm) S.open = nm.id; listing = false; save2(); draw(); toMail(); });
    document.getElementById("ibreset").addEventListener("click", () => { S.start = Date.now(); S.open = (box.mail.find((x) => x.at === 0) || box.mail[0]).id; S.sent = {}; S.draft = {}; S.score = {}; S.all = false; listing = false; save2(); draw(); });
    clearInterval(INBOX_TIMER);
    INBOX_TIMER = setInterval(() => { if (!document.getElementById("ibx")) { clearInterval(INBOX_TIMER); return; } if (S.start && !S.all && nextAt() !== null || S.start && !S.all) draw(false); }, 1000);
    draw();
  });
  return `<div class="wide"><p class="quiet"><a href="#week-${n}">Class ${n}: ${esc(w.title)}</a> · Practice inbox</p>
  <h1>Practice inbox</h1><p class="sub">${esc(box.intro)}</p>
  <div class="ibbar"><button type="button" id="ibnext">Next email now →</button><button type="button" class="ghost" id="iball">Show all emails</button><button type="button" class="ghost" id="ibreset">↺ Start over</button><a class="ibwho" href="#people">Who’s who</a></div>
  <p class="quiet">Practice only. Your replies stay on this device and aren’t sent to anyone.</p>
  <div id="ibx"></div>
  ${box.debrief ? `<details class="ibdeb"><summary>Debrief questions (for class discussion)</summary><ol>${box.debrief.map((q) => `<li>${esc(q)}</li>`).join("")}</ol><p class="quiet">Suggested timing: 5 minutes to set up, 20 in the inbox (in pairs), 10 to debrief with two volunteer replies on screen.</p></details>` : ""}</div>`;
}

/* ---------- Router ---------- */
const VIEWS = { home, tools: toolsHome, values: valuesView, "values-results": valuesResults, schedule, syllabus: syllabusView, people: peopleView, guests: guestsView, dinners: dinnersView, library, case: caseView, captable, movie, safex, story: caseView, glossary: glossaryView, dilution, waterfall: waterfallView, termsheets, pref: prefView, recap: recapView, tax, fund: fundView };
/* ---------- Motion: cap table movie and money flow ---------- */
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let MOVIE_T = null, FLOW_RAF = null;
  const stopAll = () => { clearTimeout(MOVIE_T); MOVIE_T = null; cancelAnimationFrame(FLOW_RAF); FLOW_RAF = null; };
  window.addEventListener("hashchange", stopAll);

  /* ---------- Cap table movie ---------- */
  const GROUP = (name, cls) => {
    if (ST.founders.some((f) => f.name === name)) return name;
    if (name === "Options granted") return "Employees’ options";
    if (name === "Option pool") return "Unallocated pool";
    if (/^Angel|SAFE/i.test(name) || ST.safes.some((s) => s.name === name)) return "Angels (SAFEs)";
    if (name === ST.Seed.investor) return "Seed lead";
    if (name === ST.A.investor) return "Series A lead";
    if (name.startsWith(ST.B.investor)) return "Series B lead";
    return name;
  };
  function frames() {
    const cap = computeCap(ST);
    const fr = cap.stages.map((st) => {
      const own = ownG(st.s), g = {};
      own.rows.forEach((r) => { const k = GROUP(r.name, r.cls); g[k] = (g[k] || 0) + r.pct; });
      return { name: st.name, st, g };
    });
    const founders = (f) => ST.founders.reduce((a, x) => a + (f.g[x.name] || 0), 0);
    const cap0 = fr[0], f = fr;
    const sP = (x) => x.st.pref ? "$" + x.st.pref.toFixed(x.st.pref < 1 ? 3 : 2) : "";
    const cap1 = Math.min(...ST.safes.filter((s) => s.cap > 0).map((s) => s.cap));
    const tell = [
      `Three founders split the company and set aside ${pct(cap0.g["Unallocated pool"] + (cap0.g["Employees’ options"] || 0), 0)} for future employees. Dana, the first engineer, gets the first option grant. The founders own ${pct(founders(cap0), 0)}.`,
      `Angels, then funds, write SAFEs (${money(ST.safes.reduce((a, s) => a + (+s.inv || 0), 0))} in all). A SAFE isn’t stock yet. This frame shows what the angels would own if their SAFEs converted at the ${isFinite(cap1) ? money(cap1) : ""} cap. The founders are at about ${pct(founders(f[1]), 0)}.`,
      `The Seed round prices the company at ${money(ST.Seed.pre)} before the money, at ${sP(f[2])} a share. The SAFEs convert now, and the pool is topped up before the new money comes in, so the founders pay for it. Founders: ${pct(founders(f[2]), 0)}.`,
      `Series A: ${money(ST.A.inv)} at ${money(ST.A.pre)} pre-money (${sP(f[3])} a share). Everyone is diluted, the pool is refreshed again, and new hires get grants. Founders: ${pct(founders(f[3]), 0)}.`,
      `Series B: ${money(ST.B.inv)} at ${money(ST.B.pre)} pre-money. ${ST.B.sec ? `Charlie also sells ${Math.round(ST.B.sec).toLocaleString()} shares to the Series B lead.` : ""} The founders now own ${pct(founders(f[4]), 0)}, a smaller slice of a much more valuable company.`
    ];
    fr.forEach((x, i) => (x.say = tell[i] || ""));
    return fr;
  }
  let MI = 0, MPLAY = false;
  function movie() {
    stopAll(); MI = 0; MPLAY = false;
    setTimeout(() => {
      const root = document.getElementById("mv"); if (!root) return;
      root.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.go !== undefined) { MPLAY = false; show(+b.dataset.go); }
        if (b.id === "mvplay") { MPLAY = !MPLAY; if (MPLAY && MI >= 4) show(0); tick(); paintBtn(); }
      });
      show(0, true);
    });
    return `${tabs("movie")}
    <p class="sub">Watch who owns Mostly Human AI change, round by round. It uses the numbers from the Cap table and Dilution tabs, so change them there and come back.</p>
    <div id="mv" class="movie">
      <div class="mvhead"><button type="button" id="mvplay" class="mvplay">▶ Play</button><div class="mvsteps" id="mvsteps"></div></div>
      <div class="mvstage"><div class="mvname" id="mvname"></div><div class="mvbar" id="mvbar"></div><p class="mvsay" id="mvsay"></p></div>
      <div class="mvrows" id="mvrows"></div>
    </div>`;
  }
  let FR = null, COL = {};
  function paintBtn() { const b = document.getElementById("mvplay"); if (b) b.textContent = MPLAY ? "❚❚ Pause" : MI >= 4 ? "↺ Play again" : "▶ Play"; }
  function tick() {
    clearTimeout(MOVIE_T);
    if (!MPLAY) return;
    MOVIE_T = setTimeout(() => { if (!document.getElementById("mv")) return; if (MI < FR.length - 1) { show(MI + 1); tick(); } else { MPLAY = false; paintBtn(); } }, MI === 0 && !document.querySelector(".mvseg") ? 300 : 4200);
  }
  function show(i, first) {
    if (first || !FR) {
      try { FR = frames(); } catch (e) { document.getElementById("mv").innerHTML = '<p class="quiet">Fix the cap table first.</p>'; return; }
      const names = []; FR.forEach((f) => Object.keys(f.g).forEach((k) => { if (!names.includes(k)) names.push(k); }));
      const order = ["Abigail", "Bernard", "Charlie", "Employees’ options", "Unallocated pool", "Angels (SAFEs)", "Seed lead", "Series A lead", "Series B lead"];
      names.sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
      const pal = { Abigail: "#467DFF", Bernard: "#19285C", Charlie: "#9DB8FF", "Employees’ options": "#354214", "Unallocated pool": "#d6d9d6", "Angels (SAFEs)": "#f08a83", "Seed lead": "#303A3E", "Series A lead": "#450A10", "Series B lead": "#EA342A" };
      COL = {}; names.forEach((n, k) => (COL[n] = colorFor(n, k)));
      document.getElementById("mvbar").innerHTML = names.map((n) => `<div class="mvseg" data-n="${esc(n)}" style="width:0;background:${COL[n]};color:${inkOn(COL[n])}" title="${esc(n)}"><span></span></div>`).join("");
      document.getElementById("mvrows").innerHTML = names.map((n) => `<div class="mvrow" data-n="${esc(n)}"><i style="background:${COL[n]}"></i><span>${esc(n)}</span><b>0%</b></div>`).join("");
      document.getElementById("mvsteps").innerHTML = FR.map((f, k) => `<button type="button" data-go="${k}" class="mvstep">${esc(f.name)}</button>`).join("");
    }
    MI = i; const f = FR[i];
    document.querySelectorAll(".mvstep").forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); });
    document.getElementById("mvname").textContent = f.name + (f.st.est ? " (if the SAFEs converted)" : "");
    const say = document.getElementById("mvsay"); say.classList.remove("in"); void say.offsetWidth; say.textContent = f.say; say.classList.add("in");
    requestAnimationFrame(() => {
      document.querySelectorAll(".mvseg").forEach((el) => { const v = f.g[el.dataset.n] || 0; el.style.width = (v * 100) + "%"; el.querySelector("span").textContent = v > 0.06 ? el.dataset.n.replace(/ lead$/, "").replace(/’ options$/, "").replace(/ \(SAFEs\)$/, "").replace("Unallocated pool", "Pool") + " " + pct(v, 0) : ""; });
      document.querySelectorAll(".mvrow").forEach((el) => {
        const to = f.g[el.dataset.n] || 0, b = el.querySelector("b"), from = parseFloat(b.textContent) / 100 || 0;
        el.classList.toggle("zero", to < 0.0005);
        if (reduce()) { b.textContent = pct(to); return; }
        const t0 = performance.now(), D = 900;
        const step = (t) => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); b.textContent = pct(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    });
    paintBtn();
  }

  /* ---------- Money flow (added to the Exit waterfall tab) ---------- */
  function flowHTML() {
    return `<section class="flow" id="flow"><h2>Watch the money flow</h2>
    <p class="quiet">Press play and the sale price climbs. Each claim fills in the order it gets paid: any lender first, then the preferred stock’s preferences, then whatever is left goes to the common. Watch for the moment a series would rather convert.</p>
    <div class="flowctl"><button type="button" id="flplay" class="mvplay">▶ Play</button><input type="range" id="flr" min="0" max="1000" value="0" aria-label="Sale price"><b id="flpx">$0</b></div>
    <div id="flrows" class="flrows"></div><p class="mvsay in" id="flsay"></p></section>`;
  }
  function flowInit() {
    const box = document.getElementById("flow"); if (!box) return;
    let cap; try { cap = computeCap(ST); } catch (e) { return; }
    const state = cap.last, TOP = Math.max(2 * (cap.last.post || 0), 3e8);
    const prefCls = ["B", "A", "Seed"].filter((c) => state.holders.some((h) => h.cls === c && h.shares > 0));
    const label = { B: "Series B", A: "Series A", Seed: "Seed" };
    const prefNeed = {}; prefCls.forEach((c) => (prefNeed[c] = state.holders.filter((h) => h.cls === c && !h.secondary).reduce((a, h) => a + (h.invested || 0), 0) * (+ST.terms[c].mult || 0)));
    const isF = (n) => ST.founders.some((f) => f.name === n);
    const rowsDef = [];
    if (+ST.wf.debt) rowsDef.push({ k: "debt", n: "Venture lender", c: colorFor("Venture lender", 0) });
    if (+ST.wf.fees) rowsDef.push({ k: "fees", n: "Deal fees", c: colorFor("Deal fees", 0) });
    prefCls.forEach((c, i) => rowsDef.push({ k: c, n: label[c] + " preferred", c: colorFor(label[c], i), need: prefNeed[c] }));
    rowsDef.push({ k: "F", n: "Founders", c: colorFor("Founders", 0) }, { k: "E", n: "Employees", c: colorFor("Employees", 0) }, { k: "O", n: "Other common", c: colorFor("Other common", 0) });
    const rows = document.getElementById("flrows");
    rows.innerHTML = rowsDef.map((r) => `<div class="flrow" data-k="${r.k}"><span>${esc(r.n)}</span><div class="fltrack"><div class="flfill" style="background:${r.c}"></div>${r.need ? `<i class="flneed" title="Preference"></i>` : ""}</div><b>$0</b><em></em></div>`).join("");
    const val = (x) => {
      const w = wfRun(state, x), by = (p) => w.byHolder.filter(p).reduce((a, h) => a + h.value, 0);
      const out = { debt: by((h) => h.cls === "Debt"), fees: by((h) => h.cls === "Fees") };
      prefCls.forEach((c) => (out[c] = w.classPay[c] || 0));
      out.F = by((h) => isF(h.name)); out.E = by((h) => h.cls === "Options");
      out.O = Math.max(0, (w.classPay.common || 0) - out.F - out.E);
      return { out, conv: w.conv };
    };
    const MAXV = Math.max(...rowsDef.map((r) => val(TOP).out[r.k] || 0), 1);
    rowsDef.forEach((r) => { if (r.need) { const el = rows.querySelector(`[data-k="${r.k}"] .flneed`); el.style.left = Math.min(100, r.need / MAXV * 100) + "%"; } });
    const sl = document.getElementById("flr"), px = document.getElementById("flpx"), say = document.getElementById("flsay"), btn = document.getElementById("flplay");
    const paint = (x) => {
      const { out, conv } = val(x);
      px.textContent = money(x);
      rowsDef.forEach((r) => {
        const el = rows.querySelector(`[data-k="${r.k}"]`), v = out[r.k] || 0;
        el.querySelector(".flfill").style.width = Math.min(100, v / MAXV * 100) + "%";
        el.querySelector("b").textContent = money(v);
        el.querySelector("em").textContent = conv[r.k] ? "converts to common" : r.need && v >= r.need * 0.999 && v > 0 ? "preference paid" : "";
        el.classList.toggle("conv", !!conv[r.k]);
      });
      const debt = +ST.wf.debt || 0, prefTot = prefCls.reduce((a, c) => a + (conv[c] ? 0 : prefNeed[c]), 0), common = out.F + out.E + out.O;
      const convd = prefCls.filter((c) => conv[c]).map((c) => label[c]);
      say.textContent = x <= 0 ? "Press play." : debt && x <= debt ? "Everything so far goes to the lender. Debt is always paid before any stock." :
        common < 1 ? `The preferred stock is collecting its preferences. The founders and employees get nothing until about ${money(debt + prefTot + (+ST.wf.fees || 0) * x)} has been paid out.` :
        convd.length ? `${convd.length > 2 ? convd.slice(0, -1).join(", ") + " and " + convd[convd.length - 1] : convd.join(" and ")} ${convd.length > 1 ? "have" : "has"} given up the preference and converted, because a share of the common is now worth more. From here everyone shares in proportion to ownership.` :
        "Preferences are paid. Everything above them is shared among the common, plus any participating preferred.";
    };
    let x = 0, playing = false, last = 0;
    const toX = (v) => TOP * Math.pow(v / 1000, 1.6), fromX = (p) => 1000 * Math.pow(p / TOP, 1 / 1.6);
    const loop = (t) => {
      if (!document.getElementById("flow")) return;
      const dt = last ? t - last : 16; last = t;
      let v = +sl.value + dt * 0.09; if (v >= 1000) { v = 1000; playing = false; btn.textContent = "↺ Play again"; }
      sl.value = v; x = toX(v); paint(x);
      if (playing) FLOW_RAF = requestAnimationFrame(loop);
    };
    btn.onclick = () => {
      playing = !playing; btn.textContent = playing ? "❚❚ Pause" : "▶ Play";
      if (playing) { if (+sl.value >= 1000) sl.value = 0; last = 0; if (reduce()) { sl.value = 1000; paint(TOP); playing = false; btn.textContent = "↺ Play again"; return; } FLOW_RAF = requestAnimationFrame(loop); }
      else cancelAnimationFrame(FLOW_RAF);
    };
    sl.oninput = () => { playing = false; btn.textContent = "▶ Play"; cancelAnimationFrame(FLOW_RAF); paint(toX(+sl.value)); };
    paint(0);
  }

/* ---------- SAFE conversion explainer: two pies ---------- */
const SX = Object.assign({ rInv: 20e6, rCap: 100e6, mInv: 1e6, mDisc: 0.2, pre: 170e6, inv: 30e6 }, store.get("vcl-safex3", {}));
function safex() {
  setTimeout(() => {
    const root = document.getElementById("sx"); if (!root) return;
    root.addEventListener("input", (e) => { const k = e.target.dataset.x; if (!k) return; const u = e.target.dataset.u; let v = parseFloat(e.target.value); if (isNaN(v)) return; SX[k] = u === "M" ? v * 1e6 : u === "%" ? v / 100 : v; store.set("vcl-safex3", SX); paint(); });
    paint();
  });
  const fld = (k, u, l) => `<label class="f">${l}${u === "M" ? " ($M)" : u === "%" ? " (%)" : ""}<input type="number" step="any" data-x="${k}" data-u="${u}" value="${u === "M" ? SX[k] / 1e6 : u === "%" ? +(SX[k] * 100).toFixed(2) : SX[k]}"></label>`;
  const pie = (f, col, label) => `<div class="spie" style="background:conic-gradient(${col} 0 ${Math.max(0, Math.min(1, f)) * 360}deg, var(--line) 0)" role="img" aria-label="${esc(label)}: ${pct(f, 2)}"><span>${pct(f, 2)}</span></div><div class="pielg"><span><i style="background:${col}"></i>${esc(label)} ${pct(f, 2)}</span><span><i style="background:var(--line)"></i>Everyone else</span></div>`;
  function paint() {
    const el = document.getElementById("sxout"); if (!el) return;
    const capF = SX.rCap > 0 ? SX.rInv / SX.rCap : 0;
    const post = SX.pre + SX.inv, worth = SX.mInv / Math.max(0.01, 1 - SX.mDisc), discF = post > 0 ? worth / post : 0, noDiscF = post > 0 ? SX.mInv / post : 0;
    el.innerHTML = `<div class="spies">
      <div class="piebox"><h3>At the cap</h3>${pie(capF, colorFor("Ruth", 0), "SAFE investors")}
        <p class="pmath">${money(SX.rInv)} ÷ ${money(SX.rCap)} cap = <b>${pct(capF, 2)}</b></p>
        <p>A post-money SAFE buys a fixed slice. Divide what went in by the cap, and that’s the SAFE holders’ share of the company just before the Seed money comes in. They know it the day they sign.</p></div>
      <div class="piebox"><h3>With the discount</h3>${pie(discF, colorFor("Marcus", 1), "Discount SAFE")}
        <p class="pmath">${money(SX.mInv)} ÷ ${pct(1 - SX.mDisc, 0)} = <b>${money(worth)}</b> of Seed stock, or <b>${pct(discF, 2)}</b> of a ${money(post)} company</p>
        <p>A discount means the investor pays ${pct(1 - SX.mDisc, 0)} of the Seed price. So ${money(SX.mInv)} buys as many shares as ${money(worth)} would buy for the Seed investor. Without the discount it would get ${pct(noDiscF, 2)}.</p></div>
      <div class="piebox"><h3>Pro rata</h3>${pie(capF * (post > 0 ? SX.pre / post : 0), colorFor("Ruth", 0), "SAFE investors after the Seed")}
        <p class="pmath">${pct(capF, 2)} × ${money(SX.pre)} ÷ ${money(post)} = <b>${pct(capF * (post > 0 ? SX.pre / post : 0), 2)}</b></p>
        <p>The Seed dilutes the SAFE investors from ${pct(capF, 2)} to ${pct(capF * (post > 0 ? SX.pre / post : 0), 2)}. To stay at ${pct(capF, 2)}, they would have to buy ${pct(capF, 2)} of the Seed round: <b>${money(capF * SX.inv)}</b> of the ${money(SX.inv)}. That is a pro rata right.</p></div>
    </div>`;
  }
  return `${tabs("safex")}
  <p class="sub">The two ways a SAFE turns into shares, and what pro rata costs, as three pies. Bernard’s SAFE round converts at its cap. The other kind converts at a discount to the Seed price (Bernard’s investors all took the cap, but some ask for a discount). Change the numbers to see the slices move.</p>
  <div id="sx"><form class="ctl" onsubmit="return false" style="margin-bottom:18px"><fieldset><legend>SAFE round: cap</legend>${fld("rInv", "M", "Invested")}${fld("rCap", "M", "Post-money cap")}</fieldset>
  <fieldset><legend>A discount SAFE</legend>${fld("mInv", "M", "Invested")}${fld("mDisc", "%", "Discount")}</fieldset>
  <fieldset><legend>Seed round</legend>${fld("pre", "M", "Pre-money")}${fld("inv", "M", "Invested")}</fieldset></form>
  <div id="sxout"></div></div>
  <p class="quiet">Simplified to show the idea. A real SAFE with both a cap and a discount converts at whichever gives the investor more shares, and the exact share counts depend on the pool and the other SAFEs. The Dilution tab does the full math.</p>`;
}

/* ---------- Recapitalization ---------- */
const RC_DEFAULT = { founders: 4e6, options: 2e6, strike: 2, aInv: 20e6, aSh: 2e6, bInv: 30e6, bSh: 2e6, pre: 5e6, raise: 10e6, pool: 0.2, pullShare: 0, pullBack: 0, reprice: true, newStrike: 0.05, sale: 30e6 };
const RC = Object.assign({}, RC_DEFAULT, store.get("vcl-recap1", {}));
const RC_PRESETS = [["Clear the whole stack", {}], ["Pull-through: half invest, get 25% back", { pullShare: 0.5, pullBack: 0.25 }], ["No option repricing", { reprice: false }], ["Bigger pool (30%)", { pool: 0.3 }]];
const RC_WHO = [["founders", "Founders", "Founders"], ["options", "Employees: old options", "Options granted"], ["pool", "Employees: new options", "Unallocated pool"], ["old", "Old preferred investors", "Series A"], ["fresh", "New money", "Series B"]];
const recapPrice = (v) => "$" + (v >= 1 || v === 0 ? v.toFixed(2) : v.toFixed(3).replace(/0$/, ""));
function recapView() {
  setTimeout(() => {
    const root = document.getElementById("rc"); if (!root) return;
    const keep = () => store.set("vcl-recap1", RC);
    root.addEventListener("input", (e) => { const k = e.target.dataset.x; if (!k) return; const u = e.target.dataset.u; if (u === "b") RC[k] = e.target.checked; else { const v = parseFloat(e.target.value); if (isNaN(v)) return; RC[k] = u === "M" ? v * 1e6 : u === "%" ? v / 100 : v; } keep(); paintRecap(); });
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-rc]"); if (b) { Object.assign(RC, RC_DEFAULT, RC_PRESETS[+b.dataset.rc][1]); keep(); route(); } });
    paintRecap();
  });
  const fld = (k, u, l, w) => `<label class="f${w ? " w" : ""}">${l}${u === "M" ? " ($M)" : u === "%" ? " (%)" : u === "$" ? " ($)" : ""}<input type="number" step="any" min="0" data-x="${k}" data-u="${u}" value="${u === "M" ? RC[k] / 1e6 : u === "%" ? +(RC[k] * 100).toFixed(2) : RC[k]}"></label>`;
  return `${tabs("recap")}
  <p class="sub">A company has raised $50M of preferred and can’t raise more on top of it. In this recap, all the old preferred converts to common, new money comes in at a low price, and the option pool is refilled so the team has a reason to stay.</p>
  <div id="rc"><div class="seg" aria-label="Scenarios">${RC_PRESETS.map(([l], i) => `<button type="button" data-rc="${i}">${esc(l)}</button>`).join("")}</div>
  <div class="tool"><form class="ctl" onsubmit="return false">
    <fieldset><legend>The recap</legend>${fld("pre", "M", "New pre-money")}${fld("raise", "M", "New money")}${fld("pool", "%", "New options, as a share of the company after the round", 1)}</fieldset>
    <fieldset><legend>Pull-through</legend>${fld("pullShare", "%", "Old preferred held by investors who fund the round", 1)}${fld("pullBack", "%", "Old preference they get back", 1)}</fieldset>
    <fieldset><legend>Options</legend>${fld("strike", "$", "Old strike price")}${fld("newStrike", "$", "New strike price")}<label class="f w" style="display:flex;flex-direction:row;gap:10px;align-items:center;justify-content:flex-start"><input type="checkbox" style="width:auto;min-height:0;flex:none;margin:0" data-x="reprice" data-u="b"${RC.reprice ? " checked" : ""}> Reprice the old options to the new strike</label></fieldset>
    <fieldset><legend>The sale</legend>${fld("sale", "M", "Later sale price", 1)}</fieldset>
    <details><summary>The company before the recap</summary>${fld("founders", "n", "Founder shares", 1)}${fld("options", "n", "Employee options", 1)}${fld("aInv", "M", "Series A invested")}${fld("aSh", "n", "Series A shares")}${fld("bInv", "M", "Series B invested")}${fld("bSh", "n", "Series B shares")}</details>
    <p><button type="button" class="ghost" data-rc="0">Start over</button></p></form>
  <div class="res" id="rcout" aria-live="polite"></div></div></div>
  <details><summary>How the numbers are calculated</summary><p>Each old preferred share converts to one common share. The new pool counts in the new pre-money, so the old holders pay for it, not the new investor. The new series is 1x non-participating and is paid first. Any preference that is pulled through comes next, and also takes the greater of its preference or its share of the sale. Both sets of options are treated as fully granted and vested, and are exercised only if the sale price per share beats the strike. There is no debt, deal cost or anti-dilution adjustment.</p></details>`;
}
function paintRecap() {
  const el = document.getElementById("rcout"); if (!el) return;
  const r = SIM.recap(RC);
  if (!r) { el.innerHTML = '<p class="quiet">These numbers don’t work. The new money and the new options together must leave something for the old holders, and the pre-money must be above zero.</p>'; return; }
  const col = Object.fromEntries(RC_WHO.map(([k, , c]) => [k, colorFor(c, 0)])); col.pool = "#a9cc3c";
  const pie = (o, l) => pieSvg(RC_WHO.map(([k, n]) => ({ name: n, shares: o[k], pct: o[k] })), Object.fromEntries(RC_WHO.map(([k, n]) => [n, col[k]])), l);
  const last = RC.bSh > 0 ? RC.bInv / RC.bSh : 0, cell = (v, f) => (v > 0 ? f(v) : "—");
  const row = (n, k, src, f) => `<tr><td><i style="display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:8px;background:${col[k]}"></i>${esc(n)}</td><td class="n">${cell(src.before[k], f)}</td><td class="n">${cell(src.after[k], f)}</td></tr>`;
  const team = r.pay.after.options + r.pay.after.pool, under = !RC.reprice && r.common.after <= RC.strike;
  el.innerHTML = `<p class="quiet" style="margin:0">The founders go from ${pct(r.own.before.founders)} to</p><div class="big">${pct(r.own.after.founders)}</div>
  <div class="kpis"><div><b>${recapPrice(r.price)}</b><span>Price per share. The Series B paid ${recapPrice(last)}.</span></div><div><b>${money(r.stackAfter)}</b><span>Pref stack. It was ${money(r.stackBefore)}.</span></div><div><b>${(r.total / 1e6).toFixed(1)}M</b><span>Shares, up from ${((RC.founders + RC.options + RC.aSh + RC.bSh) / 1e6).toFixed(1)}M</span></div></div>
  <h3>Who owns it</h3><div class="pies" style="grid-template-columns:repeat(2,minmax(0,170px));gap:28px">${[["before", "Before"], ["after", "After"]].map(([k, l]) => `<div style="text-align:center"><span class="pie">${pie(r.own[k], "Ownership " + l.toLowerCase() + " the recap")}</span><b>${l}</b></div>`).join("")}</div>
  <div class="scroll"><table><thead><tr><th>Owns</th><th class="n">Before</th><th class="n">After</th></tr></thead><tbody>${RC_WHO.map(([k, n]) => row(n, k, r.own, (v) => pct(v))).join("")}</tbody></table></div>
  <h3>Who gets paid in a ${money(RC.sale)} sale</h3>
  <div class="scroll"><table><thead><tr><th>Gets</th><th class="n">Without the recap</th><th class="n">With the recap</th></tr></thead><tbody>${RC_WHO.map(([k, n]) => row(n, k, r.pay, money)).join("")}</tbody></table></div>
  <p>${r.pay.before.founders + r.pay.before.options < 1 ? `Without the recap, the old preferred takes the whole ${money(RC.sale)}, and the founders and employees get nothing.` : `Without the recap, the founders and employees split ${money(r.pay.before.founders + r.pay.before.options)}.`} With it, employees get ${money(team)} and the founders get ${money(r.pay.after.founders)}.${under ? ` The old options stay at ${recapPrice(RC.strike)}, but a common share is worth only ${recapPrice(r.common.after)}, so they are still worthless.` : ""}</p>
  <p class="quiet">“Without the recap” assumes the company lasted long enough to be sold. The point of the recap may be that it wouldn’t.</p>`;
}

/* ---------- Preferred stock: participation, the pref stack, anti-dilution ---------- */
const PF_DEFAULT = { inv: 20e6, own: 0.2, mult: 1, cap: 3, exit: 100e6, sInv: 10e6, sOwn: 0.15, aInv: 40e6, aOwn: 0.2, sale: 40e6, aPrice: 10, aShares: 2e6, fd: 10e6, dPrice: 5, dInv: 10e6 };
const PF = Object.assign({}, PF_DEFAULT, store.get("vcl-pref1", {}));
let PFTAB = store.get("vcl-pftab", "part");
const PFTABS = [["part", "Participation"], ["stack", "The pref stack"], ["anti", "Anti-dilution"]];
// One preferred class against common. Non-participating takes the greater of its preference or its share; participating takes both.
const pfNon = (E) => Math.max(Math.min(E, PF.mult * PF.inv), PF.own * E);
const pfPart = (E) => { const p = Math.min(E, PF.mult * PF.inv); return p + PF.own * Math.max(0, E - p); };
const pfCap = (E) => PF.cap > 0 ? Math.max(Math.min(pfPart(E), PF.cap * PF.inv), PF.own * E) : pfPart(E);
// Two non-participating classes (Seed and A) and common. Each class converts if that pays it more, given what the other does.
function pfStack(E, senior) {
  const cl = [{ k: "A", inv: PF.aInv, own: PF.aOwn }, { k: "Seed", inv: PF.sInv, own: PF.sOwn }];
  const run = (conv) => {
    let left = E; const pay = {};
    const takers = cl.filter((c, i) => !conv[i]);
    if (senior) takers.forEach((c) => { pay[c.k] = Math.min(left, c.inv); left -= pay[c.k]; });
    else { const tot = SIM.sum(takers.map((c) => c.inv)), paid = Math.min(left, tot); takers.forEach((c) => (pay[c.k] = tot ? paid * c.inv / tot : 0)); left -= paid; }
    const sh = 1 - SIM.sum(takers.map((c) => c.own));
    cl.forEach((c, i) => { if (conv[i]) pay[c.k] = left * c.own / sh; });
    pay.Common = left * (1 - PF.aOwn - PF.sOwn) / sh;
    return pay;
  };
  const combos = [[0, 0], [1, 0], [0, 1], [1, 1]];
  for (const cv of combos) { const p = run(cv); if (cl.every((c, i) => { const alt = cv.slice(); alt[i] = 1 - alt[i]; return p[c.k] >= run(alt)[c.k] - 1; })) return { pay: p, conv: cv }; }
  return { pay: run([1, 1]), conv: [1, 1] };
}
function prefView() {
  if (!PFTABS.some(([k]) => k === PFTAB)) PFTAB = "part";
  setTimeout(() => {
    const root = document.getElementById("pf"); if (!root) return;
    root.addEventListener("input", (e) => { const k = e.target.dataset.x; if (!k) return; const u = e.target.dataset.u; let v = parseFloat(e.target.value); if (isNaN(v)) return; PF[k] = u === "M" ? v * 1e6 : u === "%" ? v / 100 : v; store.set("vcl-pref1", PF); paintPF(); });
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-pf]"); if (b) { PFTAB = b.dataset.pf; store.set("vcl-pftab", PFTAB); route(); } if (e.target.id === "pfreset") { Object.assign(PF, PF_DEFAULT); store.set("vcl-pref1", PF); route(); } });
    paintPF();
  });
  const fld = (k, u, l) => `<label class="f">${l}${u === "M" ? " ($M)" : u === "%" ? " (%)" : u === "$" ? " ($)" : ""}<input type="number" step="any" data-x="${k}" data-u="${u}" value="${u === "M" ? PF[k] / 1e6 : u === "%" ? +(PF[k] * 100).toFixed(2) : PF[k]}"></label>`;
  const seg = `<div class="seg" role="tablist" aria-label="Topic">${PFTABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === PFTAB}" class="${k === PFTAB ? "on" : ""}" data-pf="${k}">${l}</button>`).join("")}</div>`;
  let ctl = "", sub = "";
  if (PFTAB === "part") { sub = "An investor buys preferred stock. Compare what it takes in a sale if the stock is non-participating, participating, or participating up to a cap."; ctl = `<fieldset><legend>The investment</legend>${fld("inv", "M", "Invested")}${fld("own", "%", "Owns, as converted")}${fld("mult", "n", "Preference ×")}${fld("cap", "n", "Participation cap × (0 for none)")}</fieldset><fieldset><legend>The sale</legend>${fld("exit", "M", "Sale price")}</fieldset>`; }
  if (PFTAB === "stack") { sub = "Two rounds of preferred, both 1x non-participating. Compare a senior Series A, paid first, with the two series paid side by side (pari passu)."; ctl = `<fieldset><legend>Seed preferred</legend>${fld("sInv", "M", "Invested")}${fld("sOwn", "%", "Owns")}</fieldset><fieldset><legend>Series A preferred</legend>${fld("aInv", "M", "Invested")}${fld("aOwn", "%", "Owns")}</fieldset><fieldset><legend>The sale</legend>${fld("sale", "M", "Sale price")}</fieldset>`; }
  if (PFTAB === "anti") { sub = "The next round is priced below the Series A. Compare a full ratchet with broad-based weighted average: how many extra shares the Series A gets, and who pays for them."; ctl = `<fieldset><legend>The Series A</legend>${fld("aPrice", "$", "Price per share")}${fld("aShares", "n", "Shares bought")}${fld("fd", "n", "Shares outstanding before the new round (fully diluted)")}</fieldset><fieldset><legend>The down round</legend>${fld("dPrice", "$", "New price per share")}${fld("dInv", "M", "Raised")}</fieldset>`; }
  return `${tabs("pref")}<div id="pf">${seg}<p class="sub" style="margin-top:14px">${sub}</p>
  <div class="tool"><form class="ctl" onsubmit="return false">${ctl}<p><button type="button" class="ghost" id="pfreset">Start over</button></p></form><div class="res" id="pfout"></div></div></div>`;
}
function paintPF() {
  const el = document.getElementById("pfout"); if (!el) return;
  const tr = (cells, b) => `<tr>${cells.map((c, i) => i ? `<td class="n"${b ? ' style="font-weight:700"' : ""}>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`;
  if (PFTAB === "part") {
    const E = PF.exit, a = pfNon(E), b = pfPart(E), c = pfCap(E), capOn = PF.cap > 0;
    const exits = [0.5, 1, 2.5, 5, 10, 25].map((m) => m * PF.inv * PF.mult).concat(E).filter((v, i, s) => s.indexOf(v) === i).sort((x, y) => x - y);
    let h = `<p class="quiet" style="margin:0">At a ${money(E)} sale, participation costs the common</p><div class="big">${money(b - a)}</div>
    <div class="kpis"><div><b>${money(a)}</b><span>Non-participating</span></div><div><b>${money(b)}</b><span>Participating</span></div>${capOn ? `<div><b>${money(c)}</b><span>Participating, capped at ${PF.cap}×</span></div>` : ""}</div>
    <p>Non-participating takes the greater of ${money(PF.mult * PF.inv)} (its preference) or ${pct(PF.own, 0)} of the sale. Participating takes ${money(Math.min(E, PF.mult * PF.inv))} and then ${pct(PF.own, 0)} of the ${money(Math.max(0, E - PF.mult * PF.inv))} left.${capOn ? ` The cap stops participation once the investor has ${money(PF.cap * PF.inv)}; above that, it converts when ${pct(PF.own, 0)} pays more.` : ""}</p>
    <h3>What the investor takes</h3><div class="fig"><svg id="pfsvg" role="img" aria-label="Investor proceeds by sale price"></svg></div>
    <div class="legend"><span><i style="background:var(--blue)"></i>Non-participating</span><span><i style="background:var(--red)"></i>Participating</span>${capOn ? `<span><i style="background:var(--olive,#354214)"></i>Capped at ${PF.cap}×</span>` : ""}</div>
    <div class="scroll"><table><thead><tr><th>Sale</th><th class="n">Non-participating</th><th class="n">Participating</th>${capOn ? `<th class="n">Capped</th>` : ""}<th class="n">Common loses to participation</th></tr></thead><tbody>
    ${exits.map((x) => tr([money(x), money(pfNon(x)), money(pfPart(x))].concat(capOn ? [money(pfCap(x))] : [], [money(pfPart(x) - pfNon(x))]), x === E)).join("")}</tbody></table></div>
    <p class="quiet">One preferred class against common; no debt or fees. Bold is the sale price above.</p>`;
    el.innerHTML = h;
    const svg = document.getElementById("pfsvg"), draw = () => {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
      const m = { l: 56, r: 10, t: 10, b: 28 }, iw = W - m.l - m.r, ih = H - m.t - m.b, top = Math.max(E * 1.5, PF.inv * PF.mult * 8, PF.cap > 0 && PF.own > 0 ? PF.cap * PF.inv / PF.own * 1.6 : 0), N = 160;
      const xs = Array.from({ length: N + 1 }, (_, i) => top * i / N), ymax = Math.max(...xs.map(pfPart)) || 1;
      const X = (v) => m.l + v / top * iw, Y = (v) => m.t + ih * (1 - v / ymax);
      const line = (f, col, w, d) => `<polyline fill="none" stroke="${col}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""} points="${xs.map((x) => `${X(x)},${Y(f(x))}`).join(" ")}"/>`;
      const yt = [0, 0.5, 1].map((v) => `<text x="${m.l - 6}" y="${Y(v * ymax) + 4}" text-anchor="end">${money(v * ymax)}</text>`).join("");
      const xt = [0.25, 0.5, 0.75, 1].filter((v, i) => W > 520 || i % 2).map((v) => `<text x="${m.l + v * iw}" y="${H - 8}" text-anchor="${v === 1 ? "end" : "middle"}">${money(top * v)}</text>`).join("");
      svg.innerHTML = line(pfNon, "var(--blue)", 3) + line(pfPart, "var(--red)", 3) + (capOn ? line(pfCap, "#354214", 3, "8 6") : "") + yt + xt + `<line x1="${X(E)}" x2="${X(E)}" y1="${m.t}" y2="${m.t + ih}" stroke="var(--ink)" stroke-width="2"/><text x="${Math.min(X(E) + 6, W - 70)}" y="${m.t + 14}" class="halo">This sale</text>`;
    };
    if (window._pfro) window._pfro.disconnect(); window._pfro = new ResizeObserver(draw); window._pfro.observe(svg);
  }
  if (PFTAB === "stack") {
    const E = PF.sale, s = pfStack(E, true), p = pfStack(E, false), stack = PF.aInv + PF.sInv;
    const cv = (r) => ["A", "Seed"].filter((k, i) => r.conv[i]).map((k) => k === "A" ? "the Series A" : "the Seed").join(" and ");
    el.innerHTML = `<p class="quiet" style="margin:0">The pref stack</p><div class="big">${money(stack)}</div>
    <p>${E < stack ? `In a ${money(E)} sale, below the stack, the common gets nothing either way. The only question is how the preferred split it.` : `In a ${money(E)} sale, the stack is covered, so ranking stops mattering.`}</p>
    <div class="scroll"><table><thead><tr><th></th><th class="n">Series A senior</th><th class="n">Pari passu</th></tr></thead><tbody>
    ${tr(["Series A (" + money(PF.aInv) + ")", money(s.pay.A), money(p.pay.A)])}${tr(["Seed (" + money(PF.sInv) + ")", money(s.pay.Seed), money(p.pay.Seed)])}${tr(["Common", money(s.pay.Common), money(p.pay.Common)])}</tbody></table></div>
    ${cv(s) || cv(p) ? `<p class="quiet">At this price ${cv(p) || cv(s)} ${(cv(p) || cv(s)).includes(" and ") ? "convert" : "converts"} to common, because its share is worth more than its preference.</p>` : ""}
    <p>Senior: the Series A takes its ${money(PF.aInv)} first, and the Seed gets what is left. Pari passu: they share pro rata to what each put in. Early rounds are usually pari passu; later investors often ask to be senior.</p>`;
  }
  if (PFTAB === "anti") {
    const A = PF.fd, B = PF.dInv / PF.aPrice, C = PF.dInv / PF.dPrice, wa = PF.aPrice * (A + B) / (A + C);
    const inv = PF.aPrice * PF.aShares, fr = inv / PF.dPrice - PF.aShares, wx = inv / wa - PF.aShares, tot = A + C;
    el.innerHTML = `<p class="quiet" style="margin:0">Extra shares to the Series A, full ratchet v. weighted average</p><div class="big" style="font-size:clamp(30px,3.6vw,52px)">${Math.round(fr).toLocaleString()} v. ${Math.round(wx).toLocaleString()}</div>
    <div class="kpis"><div><b>${money(PF.dPrice)}</b><span>Full ratchet: new conversion price</span></div><div><b>${money(wa)}</b><span>Weighted average: new conversion price</span></div></div>
    <p class="pmath">CP2 = CP1 × (A + B) ÷ (A + C) = ${money(PF.aPrice)} × (${Math.round(A).toLocaleString()} + ${Math.round(B).toLocaleString()}) ÷ (${Math.round(A).toLocaleString()} + ${Math.round(C).toLocaleString()}) = <b>${money(wa)}</b></p>
    <p>A is the shares outstanding before the round, B is what the new money would buy at the old price, and C is what it actually buys. A full ratchet resets the price to ${money(PF.dPrice)} no matter how small the round. Weighted average moves it only as far as the new money matters.</p>
    <div class="scroll"><table><thead><tr><th></th><th class="n">Full ratchet</th><th class="n">Weighted average</th></tr></thead><tbody>
    ${tr(["Series A converts into", Math.round(PF.aShares + fr).toLocaleString(), Math.round(PF.aShares + wx).toLocaleString()])}
    ${tr(["Extra shares", Math.round(fr).toLocaleString(), Math.round(wx).toLocaleString()])}
    ${tr(["Everyone else’s stake shrinks by", pct(fr / (tot + fr), 1), pct(wx / (tot + wx), 1)])}</tbody></table></div>
    <p class="quiet">The extra shares come out of the common and any preferred without the protection. Broad-based counts options and the pool in A; narrow-based doesn’t, which helps the investor.</p>`;
  }
}

/* ---------- Story timeline ---------- */
function storyView() {
  let cap = null; try { cap = computeCap(ST); } catch (e) {}
  const fo = (st) => { if (!st) return ""; const o = ownG(st.s); return pct(o.rows.filter((r) => ST.founders.some((f) => f.name === r.name)).reduce((a, r) => a + r.pct, 0), 0); };
  const stg = (n) => cap && cap.stages.find((s) => s.name === n);
  const beats = [
    { w: 1, t: "The idea", who: ["Abigail Reyes", "Bernard Walsh", "Charlie Osei"], say: "Abigail builds Minion, an AI agent that books, shops and schedules, in her CU lab. Bernard wants to raise money yesterday. Charlie wants a plan.", n: "Is it venture-backable?" },
    { w: 2, t: "Formation", who: ["Diane Okafor", "Dana Park"], say: "Hart & Lowell incorporates the company in Delaware. Bernard proposes milestone vesting, and Charlie signs an online template that will come back to haunt everyone. Dana wants “some equity” for her weekend code.", n: cap ? `Founders own ${fo(stg("Incorporation"))}` : "" },
    { w: 3, t: "The SAFEs", who: ["Ruth Feldman", "Marcus Lee"], say: "Angels sign MFN SAFEs; Leo gets a $25M cap, and the angels take it. Marcus lowballs at $20M with warrants. Bernard goes to market and raises a $20M seed from funds at a $100M cap.", n: cap ? `Founders own ${fo(stg("Pre-seed"))} if the SAFEs convert` : "" },
    { w: 4, t: "The first hires", who: ["Dana Park", "Eli Brooks"], say: "The company hires. Dana has 250,000 options and six questions about what they mean. Eli wants to know his strike price and whether to exercise early.", n: "" },
    { w: 5, t: "Three term sheets", who: ["Lena Ortiz", "Graham Pierce"], say: "Three Series A offers. The highest price hides a 1.5x participating preference and a full ratchet. Graham sends the “customary” drafts.", n: cap ? `Seed price $${stg("Seed").pref.toFixed(2)}` : "" },
    { w: 7, t: "The fight", who: ["Abigail Reyes", "Bernard Walsh"], say: "Abigail and Bernard split over the lead investor and the product. Bernard asks you to quietly take Abigail off the board. Lena says Kestrel won’t lead into a founder fight.", n: "Who does the firm represent?" },
    { w: 8, t: "The fund’s clock", who: ["Tom Brandt"], say: "Juniper’s fund is in year eight. Tom moves his stake into a continuation fund and wants the board decks for the buyer.", n: "" },
    { w: 9, t: "Charlie leaves", who: ["Charlie Osei", "Eli Brooks", "Dana Park"], say: "Charlie wants to sell at $7 and go. The old template says he’s fully vested. Eli wants in on the sale and wants to rush grants before the 409A catches up. Dana has six questions.", n: cap ? `Series A price $${stg("Series A").pref.toFixed(2)}` : "" },
    { w: 9, t: "Tax season", who: ["Eli Brooks"], say: "Eli wants a company loan to exercise early. Bernard wants to know if his shares qualify for QSBS under the 2025 rules.", n: "" },
    { w: 10, t: "Running low", who: ["Lena Ortiz", "Bernard Walsh"], say: "Inference costs bite. The company trips its cash covenant, the lender wants more warrants, and the insiders offer a bridge with a 2x preference.", n: "" },
    { w: 11, t: "The exit", who: ["Bernard Walsh", "Abigail Reyes"], say: "Six weeks of cash. A $60M sale or an acqui-hire. Bernard is offered a $3M retention bonus. Abigail asks if the investors just take everything.", n: cap ? `Series B post-money ${money(cap.last.post)}` : "" },
    { w: 12, t: "Liquidity", who: ["Eli Brooks", "Marcus Lee"], say: "A tender offer or a negotiated secondary? Eli finds a marketplace paying $8. Marcus demands registration rights for the IPO.", n: cap ? `Founders own ${fo(stg("Series B"))}` : "" },
    { w: 13, t: "The ideas", who: ["Bernard Walsh"], say: "Bernard reads Zero to One on a plane and wants to ban down rounds in the charter.", n: "" },
    { w: 14, t: "The machines", who: ["Diane Okafor"], say: "The firm wants AI to review 200 contracts. Bernard had AI draft the board consent. What does a lawyer owe the client now?", n: "" }
  ];
  setTimeout(() => {
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }), { threshold: 0.2 }) : null;
    document.querySelectorAll(".tl li").forEach((li) => (io ? io.observe(li) : li.classList.add("seen")));
  });
  return `<div class="narrow">${caseTabs("story")}<h1>From the lab to the exit</h1>
  <p class="sub">The whole semester as one story. Each step links to that week’s class and practice inbox.</p>
  <ol class="tl">${beats.map((b) => { const w = WEEKS.find((x) => x.n === b.w); return `<li><div class="tlw"><a href="#week-${b.w}">Class ${b.w}</a><span>${w ? esc(fmtShort(w)) : ""}</span></div><div class="tlb"><h3>${esc(b.t)}</h3><div class="tlav">${b.who.map((n) => window.avatarSvg ? `<span title="${esc(n)}">${window.avatarSvg(n, 40)}</span>` : "").join("")}</div><p>${esc(b.say)}</p>${b.n ? `<p class="tln">${esc(b.n)}</p>` : ""}${(window.INBOX || {})[b.w] ? `<a class="tlx" href="#inbox-${b.w}">Open the practice inbox →</a>` : ""}</div></li>`; }).join("")}</ol></div>`;
}
function fmtShort(w) { try { const d = classDate(w); return d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""; } catch (e) { return ""; } }

/* ---------- Glossary ---------- */
const GLOSS = window.GLOSSARY || {}, GLAW = window.GLOSSARY_LAW || {};
const gUrl = (k) => { const id = (GLAW[k] || []).find((i) => R[i] && R[i].url); return id ? R[id].url : ""; };
const gSrc = (k) => (GLAW[k] || []).filter((i) => R[i]).map((i) => R[i].url ? `<a href="${esc(R[i].url)}" target="_blank" rel="noopener">${esc(R[i].t)}</a>` : esc(R[i].t)).join(" · ");
const GKEYS = Object.keys(GLOSS).sort((a, b) => b.length - a.length);
const GRE = GKEYS.length ? new RegExp("\\b(" + GKEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\w-])", "i") : null;
const GSKIP = new Set(["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT", "OPTION", "LABEL", "SCRIPT", "STYLE", "SVG", "H1", "H2", "CODE", "ABBR", "SUMMARY", "TITLE", "LEGEND", "TH"]);
function glossify() {
  if (!GRE || (typeof EDIT !== "undefined" && EDIT.on)) return;
  const root = document.getElementById("main"); if (!root || root.querySelector(".glpage")) return;
  const used = new Set(), lk = (t) => GKEYS.find((k) => k.toLowerCase() === t.toLowerCase());
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => { for (let p = n.parentNode; p && p !== root; p = p.parentNode) { if (GSKIP.has(p.nodeName.toUpperCase()) || (p.classList && (p.classList.contains("nogl") || p.classList.contains("mvbar") || p.isContentEditable))) return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_ACCEPT; } });
  const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
  nodes.forEach((node) => {
    let txt = node.nodeValue, m, frag = null, last = 0, rest = txt, off = 0;
    const re = new RegExp(GRE.source, "gi");
    while ((m = re.exec(txt))) {
      const key = lk(m[1]); if (!key || used.has(key)) continue;
      used.add(key); frag = frag || document.createDocumentFragment();
      frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      const url = gUrl(key), ab = document.createElement(url ? "a" : "abbr"); ab.className = "gl"; if (url) { ab.href = url; ab.target = "_blank"; ab.rel = "noopener"; } else ab.tabIndex = 0; ab.textContent = m[1]; ab.dataset.d = GLOSS[key]; ab.setAttribute("aria-label", m[1] + ": " + GLOSS[key]);
      frag.appendChild(ab); last = m.index + m[1].length;
    }
    if (frag) { frag.appendChild(document.createTextNode(txt.slice(last))); node.parentNode.replaceChild(frag, node); }
  });
}
function glossaryView() {
  return `<div class="narrow glpage">${libTabs("glossary")}<h1>Glossary</h1><p class="sub">Plain-English definitions, each with the law or form it comes from. Across the site, a dotted underline means you can hover over a term to see its definition, and click it to open the source.</p>
  <dl class="gll">${Object.keys(GLOSS).sort((a, b) => a.localeCompare(b)).map((k) => `<dt id="g-${esc(k.replace(/[^a-z0-9]+/gi, "-"))}">${esc(k)}</dt><dd>${esc(GLOSS[k])}${gSrc(k) ? `<span class="gls">Source: ${gSrc(k)}</span>` : ""}</dd>`).join("")}</dl></div>`;
}

const ALIAS = { readings: "library", documents: "library", exercises: "case" };
const SECTION = { values: "schedule", "values-results": "schedule", dinners: "guests", syllabus: "home", people: "case", captable: "tools", movie: "tools", safex: "tools", story: "case", glossary: "library", dilution: "tools", waterfall: "tools", termsheets: "tools", pref: "tools", tax: "tools", fund: "tools" };
function route() {
  let h = (location.hash || (/^https?:$/.test(location.protocol) && !/github\.io$/.test(location.hostname) ? "#teacher" : "#home")).slice(1); h = ALIAS[h] || h;
  const pft = /^pref-(part|stack|anti)$/.exec(h); if (pft) { PFTAB = pft[1]; store.set("vcl-pftab", PFTAB); h = "pref"; }
  const wk = /^week-(\d+)$/.exec(h), ib = /^inbox-(\d+)$/.exec(h);
  const key = wk || ib ? "schedule" : VIEWS[h] ? h : "home";
  if (key !== "dinners") stopDinners();
  main.innerHTML = h === "teacher" && window.teacherPage ? teacherPage() : ib ? inboxView(+ib[1]) : wk ? weekView(+wk[1]) : TOOL_OPEN[key] && !toolOpen(key) ? toolLocked(key) : VIEWS[key]();
  const sec = h === "teacher" ? "teacher" : SECTION[key] || key;
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.s === sec));
  if (EDIT.on) applyEditMode();
  setTimeout(glossify, 60);
}
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
route();
}
