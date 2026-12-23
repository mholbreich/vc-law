/* Teacher's notes. Shown only after the teacher password is entered (a light gate; the text is readable in the site's code). */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const C = ["#467DFF", "#A9B0B2", "#EA342A", "#303A3E"];
  // pie: { t: title, s: [[label, pct], ...], src: source text, url }
  const PRES = [];
  const show = (html) => { PRES.push(html); return `<button type="button" class="tshow" data-show="${PRES.length - 1}">Show to class</button>`; };
  const pie = (p) => {
    let a = 0;
    const stops = p.s.map(([, v], i) => { const from = a; a += v; return `${C[i % C.length]} ${from}% ${a}%`; }).join(",");
    return `<figure class="tpie"><div class="tpd" style="background:conic-gradient(${stops})"></div><figcaption><b>${esc(p.t)}</b>${p.s.map(([l, v], i) => `<span><i style="background:${C[i % C.length]}"></i>${esc(l)}: ${v}%</span>`).join("")}<small>Source: ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.src)}</a>` : esc(p.src)}</small></figcaption></figure>`;
  };
  const BC = ["#467DFF", "#EA342A", "#A9B0B2", "#303A3E"];
  const bars = (g) => `<figure class="tbars"><b>${esc(g.t)}</b>${g.rows.map(([l, v]) => `<div class="tbr"><span class="tbl">${esc(l)}</span><span class="tbt">${v.map((x, i) => `<i style="width:${x}%;background:${BC[i % 4]};color:${["#19285C", "#450A10", "#303A3E", "#A9B0B2"][i % 4]}">${x}%</i>`).join("")}</span></div>`).join("")}<small>Share of the grant that vests in years 1, 2, 3 and 4.${g.src ? " " + esc(g.src) : ""}</small></figure>`;
  const block = (b) => `<div class="tblk"><h3>${esc(b.h)}</h3>${(b.p || []).map((x) => `<p>${x}</p>`).join("")}${b.b ? `<ul class="tbul">${b.b.map((x) => /^<table/.test(x) ? `</ul>${x}<ul class="tbul">` : `<li>${x}</li>`).join("")}</ul>` : ""}${b.ask ? `<p class="task"><b>Ask the room.</b> ${b.ask} ${show(`<h2>${esc(b.h)}</h2><p>${b.ask}</p>`)}</p>` : ""}${b.bars ? b.bars.map((g) => `${bars(g)}${show(`<h2>${esc(b.h)}</h2>${bars(g)}`)}`).join("") : ""}${b.pies ? `<div class="tpies">${b.pies.map((x) => `<div>${pie(x)}${show(`<h2>${esc(x.t)}</h2>${pie(x)}`)}</div>`).join("")}</div>${show(`<h2>${esc(b.h)}</h2><div class="tpies">${b.pies.map(pie).join("")}</div>`).replace("Show to class", "Show all charts")}` : ""}</div>`;

  const N = {
    1: { frame: "Venture as a life choice, then how venture works, then four laws.", big: ["Values and life choices: know what you’re optimizing for", "Show me the incentive: who gets paid what", "Venture is a kind of business and a kind of capital", "The ecosystem: young, social, give-first; herd v. contrarian", "Four laws: power law, access, be interesting, give first", "Read it: the VC lawyer’s first rule"],
      notes: ["Your raw notes, as sent: power law in LP into VC, in VCs getting top deals, and in most capital going to winners, backed by data in pie charts; lessons in VC; VC is politics, philosophy and their intersection with technology; VC values interesting people; Thiel on contrarianism; Collison on being interesting; the number one rule of a VC lawyer is to read it, and AI makes reading harder."] },
    2: { frame: "Keep it simple. Steer Bernard to standard documents.", big: ["You represent the company; the CEO is your contact", "Delaware C corp", "The first cap table, the pool, and the board", "Founder stock: nominal price, 4-year vesting, 1-year cliff", "83(b): 30 days", "Double trigger, not single", "IP assignment from everyone"],
      notes: ["Your notes, as sent: state of incorporation, C corp v. LLC (main reason is need capital to invest in R&D and loss leading, but also QSBS, also pass-through is a pain, and employee equity is a pain for LLCs), founder stock, founder preferred, vesting schedules, 83(b), vesting acceleration (single trigger and double trigger), transfer restrictions and ROFR, and on IP it’s very simple: just IP assignment."] },
    3: { frame: "Simple and standard: take the post-money form.", big: ["What a SAFE is: money now, price later", "Pre-money + new money = post-money", "Pre-money SAFE (2013) v. post-money SAFE (2018): new SAFEs dilute the founders", "The cap: amount ÷ cap = what you own", "Dilution: a smaller slice of a bigger pie (100% → 80% → 64%)", "Dilution is fine if the pie grows; the bad kind: low cap, down round, too much raised", "A $1B sale: 10% is $100M, 3% is $30M", "Pro rata: buy your share of the next round to stay at 5% (else 4%)", "Valuation and dilution: who pays for each SAFE", "Rolling closes: each SAFE signs and funds on its own", "Take the form; discount, MFN, pro rata", "Accredited investors; 506(b) v. 506(c)"] },
    4: { frame: "Equity for the first hires, and what happens when they leave.", big: ["Fully diluted: what 1% means", "Vesting and the cliff", "The 409A: refresh after every round", "ISO v. NSO: advisors get NSOs", "Exercising early for QSBS: the window and the cost", "The 90-day window and Rule 701"],
      notes: ["Your notes, as sent: cover ISO, NSO, RSU, and post-termination exercise periods, which come up often in terminations and negotiations. Vesting, the one-year cliff, and back-weighted vesting such as 10, 20, 30, 40% over four years."] },
    5: { frame: "Walk the NVCA term sheet top to bottom. Each bracket is a negotiation.", big: ["Preferred v. common: investors buy preferred, paid first", "Four economic features: preference, conversion, anti-dilution, dividends", "Two pages; the detail lives in the charter", "Binding now: exclusivity (45 days) and confidentiality", "A first close, then later closes on the same terms", "SAFEs inside or outside the round, and in or out of the pre-money", "Pre v. post: founders, options, new pool and SAFEs make the pre-money; the round adds the rest", "The pool: size it to a hiring plan", "Hold 1x non-participating; the pref stack; debt converts (except ordinary-course bank debt); senior v. pari passu", "Participating takes its money back, then its share: at a $100M sale, $36M v. $20M; a cap ends the double dip", "Deemed liquidation; earnouts and escrow", "Non-cumulative dividends; weighted average; low IPO threshold; no redemption", "Cap the fees; know what you’ll trade"] },
    6: { frame: "First ask which body is deciding: the board or the stockholders. Then ask who can say no.", big: ["The stockholders own it; the board runs it (§ 141(a))", "Stockholders vote on directors, the charter, and the end of the company", "Murky in venture: founders and investors sit on both sides", "Two hats: a director’s duty runs to the company; a stockholder can generally vote its own interest", "On paper: a vote, unanimous written consents, the books. In reality: settled before the meeting", "2-2-1: the independent breaks the tie; agree on a name before closing", "Then-serving CEO: the seat follows the job. A named founder keeps the seat after losing the job", "Kestrel’s sheet says “initially the CEO and the CTO”: it doesn’t say Bernard must leave the board", "The point of protective provisions: protect the preferred’s economic rights. The tool is a stockholder veto. Walk the NVCA list, 1 to 9, and ask which right each one protects", "Operating vetoes (no. 10) are bracketed: strike them, or set dollar floors", "The preferred votes as one class. No series-by-series votes"],
      blocks: [
        { h: "Is a new senior series adverse treatment? No.", p: ["Layering a new senior series on the stack doesn’t trigger a separate class or series vote under § 242(b)(2). A share’s relative position in the capital structure isn’t one of its special rights. <i>Hartford Accident &amp; Indemnity Co. v. W.S. Dickey Clay Mfg. Co.</i>, 24 A.2d 315 (Del. 1942), followed in <i>In re Fox Corp./Snap Inc. Section 242 Litigation</i> (Del. Jan. 17, 2024). A footnote in the NVCA charter says the same, and that is why § 3.3.4 lists senior stock separately.", "The limit: a charter can promise more. Read the existing one before you say no vote is needed."] },
        { h: "Slides 10 and 11 come from practice", p: ["Boards in reality and managing the board are drafted from common practice, not from a source. Replace them with your own experience."] },
        { h: "If Moelis comes up", p: ["The Delaware Supreme Court reversed the Chancery decisions on January 20, 2026. It ruled on laches (the challenge came too late) and didn’t decide whether the agreement violated § 141(a)."] }
      ] }
  };


  const hypo = (h, i) => `<details class="thy"><summary><b>${i + 1}. ${esc(h.t)}</b></summary><p>${h.f}</p><p class="task"><b>Ask.</b> ${h.q}</p><p><b>Draw out.</b> ${h.a}</p>${show(`<h2>${esc(h.t)}</h2><p>${h.f}</p><p class="pq">${h.q}</p>`)}</details>`;
  const HASH = "839bfa11a1c2e7421c2d477afc9d2c644ed72c8d377620802d6600a40b1350b5";
  // Matthew's private Claude copy (anywhere but the public GitHub site) opens without the password.
  const PRIVATE = /^https?:$/.test(location.protocol) && !/github\.io$/.test(location.hostname);
  window.teacherPrivate = PRIVATE;
  const ok = () => { if (PRIVATE) return true; try { return localStorage.getItem("vcl-teacher") === HASH; } catch (e) { return false; } };
  window.teacherUnlock = async function (pw) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw.trim()));
    const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    if (hex !== HASH) return false;
    try { localStorage.setItem("vcl-teacher", HASH); } catch (e) {}
    location.reload(); return true;
  };
  window.teacherOn = ok;
  window.teacherLock = function () { try { localStorage.removeItem("vcl-teacher"); } catch (e) {} location.reload(); };
  const form = `<form class="tform" onsubmit="event.preventDefault();const f=this;teacherUnlock(f.pw.value).then((r)=>{if(!r)f.querySelector('.terr').textContent='That password didn’t work.';});"><input type="password" name="pw" aria-label="Password" placeholder="Password" autocomplete="current-password"> <button type="submit">Open</button> <span class="terr quiet"></span></form>`;
  window.teacherPage = function () {
    if (!ok()) return `<div class="narrow"><h1>Teacher</h1><p>Teacher’s notes for each class. Enter the password.</p>${form}</div>`;
    const W = window.WEEKS || [];
    const SL = window.SLIDES || {}, PL = window.PLANS || {};
    return `<div class="narrow gwide"><h1>Teaching materials</h1><p class="sub">Every class: the timed plan, slides, notes and hypotheticals. Pick a class.${PRIVATE ? "" : ` <a href="#" onclick="teacherLock();return false">Lock</a>`}</p>
    <div class="tgrid">${W.map((w) => `<a class="tcl" href="#teacher" onclick="document.getElementById('tn-${w.n}').scrollIntoView({behavior:'smooth'});return false"><span class="tcd">${esc(w.date)}</span><span class="tcn">Class ${w.n}</span><b>${esc(w.title)}</b><span class="tch">${PL[w.n] ? `<i>Plan</i>` : ""}${(SL[w.n] || []).length ? `<i class="s">Slides</i>` : ""}${(window.INBOX || {})[w.n] ? `<i>Inbox</i>` : ""}</span></a>`).join("")}</div>
    ${W.map((w) => `<div id="tn-${w.n}" class="tclass"><h2><a href="#week-${w.n}">Class ${w.n} · ${esc(w.date)}</a>: ${esc(w.title)}</h2>${(SL[w.n] || []).length || (window.INBOX || {})[w.n] ? `<p class="tlinks">${(SL[w.n] || []).map(([t, u]) => `<a class="btn" href="${esc(u)}">Slides: ${esc(t)} →</a>`).join("")}${(window.INBOX || {})[w.n] ? `<a class="btn ibbtn" href="#inbox-${w.n}">Practice inbox and model answers →</a>` : ""}<a class="ghost" href="#teacher" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">↑ All classes</a></p>` : ""}${window.teacherNotes(w.n) || `<p class="quiet">No notes yet.</p>`}</div>`).join("")}</div>`;
  };
  document.addEventListener("click", (e) => {
    const pb = e.target.closest && e.target.closest(".trprint"); if (!pb) return;
    e.preventDefault();
    const run = pb.closest(".trun"), box = pb.closest(".tclass"), h = box ? box.querySelector("h2") : document.querySelector("main h1");
    const c = run.cloneNode(true); c.querySelectorAll(".trprint").forEach((x) => x.remove());
    const w = window.open("", "_blank"); if (!w) return;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Run of show</title><style>
      body{font-family:"Hanken Grotesk",Helvetica,Arial,sans-serif;color:#10110F;margin:28px;font-size:12pt}
      h1{font-family:Georgia,serif;font-weight:500;font-size:20pt;margin:0 0 4px}h3{font-size:11pt;font-weight:500;color:#303A3E;margin:0 0 14px}h3 span{margin-left:8px}
      ol{list-style:none;margin:0;padding:0}ol>li{display:grid;grid-template-columns:60px 54px 1fr;gap:10px;padding:7px 0;border-top:1px solid #ccc;break-inside:avoid}
      .tt0{font-family:Georgia,serif;font-size:13pt}.tm{color:#303A3E;font-size:10pt}b{font-size:12.5pt}ul{margin:3px 0 0;padding-left:18px}ul li{margin:1px 0}
      .brk,.gst{background:#EFEFEC}.tnote{margin-top:12px;font-size:10pt;color:#303A3E}</style></head><body><h1>${h ? h.textContent : ""}</h1>${c.innerHTML}<script>onload=()=>print()<\/script></body></html>`);
    w.document.close();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-show]");
    if (b) {
      e.preventDefault();
      const d = document.createElement("div"); d.className = "tpres"; d.tabIndex = -1;
      d.innerHTML = `<button type="button" class="tpx" aria-label="Close">×</button><div class="tpin">${PRES[+b.dataset.show]}</div>`;
      document.body.appendChild(d); d.focus();
      if (d.requestFullscreen) d.requestFullscreen().catch(() => {});
      return;
    }
    if (e.target.closest && (e.target.closest(".tpx") || e.target.classList.contains("tpres"))) closeP();
  });
  const closeP = () => { const d = document.querySelector(".tpres"); if (!d) return; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); d.remove(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeP(); });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) { const d = document.querySelector(".tpres"); if (d) d.remove(); } });
  if (ok()) { const nav = document.getElementById("nav"); if (nav) nav.insertAdjacentHTML(PRIVATE ? "afterbegin" : "beforeend", `<a href="#teacher" data-s="teacher">${PRIVATE ? "Teaching" : "Teacher"}</a>`); }
  const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")}`; };
  const runShow = (pl) => { let at = 16 * 60 + 30; const total = pl.rows.reduce((a, r) => a + r[0], 0);
    return `<div class="trun"><h3>Run of show <span>4:30 to ${clock(16 * 60 + 30 + total)} pm · ${total} minutes <button type="button" class="trprint">Print</button></span></h3><ol>${pl.rows.map(([m, what, how]) => { const s = at; at += m;
      return `<li class="${/^Break/.test(what) ? "brk" : /^Guest/.test(what) ? "gst" : ""}"><span class="tt0">${clock(s)}</span><span class="tm">${m} min</span><div><b>${esc(what)}</b>${Array.isArray(how) ? (how.length ? `<ul>${how.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "") : how ? `<p>${esc(how)}</p>` : ""}</div></li>`; }).join("")}</ol>${pl.note ? `<p class="tnote">${esc(pl.note)}</p>` : ""}</div>`; };
  window.teacherNotes = function (n) {
    if (!ok()) return "";
    const t = N[n] || { blocks: [] }, hy = (window.HYPOS || {})[n] || [], pl = (window.PLANS || {})[n];
    if (!N[n] && !hy.length && !pl) return "";
    return `<section class="teacher"><p class="tlab">Teacher’s notes</p>${pl ? runShow(pl) : ""}${t.frame ? `<p><b>${t.frame}</b></p>` : ""}${t.big ? `<ul class="tbul">${t.big.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${(t.blocks || []).map(block).join("")}${hy.length ? `<h3>Hypotheticals <span class="sugg">draft, to review together</span></h3>${hy.map(hypo).join("")}` : ""}${t.notes ? `<details><summary>Your notes as sent</summary>${t.notes.map((x) => `<p class="quiet">${esc(x)}</p>`).join("")}</details>` : ""}</section>`;
  };
})();
