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
  const bars = (g) => `<figure class="tbars"><b>${esc(g.t)}</b>${g.rows.map(([l, v]) => `<div class="tbr"><span class="tbl">${esc(l)}</span><span class="tbt">${v.map((x, i) => `<i style="width:${x}%;background:${BC[i % 4]}">${x}%</i>`).join("")}</span></div>`).join("")}<small>Share of the grant that vests in years 1, 2, 3 and 4.${g.src ? " " + esc(g.src) : ""}</small></figure>`;
  const block = (b) => `<div class="tblk"><h3>${esc(b.h)}</h3>${(b.p || []).map((x) => `<p>${x}</p>`).join("")}${b.ask ? `<p class="task"><b>Ask the room.</b> ${b.ask} ${show(`<h2>${esc(b.h)}</h2><p>${b.ask}</p>`)}</p>` : ""}${b.bars ? b.bars.map((g) => `${bars(g)}${show(`<h2>${esc(b.h)}</h2>${bars(g)}`)}`).join("") : ""}${b.pies ? `<div class="tpies">${b.pies.map((x) => `<div>${pie(x)}${show(`<h2>${esc(x.t)}</h2>${pie(x)}`)}</div>`).join("")}</div>${show(`<h2>${esc(b.h)}</h2><div class="tpies">${b.pies.map(pie).join("")}</div>`).replace("Show to class", "Show all charts")}` : ""}</div>`;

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
    },
    2: {
      frame: "<b>The theme: keep it simple.</b> Bernard asks for every creative idea at once: a Texas company, milestone vesting, non-standard terms. The lawyer’s job is to steer him to standard, boring documents and explain why in words he accepts, because every non-standard term costs money in diligence later. Your outline follows, in order. My suggested additions are marked <i>(suggested)</i>.",
      blocks: [
        { h: "Who is your client?",
          p: ["Company counsel, not the founders. Say so in the engagement letter, get a written conflict waiver, and tell each founder to get their own advice on the split and on personal tax. Bernard found the firm and may pay the first invoice; he is still not the client. This sets up every practice inbox."],
          ask: "Abigail asks you, privately, whether 38% is fair to her. What do you say?" },
        { h: "1. Where and what: Delaware, and C corp v. LLC",
          p: ["<b>State of incorporation.</b> Delaware: the case law, the Court of Chancery, investor familiarity. Bernard wants Texas. The data: DExit is real for public companies but not for startups. About 49 Delaware public companies proposed leaving from 2024 to March 2026 (Tesla, Roblox, Coinbase, Affirm, Tempus AI; a16z moved its own management company to Nevada), and Delaware’s share of IPOs fell to about 62% in 2025. But about 90% of venture-backed C corps still form in Delaware, and Delaware formed about 30% more corporations in 2025 than in 2024. Topical: the 2025 “DExit” debate (Tesla and others moving to Texas or Nevada) and Delaware’s SB 21 response, which rewrote § 144 into clear safe harbors for conflicted transactions: approval by disinterested directors or disinterested stockholders cleanses an interested-director deal, and a controlling stockholder deal needs only one of a special committee or a disinterested stockholder vote (a going-private deal still needs both). For venture: investor-directors in an insider down round now have a clearer path. The Delaware Supreme Court upheld SB 21 on Feb. 27, 2026. <i>(suggested)</i>",
              "<b>C corp v. LLC.</b> The main reason is capital: a venture company has to raise money to fund R&amp;D and lose money for years, and investors want a C corp. Also: QSBS applies only to C corp stock. Pass-through taxation is miserable for funds (K-1s, phantom income, UBTI and ECI for tax-exempt and foreign LPs). And employee equity is hard in an LLC (profits interests instead of options). If the founders already formed an LLC, cover converting it and the QSBS timing. <i>(suggested)</i>"],
          ask: "Why would a founder ever choose an LLC? When is that the right answer?",
          pies: [
            { t: "Startups: where C corps on Carta incorporate", s: [["Delaware", 90], ["Everywhere else", 10]], src: "Carta, Feb. 2025 (flat for five years)", url: "https://carta.com/data/linkedin-delaware-incorporation-90-percent-still/" },
            { t: "IPOs: state of incorporation, 2025", s: [["Delaware", 62], ["Nevada", 17], ["Texas", 4], ["Other", 17]], src: "Mondaq, DExit one year later (2026)", url: "https://www.mondaq.com/unitedstates/shareholders/1796938/dexit-one-year-later-an-assessment-of-sb21-the-continuing-pace-of-reincorporation-and-the-maturation-of-texas-as-a-corporate-domicile" }
          ] },
        { h: "The first cap table",
          p: ["Mostly Human AI at incorporation, matching the Cap table tool: Abigail 4,000,000 (38.1% fully diluted), Bernard 4,000,000 (38.1%), Charlie 1,500,000 (14.3%), and a 1,000,000-share pool (9.5%), of which 250,000 are promised to Dana (2.4%), leaving 750,000 (7.1%). Fully diluted total: 10,500,000.",
              "<b>The split.</b> Abigail built the prototype; Bernard is CEO and will raise the money; Charlie joined third and runs operations. Equal splits among the core founders are common. What usually justifies a difference: who came up with it and built it, who joined when, who is full time, and who is taking the most risk. Vesting does more work than the percentage.",
              "<b>Authorized v. issued.</b> The charter authorizes more shares than are issued (say 15,000,000 common). 9,500,000 are issued to founders, 1,000,000 are reserved for the plan, and the rest stay unissued for later. Raising the authorized number later needs a charter amendment, which means a stockholder vote.",
              "<b>Reserving the pool.</b> Done at formation by board and stockholder approval of the plan. It dilutes the founders now, which is cheaper than doing it in the Series A, where investors will insist the pool be topped up before their money comes in."],
          ask: "Charlie says he should have the same as the other two. Make his case, then make theirs." },
        { h: "2. Founder stock",
          p: ["Founder stock is bought at a nominal price at formation and paid for in cash or by assigning IP. Cover authorized versus issued shares, and reserving the option pool. <i>(suggested)</i>",
              "<b>Founder preferred</b> (sometimes called FF stock): founders get a class that can convert into the next round’s preferred. That lets them sell some in a secondary at the preferred price without resetting the 409A value of the common.",
              "The Delaware franchise tax trap: with 10 million authorized shares, the default method produces a bill for tens of thousands of dollars. The assumed par value capital method fixes it. Students remember this one. <i>(suggested)</i>"] },
        { h: "3. Vesting, 83(b) and acceleration",
          p: ["<b>Vesting schedules.</b> Four years with a one-year cliff is standard for founders and employees. Founders may get credit for time already worked. The company holds a repurchase right on unvested shares.",
              "<b>83(b).</b> The 30-day deadline. File it, keep proof and give the company a copy. There are no extensions and no fixes. <b>The numbers (slide 7):</b> Abigail pays $400 for 4,000,000 shares. Without the election, § 83(a) taxes each tranche as it vests: at illustrative 409A values of $0.25, $0.60, $1.00 and $1.50, that is $3.35M of ordinary income over four years, about $1.3M of tax on stock she can’t sell. With it, she is taxed at purchase on $400 minus the $400 she paid: zero. The risk of filing: if she leaves early, the unvested shares are bought back at cost and there is no refund of tax, which here is nothing.",
              "<b>Acceleration.</b> Single trigger (on a sale) versus double trigger (a sale plus termination without cause or resignation for good reason). Acquirers and investors dislike single trigger because it makes the team expensive to keep after a sale."],
          ask: "Charlie signed a template that vests everything “on the seed.” What does that do, and who is hurt by it?" },
        { h: "4. Transfer restrictions and the ROFR",
          p: ["Bylaw transfer restrictions and the company’s right of first refusal on founder stock. They matter now, to keep the cap table clean, and later, in Charlie’s secondary."] },
        { h: "5. IP: keep it simple",
          p: ["An invention and IP assignment from every founder, employee and contractor, covering what was built before formation too. Check prior employer agreements. In Colorado most non-competes are void under C.R.S. § 8-2-113, but invention assignment and confidentiality obligations to a former employer still apply. <i>(suggested)</i>"] },
        { h: "Also worth a few minutes (suggested)",
          p: ["<b>The paperwork.</b> Certificate of incorporation, bylaws, the initial board consent, stock purchase agreements and the cap table. Cheap to get right now, expensive to fix in diligence.",
              "<b>Issuing founder stock is a securities offering.</b> It needs an exemption (usually § 4(a)(2)), plus any state notice filing."] }
      ],
      notes: ["Your notes, as sent: state of incorporation, C corp v. LLC (main reason is need capital to invest in R&D and loss leading, but also QSBS, also pass-through is a pain, and employee equity is a pain for LLCs), founder stock, founder preferred, vesting schedules, 83(b), vesting acceleration (single trigger and double trigger), transfer restrictions and ROFR, and on IP it’s very simple: just IP assignment."]
    },
    3: {
      frame: "<b>The theme: simple, and standard.</b> The SAFE won because it is short and nobody negotiates it. Go through the post-money valuation-cap form live, then show what goes wrong when someone doesn’t use it (Marcus).",
      blocks: [
        { h: "1. Where the SAFE came from",
          p: ["<b>Before 2013:</b> convertible notes. Debt with interest, a maturity date and sometimes a security interest. When a note matured before a priced round, the investor could in theory demand repayment from a company with no money.",
              "<b>2013:</b> Carolynn Levy at Y Combinator writes the SAFE (simple agreement for future equity). It was pre-money: the cap was measured before the SAFE money came in, so nobody knew their percentage until the round.",
              "<b>2018:</b> YC moves to the post-money SAFE. The cap includes all SAFE money, so each holder’s percentage is fixed when they sign. YC no longer offers the pre-money form.",
              "<b>Today’s YC forms:</b> Valuation Cap, no Discount; Discount, no Valuation Cap; Uncapped MFN; and the Pro Rata Side Letter."],
          ask: "Why would an investor ever accept no interest and no maturity date?",
          pies: [
            { t: "SAFEs on Carta, Q2 2026", s: [["Post-money", 91], ["Pre-money", 9]], src: "Carta, Q2 2026", url: "https://carta.com/data/safe-valuation-caps-q2-2026/" },
            { t: "Post-money SAFEs, first half of 2026", s: [["Cap only", 73], ["Cap and discount", 21], ["Other", 6]], src: "Carta, H1 2026", url: "https://carta.com/data/safe-valuation-caps-q2-2026/" }
          ] },
        { h: "2. What a SAFE is",
          p: ["A right to receive stock later, usually in the next priced round. Not debt: no interest, no maturity, no repayment. If the company is sold first, the holder gets the greater of its money back or what it would get as if converted. If the company dissolves, SAFE holders are paid before common.",
              "<b>It is equity.</b> For tax, the SAFE is treated as equity, so the QSBS holding period can run from the SAFE date, not the conversion date. That is the common position; there is no IRS ruling on it, so say “the common position.”",
              "<b>It is simple.</b> A few pages. The only business term is the cap (and, rarely, a discount). That’s the point."] },
        { h: "3. The post-money valuation-cap SAFE, live",
          p: ["Go through the form on the screen: Purchase Amount, Post-Money Valuation Cap, Section 1 (Equity Financing, Liquidity Event, Dissolution), the definitions of Company Capitalization and Conversion Price.",
              "<b>Ruth:</b> $300K ÷ $8M post-money cap = 3.75%. That number doesn’t change when Marcus invests. <b>Stacking:</b> each new post-money SAFE dilutes the founders, not the earlier SAFEs.",
              "<b>Why post-money:</b> everyone knows what everyone owns on the day they sign. <b>Why take the form:</b> investors, lawyers and every later diligence reviewer already know it. Don’t modify it and don’t negotiate it. Changes go in a side letter, if anywhere."],
          ask: "Marcus sent his own pre-money form. What does that cost the company, even if the terms look the same?" },
        { h: "4. Who can buy: accredited investors",
          p: ["Rule 501(a), for individuals: income over $200K ($300K with a spouse) in each of the last two years, with the same expected this year; or net worth over $1M not counting the primary residence; or a Series 7, 65 or 82 license. Most entities qualify with $5M of assets.",
              "Seed rounds rely on Rule 506(b): accredited investors only in practice, no general solicitation, Form D within 15 days of the first sale, plus state notice filings. A non-accredited friend is the common problem."] }
      ]
    },
    4: {
      frame: "Employee incentives: how vesting works, the three instruments, then the part that actually gets negotiated, which is what happens when someone leaves.",
      blocks: [
        { h: "1. Vesting: the cliff, and back-weighting",
          p: ["<b>The standard.</b> Four years with a one-year cliff: nothing vests in the first year, 25% vests on the first anniversary, then the rest monthly (1/48 a month). The cliff protects the company from early hires who don’t work out walking away with equity.",
              "<b>Back-weighted vesting.</b> 10%, 20%, 30%, 40% over four years (Snap used this; Amazon’s is 5, 15, 40, 40). The pitch is retention: the biggest tranches come late. The cost: it is harder to recruit with, employees who leave early feel cheated, and it can backfire if the stock falls and the big late tranches are worth less. Some companies went the other way (front-loaded, 40/30/20/10) or to one-year grants with annual refreshers.",
              "<b>Founders versus employees.</b> Same four-year logic, but founders often get credit for time already served and negotiate acceleration (class 2). Employees get refresh grants instead."],
          bars: [{ t: "Three ways to vest a four-year grant", rows: [["Standard (1-year cliff, then monthly)", [25, 25, 25, 25]], ["Back-weighted", [10, 20, 30, 40]], ["Front-loaded", [40, 30, 20, 10]]] }],
          ask: "You are recruiting an engineer away from a big tech company. Would you offer back-weighted vesting? What would she say?" },
        { h: "2. ISO, NSO and RSU",
          p: ["<b>ISOs (incentive stock options, § 422).</b> Employees only. No regular tax at exercise, and capital gains on sale if the shares are held more than two years from grant and one year from exercise. The catches: the spread at exercise counts for AMT, there is a $100,000-a-year limit on ISOs first exercisable, and selling early is a disqualifying disposition that turns the gain into ordinary income (§ 421).",
              "<b>NSOs (nonqualified options).</b> Anyone, including advisors, directors and contractors. The spread at exercise is ordinary income, and the company withholds for employees. Simpler and more common than people think.",
              "<b>RSUs.</b> A promise to deliver shares later, with no exercise price. Taxed as income when the shares are delivered. At private companies they are usually <i>double trigger</i>: time vesting plus a liquidity event, so employees aren’t taxed on shares they can’t sell. Mostly a late-stage tool, used once the strike price is too high for options to be attractive.",
              "All three need the 409A: options must be granted at fair market value or they become deferred compensation with penalties."],
          ask: "Dana can have 250,000 ISOs or 25,000 RSUs. Which should she want, and what does it depend on?" },
        { h: "Worked examples: exercising, and ISO v. NSO",
          p: ["<b>The setup.</b> Dana has 40,000 options at a $1.00 strike, four-year vesting with a one-year cliff. Two years in, 20,000 are vested. The 409A value of common is now $5.00 (investors paid $15 for preferred). The shares can’t be sold yet. Rates are rough: about 40% on ordinary income (federal, Colorado and Medicare) and about 24% on long-term gains (20% plus the 3.8% net investment income tax), before state tax on the gain.",
              "<b>Step 1: she exercises the 20,000 vested options.</b>", `<table class="ttab"><tr><th></th><td>NSO</td><td>ISO</td></tr><tr><th>Cash to exercise (20,000 × $1)</th><td>$20,000</td><td>$20,000</td></tr><tr><th>Spread at exercise (20,000 × $4)</th><td>$80,000</td><td>$80,000</td></tr><tr><th>Tax at exercise</th><td>Ordinary income on $80,000: about $32,000, withheld</td><td>No regular tax. The $80,000 counts for AMT: anywhere from $0 to about $22,000</td></tr><tr><th>Cash out the door this year</th><td>About $52,000</td><td>$20,000 to $42,000</td></tr></table>`,
              "Either way she writes a $20,000 check for stock she can’t sell. With an NSO she also owes tax on paper gains, which is the real burden. With an ISO the AMT bill depends on her other income, and much of it can come back later as a credit.",
              "<b>Step 2: the company goes public and she sells at $25.</b> “Held long enough” means more than two years from grant and one year from exercise (§ 422(a)(1)). Selling earlier is a disqualifying disposition (§ 421(b)). The last column assumes she still held the shares for more than a year after exercise. If she sold within a year, the $400,000 would be short-term gain, taxed like ordinary income.", `<table class="ttab"><tr><th>Sale at $25 a share, years later</th><td>NSO</td><td>ISO, held long enough</td><td>ISO, sold too early</td></tr><tr><th>Taxed as ordinary income</th><td>$80,000 (already, at exercise)</td><td>$0</td><td>$80,000 (the spread at exercise)</td></tr><tr><th>Taxed as capital gain</th><td>$400,000 ($25 − $5)</td><td>$480,000 ($25 − $1)</td><td>$400,000</td></tr><tr><th>Rough total tax</th><td>About $128,000</td><td>About $115,000</td><td>About $128,000</td></tr></table>`,
              "<b>The lesson.</b> The ISO advantage is that the spread at exercise becomes capital gain instead of ordinary income. Here that’s $80,000 taxed at 24% instead of 40%, about $13,000. The bigger the spread when she exercises, the bigger the ISO advantage, and the bigger the AMT risk.",
              "<b>Two variations.</b> (1) <i>Exercise early.</i> At grant, the strike equals the 409A value, so the spread is zero. If the plan allows early exercise, Dana pays $40,000 for all 40,000 shares on day one, files an 83(b) within 30 days, owes no tax, and starts both holding-period clocks. The risk: she loses the $40,000 if the company fails. (2) <i>The 90-day trap.</i> If Dana is let go in year two, she has 90 days to find $20,000 plus the tax on the spread, or lose the options."],
          ask: "Dana has $25,000 in savings. Should she exercise now, wait, or exercise only some? What would you want to know first?" },
        { h: "3. Post-termination exercise periods",
          p: ["The standard: vested options must be exercised within <b>90 days</b> of leaving, or they are lost. For ISOs this tracks the tax rule: an ISO exercised more than three months after employment ends is taxed as an NSO (§ 422(a)(2)).",
              "Why it matters: at a $10B company the exercise cost plus the tax on the spread can be more than an employee has. Ninety days turns golden handcuffs into a forced choice: pay a large bill now or walk away from vested equity.",
              "What gets negotiated: an extended exercise period (one to ten years) in the plan or the offer letter, or as part of a separation agreement. Some companies offer it to everyone (a recruiting tool), others only to senior people or long-tenured staff.",
              "The lawyer’s checklist for an extension: the board or the plan administrator must approve it. An ISO that isn’t exercised within three months becomes an NSO. Check the 409A rules on modifying options and the option’s maximum term. And flag the accounting modification charge."],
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
