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
    1: {
      frame: "Lessons in venture: one idea each students will remember in April.",
      blocks: [
        { h: "Lesson 1. Read it.",
          b: ["The first law of a VC lawyer: read the documents",
              "Not the summary, not the recap, not the partner’s email",
              "The full ratchet is on page 14",
              "AI makes it harder: summaries are free, confident, sometimes wrong",
              "Ties to Class 14 and Bernard’s AI-drafted consent"],
          ask: "Who has signed something they didn’t read? (Every terms of service counts.) What would it have cost if it mattered?" },
        { h: "Lesson 2. The power law, at every level.",
          b: ["Not a bell curve: a few outcomes pay for everything",
              "<b>Deals:</b> ~6% of investments made ~60% of returns (Horsley Bridge)",
              "<b>VCs:</b> top 10 firms take ~half of a year’s gains",
              "<b>LPs:</b> of ~100 Kauffman funds, 20 beat public markets by 3%+; 62 didn’t beat them",
              "<b>Capital:</b> 2025, half of U.S. dollars to 0.05% of deals; AI 65%",
              "<b>Funds:</b> a16z ~22% of 2026 U.S. fund dollars",
              "Why lawyers care: pro rata, preferences, anti-dilution exist because missing the winner is the only costly mistake"],
          pies: [
            { t: "Deals: share of all returns", s: [["Top 6% of investments", 60], ["The other 94%", 40]], src: "a16z on Horsley Bridge data, 1985 onward", url: "https://a16z.com/performance-data-and-the-babe-ruth-effect-in-venture-capital/" },
            { t: "VCs: share of a year’s gains", s: [["Top 10 firms", 50], ["Everyone else", 50]], src: "Cambridge Associates, top 100 deals per year since 2000", url: "https://publishedresearch.cambridgeassociates.com/?p=5212" },
            { t: "LPs: ~100 funds vs. public markets", s: [["Beat by more than 3% a year", 20], ["Beat by up to 3% a year", 18], ["Did not beat", 62]], src: "Kauffman Foundation, We Have Met the Enemy (2012)", url: "https://www.kauffman.org/reports/we-have-met-the-enemy-and-he-is-us/" },
            { t: "Capital: 2025 U.S. deal value", s: [["0.05% of deals", 50], ["The other 99.95%", 50]], src: "PitchBook-NVCA Venture Monitor, Q4 2025", url: "https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf" },
            { t: "Capital: 2025 U.S. deal value by sector", s: [["AI", 65], ["Everything else", 35]], src: "PitchBook-NVCA Venture Monitor, Q4 2025", url: "https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf" },
            { t: "Fundraising: U.S. VC funds, 2026 through Q3", s: [["a16z", 22], ["Every other firm", 78]], src: "Dealroom, citing NVCA data ($23.8B of $108.5B)", url: "https://dealroom.co/news/168642-a16z-raised-over-20-of-us-venture-money-this-year-and-contrary-s-kyle-ha/" }
          ] },
        { h: "Lesson 3. Venture is politics, philosophy and technology.",
          b: ["Where politics and philosophy meet technology",
              "<b>Thiel:</b> contrarian and right; consensus is already priced",
              "<b>Collison:</b> culture more than law. Copied Delaware law, no Silicon Valley",
              "<b>Luckey:</b> defense went from untouchable to hot. Culture moved before law"],
          ask: "Go around the room: what is something you think is true that most people don’t? Keep it to one sentence. It doubles as introductions." }
      ],
      notes: ["Your raw notes, as sent: power law in LP into VC, in VCs getting top deals, and in most capital going to winners, backed by data in pie charts; lessons in VC; VC is politics, philosophy and their intersection with technology; VC values interesting people; Thiel on contrarianism; Collison on being interesting; the number one rule of a VC lawyer is to read it, and AI makes reading harder."]
    },
    2: {
      frame: "<b>Keep it simple.</b> Steer Bernard to standard, boring documents.",
      blocks: [
        { h: "Who is your client?",
          b: ["The company, not the founders",
              "Engagement letter says so",
              "Written conflict waiver",
              "Founders get their own advice on the split and tax",
              "Bernard found you and pays; still not the client",
              "One point of contact: the CEO"],
          ask: "Abigail asks you, privately, whether 38% is fair to her. What do you say?" },
        { h: "1. Where and what: Delaware, and C corp v. LLC",
          b: ["<b>Delaware:</b> case law, Chancery, investor familiarity",
              "Bernard wants Texas. DExit is real for public companies, not startups",
              "~90% of VC-backed C corps still form in Delaware",
              "SB 21 (2025): clearer § 144 safe harbors; upheld Feb. 2026",
              "<b>C corp, not LLC:</b> investors need it to fund years of losses",
              "QSBS: C corps only",
              "LLCs: K-1s, phantom income, UBTI/ECI for LPs; profits interests, not options",
              "Already an LLC? Convert; watch QSBS timing"],
          ask: "Why would a founder ever choose an LLC? When is that the right answer?",
          pies: [
            { t: "Startups: where C corps on Carta incorporate", s: [["Delaware", 90], ["Everywhere else", 10]], src: "Carta, Feb. 2025 (flat for five years)", url: "https://carta.com/data/linkedin-delaware-incorporation-90-percent-still/" },
            { t: "IPOs: state of incorporation, 2025", s: [["Delaware", 62], ["Nevada", 17], ["Texas", 4], ["Other", 17]], src: "Mondaq, DExit one year later (2026)", url: "https://www.mondaq.com/unitedstates/shareholders/1796938/dexit-one-year-later-an-assessment-of-sb21-the-continuing-pace-of-reincorporation-and-the-maturation-of-texas-as-a-corporate-domicile" }
          ] },
        { h: "The first cap table",
          b: ["Abigail 4M (38.1%), Bernard 4M (38.1%), Charlie 1.5M (14.3%)",
              "Pool 1M (9.5%): Dana 250K, 750K open; FD 10.5M",
              "<b>The split:</b> who built it, who joined when, full time, risk",
              "Equal splits are common; vesting does the real work",
              "<b>Authorized v. issued:</b> ~15M authorized, 9.5M issued, 1M reserved",
              "More authorized later = charter amendment, stockholder vote",
              "<b>Pool now:</b> cheaper than the Series A top-up"],
          ask: "Charlie says he should have the same as the other two. Make his case, then make theirs." },
        { h: "2. Founder stock",
          b: ["Nominal price at formation; cash or IP",
              "Founder preferred (FF): sell in a secondary without resetting the 409A",
              "Delaware franchise tax trap: use the assumed par value method"] },
        { h: "3. Vesting, 83(b) and acceleration",
          b: ["<b>Vesting:</b> 4 years, 1-year cliff; credit for time worked; repurchase at cost",
              "<b>83(b):</b> 30 days, no extensions; keep proof, give the company a copy",
              "Slide 9: $400 for 4M shares",
              "Without it: ~$3.35M ordinary income, ~$1.3M tax, stock she can’t sell",
              "With it: $0",
              "<b>Acceleration:</b> single (sale) v. double (sale + fired without cause)",
              "Buyers hate single trigger"],
          ask: "Charlie signed a template that vests everything “on the seed.” What does that do, and who is hurt by it?" },
        { h: "4. Transfer restrictions and the ROFR",
          b: ["Bylaw transfer limits + company ROFR",
              "Now: clean cap table. Later: Charlie’s secondary"] },
        { h: "5. IP: keep it simple",
          b: ["Every founder, employee and contractor assigns IP, including pre-formation work",
              "Check prior employer agreements",
              "Colorado voids most non-competes (C.R.S. § 8-2-113); assignment and confidentiality still bind",
              "Abigail and CU: bring in the IP colleague"] },
        { h: "Also worth a few minutes (suggested)",
          b: ["The paperwork: charter, bylaws, board consent, stock purchase agreements, cap table",
              "Founder stock is a securities offering: § 4(a)(2) plus state filings"] }
      ],
      notes: ["Your notes, as sent: state of incorporation, C corp v. LLC (main reason is need capital to invest in R&D and loss leading, but also QSBS, also pass-through is a pain, and employee equity is a pain for LLCs), founder stock, founder preferred, vesting schedules, 83(b), vesting acceleration (single trigger and double trigger), transfer restrictions and ROFR, and on IP it’s very simple: just IP assignment."]
    },
    3: {
      frame: "<b>Simple and standard.</b> Read the post-money cap form live; Marcus is the cautionary tale.",
      blocks: [
        { h: "1. Where the SAFE came from",
          b: ["<b>Before 2013:</b> convertible notes. Interest, maturity, repayment risk",
              "<b>2013:</b> YC’s SAFE (Carolynn Levy). Pre-money",
              "<b>2018:</b> post-money SAFE. Percentage fixed at signing",
              "<b>Today:</b> cap, no discount · discount, no cap · uncapped MFN · pro rata side letter"],
          ask: "Why would an investor ever accept no interest and no maturity date?",
          pies: [
            { t: "SAFEs on Carta, Q2 2026", s: [["Post-money", 91], ["Pre-money", 9]], src: "Carta, Q2 2026", url: "https://carta.com/data/safe-valuation-caps-q2-2026/" },
            { t: "Post-money SAFEs, first half of 2026", s: [["Cap only", 73], ["Cap and discount", 21], ["Other", 6]], src: "Carta, H1 2026", url: "https://carta.com/data/safe-valuation-caps-q2-2026/" }
          ] },
        { h: "2. What a SAFE is",
          b: ["Right to stock in the next priced round",
              "Not debt: no interest, no maturity, no repayment",
              "Sale first: greater of money back or as-converted",
              "Dissolution: paid before common",
              "<b>Equity:</b> QSBS from the SAFE date (common position; no IRS ruling)",
              "<b>Simple:</b> one number, the cap"] },
        { h: "3. The post-money valuation-cap SAFE, live",
          b: ["On screen: Purchase Amount, cap, Section 1 events, Company Capitalization",
              "Ruth: $300K ÷ $8M = 3.75%, fixed",
              "Stacking dilutes the founders, not earlier SAFEs",
              "Post-money: everyone knows what they own",
              "Take the form. Don’t edit, don’t negotiate. Side letter if anything"],
          ask: "Marcus sent his own pre-money form. What does that cost the company, even if the terms look the same?" },
        { h: "4. Who can buy: accredited investors",
          b: ["$200K income ($300K joint), two years",
              "$1M net worth, not counting the home",
              "Series 7, 65, 82; most entities with $5M",
              "Rule 506(b): no general solicitation",
              "Form D within 15 days; state notice filings",
              "Watch for the non-accredited friend"] }
      ]
    },
    4: {
      frame: "Vesting, the three instruments, then what happens when someone leaves.",
      blocks: [
        { h: "1. Vesting: the cliff, and back-weighting",
          b: ["<b>Standard:</b> 4 years, 1-year cliff, then monthly",
              "Cliff: bad hires don’t walk with equity",
              "<b>Back-weighted:</b> 10/20/30/40 (Snap); Amazon 5/15/40/40",
              "Retention, but harder to recruit; can backfire if the stock falls",
              "<b>Founders:</b> credit for time, acceleration. <b>Employees:</b> refreshers"],
          bars: [{ t: "Three ways to vest a four-year grant", rows: [["Standard (1-year cliff, then monthly)", [25, 25, 25, 25]], ["Back-weighted", [10, 20, 30, 40]], ["Front-loaded", [40, 30, 20, 10]]] }],
          ask: "You are recruiting an engineer away from a big tech company. Would you offer back-weighted vesting? What would she say?" },
        { h: "2. ISO, NSO and RSU",
          b: ["<b>ISO:</b> employees only; no regular tax at exercise; AMT; $100K limit",
              "ISO holding: 2 years from grant, 1 year from exercise; else disqualifying",
              "<b>NSO:</b> anyone; spread at exercise is ordinary income",
              "<b>RSU:</b> no strike; taxed at delivery; double trigger at private companies; late stage",
              "<b>409A:</b> grant at fair market value or face penalties"],
          ask: "Dana can have 250,000 ISOs or 25,000 RSUs. Which should she want, and what does it depend on?" },
        { h: "Worked examples: exercising, and ISO v. NSO",
          b: ["<b>Setup:</b> Dana, 40,000 options at $1; 20,000 vested; 409A $5; can’t sell",
              "Rough rates: ~40% ordinary, ~24% long-term gains",
              "<b>Step 1: exercise 20,000</b>",
              `<table class="ttab"><tr><th></th><td>NSO</td><td>ISO</td></tr><tr><th>Cash to exercise (20,000 × $1)</th><td>$20,000</td><td>$20,000</td></tr><tr><th>Spread at exercise (20,000 × $4)</th><td>$80,000</td><td>$80,000</td></tr><tr><th>Tax at exercise</th><td>Ordinary income on $80,000: about $32,000, withheld</td><td>No regular tax. The $80,000 counts for AMT: anywhere from $0 to about $22,000</td></tr><tr><th>Cash out the door this year</th><td>About $52,000</td><td>$20,000 to $42,000</td></tr></table>`,
              "Either way: $20K check for stock she can’t sell",
              "<b>Step 2: IPO, sells at $25</b>",
              `<table class="ttab"><tr><th>Sale at $25 a share, years later</th><td>NSO</td><td>ISO, held long enough</td><td>ISO, sold too early</td></tr><tr><th>Taxed as ordinary income</th><td>$80,000 (already, at exercise)</td><td>$0</td><td>$80,000 (the spread at exercise)</td></tr><tr><th>Taxed as capital gain</th><td>$400,000 ($25 − $5)</td><td>$480,000 ($25 − $1)</td><td>$400,000</td></tr><tr><th>Rough total tax</th><td>About $128,000</td><td>About $115,000</td><td>About $128,000</td></tr></table>`,
              "<b>Lesson:</b> ISO turns the $80K spread into capital gain, ~$13K saved",
              "Bigger spread = bigger ISO edge and bigger AMT risk",
              "<b>Early exercise:</b> $40K on day one, 83(b), no tax, clocks start",
              "<b>90-day trap:</b> let go in year two, find $20K + tax in 90 days"],
          ask: "Dana has $25,000 in savings. Should she exercise now, wait, or exercise only some? What would you want to know first?" },
        { h: "3. Post-termination exercise periods",
          b: ["Standard: 90 days after leaving, or lose vested options",
              "ISOs exercised after 3 months are taxed as NSOs (§ 422(a)(2))",
              "At a $10B company the exercise plus tax can exceed savings",
              "Negotiated: 1 to 10 years in the plan, offer letter or separation",
              "<b>Checklist:</b> board approval · ISO becomes NSO · 409A modification · max term · accounting charge"],
          ask: "Eli is being let go after four years with 200,000 vested options. He asks for five years to exercise instead of 90 days. What do you tell the board, and what does Eli give in return?" }
      ],
      notes: ["Your notes, as sent: cover ISO, NSO, RSU, and post-termination exercise periods, which come up often in terminations and negotiations. Vesting, the one-year cliff, and back-weighted vesting such as 10, 20, 30, 40% over four years."]
    }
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
    return `<section class="teacher"><p class="tlab">Teacher’s notes</p>${pl ? runShow(pl) : ""}${t.frame ? `<p>${t.frame}</p>` : ""}${t.blocks.map(block).join("")}${hy.length ? `<h3>Hypotheticals <span class="sugg">draft, to review together</span></h3>${hy.map(hypo).join("")}` : ""}${t.notes ? `<details><summary>Your notes as sent</summary>${t.notes.map((x) => `<p class="quiet">${esc(x)}</p>`).join("")}</details>` : ""}</section>`;
  };
})();
