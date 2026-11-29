/* Teacher's notes. Shown only after the teacher password is entered (a light gate; the text is readable in the site's code). */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const C = ["#2b5f8a", "#d9d4c7", "#b5651d", "#5e8c61"];
  // pie: { t: title, s: [[label, pct], ...], src: source text, url }
  const PRES = [];
  const show = (html) => { PRES.push(html); return `<button type="button" class="tshow" data-show="${PRES.length - 1}">Show to class</button>`; };
  const pie = (p) => {
    let a = 0;
    const stops = p.s.map(([, v], i) => { const from = a; a += v; return `${C[i % C.length]} ${from}% ${a}%`; }).join(",");
    return `<figure class="tpie"><div class="tpd" style="background:conic-gradient(${stops})"></div><figcaption><b>${esc(p.t)}</b>${p.s.map(([l, v], i) => `<span><i style="background:${C[i % C.length]}"></i>${esc(l)}: ${v}%</span>`).join("")}<small>Source: ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.src)}</a>` : esc(p.src)}</small></figcaption></figure>`;
  };
  const block = (b) => `<div class="tblk"><h3>${esc(b.h)}</h3>${(b.p || []).map((x) => `<p>${x}</p>`).join("")}${b.ask ? `<p class="task"><b>Ask the room.</b> ${b.ask} ${show(`<h2>${esc(b.h)}</h2><p>${b.ask}</p>`)}</p>` : ""}${b.pies ? `<div class="tpies">${b.pies.map((x) => `<div>${pie(x)}${show(`<h2>${esc(x.t)}</h2>${pie(x)}`)}</div>`).join("")}</div>${show(`<h2>${esc(b.h)}</h2><div class="tpies">${b.pies.map(pie).join("")}</div>`).replace("Show to class", "Show all charts")}` : ""}</div>`;

  const N = {
    1: {
      frame: "Frame the first half as <b>lessons in venture</b>. Each lesson is one idea students should still remember in April.",
      blocks: [
        { h: "Lesson 1. Read it.",
          p: ["The first law of being a venture lawyer: you have to read the documents. Read it. Everyone wants the easy way around: the summary, the term sheet recap, the partner’s email. The lawyer who has actually read the charter is the one who catches the full ratchet on page 14.",
              "AI makes this harder, not easier. A summary is now free and instant, so the temptation to skip the reading is stronger than ever, and the summary is usually confident and sometimes wrong. Tie this to class 14 and to Bernard’s AI-drafted board consent."],
          ask: "Who has signed something they didn’t read? (Every terms of service counts.) What would it have cost if it mattered?" },
        { h: "Lesson 2. The power law, at every level.",
          p: ["Venture returns are not a bell curve. A few outcomes pay for everything, and that is true at three levels at once.",
              "<b>Deals.</b> Across Horsley Bridge’s funds since 1985, about 6% of investments, 4.5% of the dollars, produced about 60% of all returns. Great funds’ home runs averaged almost 70x.",
              "<b>VCs getting the top deals.</b> Since 2000, the top 10 firms in a given year captured roughly half of the venture gains (Cambridge Associates). The names in that top 10 change, which is the hope for new managers.",
              "<b>LPs into VC.</b> Of about 100 venture funds the Kauffman Foundation invested in over 20 years, only 20 beat the public markets by more than 3% a year, and 62 failed to beat them at all after fees. Picking the fund matters more than picking the asset class.",
              "<b>Capital goes to winners.</b> In 2025, half of all U.S. venture dollars went to 0.05% of the deals, and AI companies took 65% of deal value. In 2026 through Q3, one firm, a16z, raised about 22% of all U.S. venture fund dollars, and funds of $500M or more took 78% of the money while being 6% of the funds.",
              "Why lawyers care: the power law explains the documents. Pro rata rights, preferences, anti-dilution and the fight over allocation all exist because missing the one winner is the only mistake that really costs a VC money. Use the “What a $100M fund needs to return” scenario to show it."],
          pies: [
            { t: "Deals: share of all returns", s: [["Top 6% of investments", 60], ["The other 94%", 40]], src: "a16z on Horsley Bridge data, 1985 onward", url: "https://a16z.com/performance-data-and-the-babe-ruth-effect-in-venture-capital/" },
            { t: "VCs: share of a year’s gains", s: [["Top 10 firms", 50], ["Everyone else", 50]], src: "Cambridge Associates, top 100 deals per year since 2000", url: "https://publishedresearch.cambridgeassociates.com/?p=5212" },
            { t: "LPs: ~100 funds vs. public markets", s: [["Beat by more than 3% a year", 20], ["Beat by up to 3% a year", 18], ["Did not beat", 62]], src: "Kauffman Foundation, We Have Met the Enemy (2012)", url: "https://www.kauffman.org/reports/we-have-met-the-enemy-and-he-is-us/" },
            { t: "Capital: 2025 U.S. deal value", s: [["0.05% of deals", 50], ["The other 99.95%", 50]], src: "PitchBook-NVCA Venture Monitor, Q4 2025", url: "https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf" },
            { t: "Capital: 2025 U.S. deal value by sector", s: [["AI", 65], ["Everything else", 35]], src: "PitchBook-NVCA Venture Monitor, Q4 2025", url: "https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf" },
            { t: "Fundraising: U.S. VC funds, 2026 through Q3", s: [["a16z", 22], ["Every other firm", 78]], src: "Dealroom, citing NVCA data ($23.8B of $108.5B)", url: "https://dealroom.co/news/168642-a16z-raised-over-20-of-us-venture-money-this-year-and-contrary-s-kyle-ha/" }
          ] },
        { h: "Lesson 3. Venture is politics, philosophy and technology.",
          p: ["At the right altitude, venture is about where politics and philosophy meet technology. That is why VC values interesting people, and why the best investors read widely.",
              "<b>Thiel’s point: contrarianism.</b> “What important truth do very few people agree with you on?” A venture return requires being right when the consensus is wrong, because a consensus bet is already priced.",
              "<b>Collison’s point: be interesting.</b> His Tocqueville post argues that culture, more than law, explains why some places work. Mexico copied the U.S. constitution and got different results. Many countries have copied Delaware law, the SAFE and the NVCA forms without recreating Silicon Valley. So how much of venture is law, and how much is culture?",
              "Luckey (Anduril) is a natural turn to politics: defense tech went from untouchable in Silicon Valley to one of its hottest sectors, a change in culture and politics before it was a change in law."],
          ask: "Go around the room: what is something you think is true that most people don’t? Keep it to one sentence. It doubles as introductions." }
      ],
      notes: ["Your raw notes, as sent: power law in LP into VC, in VCs getting top deals, and in most capital going to winners, backed by data in pie charts; lessons in VC; VC is politics, philosophy and their intersection with technology; VC values interesting people; Thiel on contrarianism; Collison on being interesting; the number one rule of a VC lawyer is to read it, and AI makes reading harder."]
    }
  };

  const hypo = (h, i) => `<details class="thy"><summary><b>${i + 1}. ${esc(h.t)}</b></summary><p>${h.f}</p><p class="task"><b>Ask.</b> ${h.q}</p><p><b>Draw out.</b> ${h.a}</p>${show(`<h2>${esc(h.t)}</h2><p>${h.f}</p><p class="pq">${h.q}</p>`)}</details>`;
  const HASH = "839bfa11a1c2e7421c2d477afc9d2c644ed72c8d377620802d6600a40b1350b5";
  const ok = () => { try { return localStorage.getItem("vcl-teacher") === HASH; } catch (e) { return false; } };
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
    return `<div class="narrow"><h1>Teacher’s notes</h1><p class="quiet">Every class in one place. The same notes also appear at the top of each class page while you’re signed in. <a href="#" onclick="teacherLock();return false">Lock</a></p>
    <p class="tjump">${W.map((w) => `<a href="#tn-${w.n}">${w.n}</a>`).join(" ")}</p>
    ${W.map((w) => `<div id="tn-${w.n}" class="tclass"><h2><a href="#week-${w.n}">Class ${w.n} · ${esc(w.date)}</a>: ${esc(w.title)}</h2>${window.teacherNotes(w.n) || `<p class="quiet">No notes yet.</p>`}</div>`).join("")}</div>`;
  };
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
  if (ok()) { const nav = document.getElementById("nav"); if (nav) nav.insertAdjacentHTML("beforeend", `<a href="#teacher" data-s="teacher">Teacher</a>`); }
  window.teacherNotes = function (n) {
    if (!ok()) return "";
    const t = N[n] || { blocks: [] }, hy = (window.HYPOS || {})[n] || [];
    if (!N[n] && !hy.length) return "";
    return `<section class="teacher"><p class="tlab">Teacher’s notes</p>${t.frame ? `<p>${t.frame}</p>` : ""}${t.blocks.map(block).join("")}${hy.length ? `<h3>Hypotheticals <span class="sugg">draft, to review together</span></h3>${hy.map(hypo).join("")}` : ""}${t.notes ? `<details><summary>Your notes as sent</summary>${t.notes.map((x) => `<p class="quiet">${esc(x)}</p>`).join("")}</details>` : ""}</section>`;
  };
})();
