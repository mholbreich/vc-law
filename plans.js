/* Run of show for each class: [minutes, what, how]. Classes run 4:30 to 7:00 pm (150 minutes).
   Clock times are worked out from the minutes, so change a number and the rest shift.
   Shown only in the teacher's notes. */
window.PLANS = {
  1: { note: "Your outline from the call ran about 2 hours 45 minutes. To fit 2 hours 30 minutes, the values exercise is 20 minutes and the course overview is 10. If intros run long, cut the ecosystem segment to 5 minutes; it comes back in Class 8. The practice inbox gets 10 minutes, taken from intros and the close.",
    rows: [
      [12, "Welcome and intros", ["30 seconds each; you go first", "Name and year · next summer · interest in VC · one hope for the course"]],
      [15, "Values card sort", ["Groups of four, on the site (#values)", "Pick five, cut to three", "Where did you agree? What was hardest to cut?"]],
      [5, "The class’s values, on the screen", ["Project #values-results", "What surprises you? Where would founders, VCs, lawyers land?"]],
      [5, "Life choices", ["Firm or company · salary or equity · Denver or the coasts", "Know what you are optimizing for"]],
      [15, "What venture capital is, and how people make money", ["Definition slide: a kind of business and a kind of capital", "Long illiquid wait, no big cash obligations, so not bank debt", "AI is changing the business side", "Munger: show me the incentive", "Who gets paid: fees, carry, equity, legal fees"]],
      [10, "The ecosystem", ["Young, informal, give-first", "Herd v. contrarian", "Thiel’s question: two or three students"]],
      [10, "Break", []],
      [30, "Four laws of venture", ["1. The power law (deck)", "2. Access: brand and community", "3. Be interesting", "4. Give first", "About 7 minutes each, one story apiece"]],
      [20, "What a VC lawyer does", ["Formations, financings, funds, late-night signings", "Your path; what you wish you’d known"]],
      [10, "Practice inbox: Bernard's family office offer", ["Show how the inbox works", "Bernard: $2M for 40%, and the uncle’s loan", "Five minutes to draft, then the model"]],
      [10, "How the course works", ["The case, the inbox, the tools", "Guests and dinners", "Grading"]],
      [8, "Close and next week", ["Next week: Erick Rabin, formation", "Read chapter 1", "Dinner picks on the site"]]
    ] },
  2: { note: "55 minutes of teaching, then 25 in the inbox, before Erick arrives at 6:00. Most of the teaching goes to the first cap table and founder stock basics. Tax waits for Class 9 except the 83(b) and a QSBS teaser. IP is just “get it signed.” The three hypotheticals below are spares if a segment runs short.",
    rows: [
      [5, "Open: who is your client?", ["Cold call: your first three questions?", "You represent the company, not the founders", "Engagement letter; work through the CEO (slide 3)"]],
      [5, "The case: “Paper”", ["What did the founders get wrong before calling you?"]],
      [5, "Where and what: Delaware C corp or LLC", ["Delaware C corp, not Texas, not an LLC (slide 4)", "QSBS teaser: C corps only"]],
      [10, "The first cap table", ["Slide 5, then the Cap table tool", "4M / 4M / 1.5M: what justifies it?", "Pool: 1M reserved, 250K to Dana", "Authorized v. issued", "Slide 6: the board, all three founders"]],
      [20, "Founder stock basics", ["What founders pay: a fraction of a cent", "Founder preferred, in one line", "Vesting: 4 years, 1-year cliff; buyback at cost", "Transfer limits and ROFR", "Single v. double trigger", "Custom terms and where they go wrong"]],
      [5, "83(b): the numbers", ["Slide 9: $400 for 4M shares", "Without it: ~$3.35M income, ~$1.3M tax", "With it: $0. 30 days, no extensions"]],
      [5, "IP: get it signed", ["Every founder signs an invention assignment", "Abigail and CU: call the IP colleague", "Dana: IP before equity"]],
      [25, "Practice inbox", ["Noah: what gets decided at formation", "Bernard: milestones, Texas, the 83(b)", "Abigail: don’t reply, call Bernard", "Dana: IP before equity", "Stop at 5:50; the rest is homework"]],
      [10, "Break", []],
      [55, "Guest: Erick Rabin", ["Erick Rabin, GCVC and Bilt", "What founders get wrong at formation", "The vesting fight he sees most", "Open to the room after ~25 minutes"]],
      [5, "Close and next week", ["Next week: SAFEs", "Read chapter 2 and the YC SAFE guide", "Dinner with Erick, 7:30"]]
    ] },
  3: { note: "Niko Woischnik speaks from 6:00 to 6:55. Dinner is at 7:30. Focus on the post-money valuation-cap SAFE. Students read it before class and you go through it live. The message all class: the SAFE is simple, so take the standard form and don’t negotiate it.",
    rows: [
      [5, "Open", ["Who has signed or seen a SAFE?", "Angels on MFN SAFEs; Marcus lowballs"]],
      [10, "Where the SAFE came from, and today’s forms", ["Convertible notes before 2013", "YC’s SAFE, 2013 (pre-money)", "Post-money SAFE, 2018", "Today: cap, discount, MFN; pro rata side letter", "Data: 91% post-money; 73% cap only"]],
      [10, "What a SAFE is", ["Pre-money + new money = post-money", "Pre-money v. post-money SAFE", "A right to future stock", "Not debt: no interest, no maturity", "Equity: QSBS from the SAFE date", "Simple: one number, the cap"]],
      [15, "The post-money valuation-cap SAFE, live", ["Read the form on the screen", "Purchase amount, cap, the three events", "$20M ÷ $100M = 20%", "Valuation: $1M at a $20M v. $100M cap", "Dilution: 100% → 80% → 64%; fine if the pie grows", "Pro rata: 5% stays 5% only if you buy in", "Each new SAFE dilutes the founders", "SAFEs tool: “SAFEs, then a Seed”"]],
      [5, "Why post-money, and why you take the form", ["Rolling closes: each SAFE on its own", "Everyone knows what everyone owns", "Take the form; don’t edit, don’t negotiate", "Marcus’s options on top: walk away"]],
      [10, "Who can buy: accredited investors", ["Rule 501(a): $200K / $300K income, $1M net worth", "Series 7, 65, 82; entities with $5M", "506(b); Form D in 15 days", "The friend who isn’t accredited"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: two SAFEs, two caps; the friend who isn’t accredited; the side letter that ate the round"]],
      [10, "Break", []],
      [55, "Guest: Niko Woischnik (Allocator One)", ["Angel investing: how he picks seed deals", "Allocator One: backing new fund managers, where LPs and GPs meet", "Tech Open Air and the Berlin ecosystem"]],
      [5, "Close and next week", ["Next week: employee equity", "Read chapter 3 and Kupor 103–106", "Dinner at 7:30"]]
    ] },
  4: { rows: [
      [5, "Open", ["What would you want to know before taking options?"]],
      [5, "The case: “The first hires”", ["Dana, Eli and Farah"]],
      [10, "Fully diluted: what “1%” really means", ["Counts everything that could be stock", "1% of outstanding v. fully diluted", "Which number did Dana’s offer use?", "Cap table tool: Fully diluted column"]],
      [15, "Vesting, the cliff and back-weighting", ["4 years, 1-year cliff", "Back-weighting", "Who has had equity?"]],
      [10, "The 409A, ISO v. NSO, and QSBS", ["The 409A: what it is, the safe harbor, refresh after a round", "ISO v. NSO: advisors get NSOs", "Exercising early for QSBS: the window and the cost", "Tax tool: two scenarios"]],
      [10, "Leaving: post-termination exercise periods", ["The 90-day window", "Why: ISOs lapse to NSOs after 3 months", "Who it traps", "Extensions: 5 to 10 years"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: pairs explain Dana’s grant in two minutes; the hypotheticals"]],
      [10, "Break", []],
      [55, "Guest: executive compensation or employment lawyer", ["Executive comp or employment lawyer", "Fallback: negotiate an extended exercise period"]],
      [5, "Close and next week", ["Next week: the Series A", "Read the NVCA Model Term Sheet, the one-page sample and Kupor chapters 9 and 11"]]
    ] },
  5: { note: "Ron Zori speaks from 6:00 to 7:00. Dinner is at 7:30. Teach slides 2 to 27 before the break; the inbox is homework if time runs short.",
    rows: [
      [5, "Open", ["Three term sheets: which would you sign, before any math?"]],
      [5, "The case: “Three term sheets”", ["Recap the chapter"]],
      [30, "Slides 2 to 12: preferred stock, the offering and the price", ["Preferred v. common; preferred’s four economic features", "Binding terms: exclusivity; first close and later closes", "SAFEs inside or outside the round", "Cap table: what goes in the pre-money, what the round adds", "The pool and the convertibles in the pre-money", "Tool: the Series A pool shuffle"]],
      [30, "Slides 13 to 27: the preferred’s economics", ["Preference, the pref stack, debt converts, senior v. pari passu", "Participating v. non-participating: $20M for 20% at $50M, $100M, $500M", "Deemed liquidation", "Dividends, anti-dilution, conversion, pay-to-play, redemption, fees", "Term sheets tool: three offers at $600M, $2B, $6B", "Hold v. trade"]],
      [15, "Practice inbox", ["Bernard: $1.2B pre", "Diane: the comparison table", "Charlie: the down round", "Stop at 5:50; the rest is homework"]],
      [10, "Break", []],
      [50, "Guest: Ron Zori (Lerer Hippeau)", ["How a term sheet really gets negotiated", "The term founders regret most", "Fallback: hypotheticals, then a mock negotiation of Investor 2’s sheet"]],
      [5, "Close and next week", ["Next week: governance and rights", "Read Kupor chapter 10 and the governance half of the term sheet"]]
    ] },
  6: { rows: [
      [5, "Open", ["Who controls the company after the Series A? Write a name."]],
      [5, "The case: “Who decides”", ["Recap the chapter"]],
      [20, "Slides 2 to 11: the board, the stockholders, and managing the board", ["Board v. stockholders: who decides what", "Why it’s murky: the same people wear both hats", "A director’s duty runs to the company, not the fund", "Board rights on paper v. boards in reality", "Your stories: a board that worked, one that didn’t"]],
      [15, "Slides 12 to 18: board composition", ["Three kinds of seats; 2-2-1", "The then-serving CEO v. a named founder", "Fire the CEO: what happens to the board", "Who picks the independent", "Founders lose the board over time"]],
      [25, "Slides 19 to 28: protective provisions", ["The point: protect the preferred’s economic rights", "A stockholder veto, on top of the board", "Read the NVCA list aloud, 1 to 9, one click each", "Operating vetoes: strike or set floors", "Who approves what", "No series-by-series votes; a new senior series isn’t adverse treatment"]],
      [5, "Other investor rights", ["Drag-along, information, pro rata, ROFR and co-sale: point to the reading", "No slides yet"]],
      [10, "Practice inbox", ["Inbox on the screen; go in order", "Stop at 5:55; the rest is homework"]],
      [10, "Break", []],
      [50, "Guest: venture financing partner or investor counsel", ["Which rights investors actually use", "Fallback: hypotheticals"]],
      [5, "Close and next week", ["Next week: closing the Series A", "Skim the NVCA SPA and charter"]]
    ] },
  7: { note: "The class time may move to Friday, Feb 26. Check before the week starts.",
    rows: [
      [5, "Open", ["The term sheet is signed. What’s left to do?"]],
      [20, "Term sheet to charter", ["Where each term lands in the charter", "Class votes and approvals"]],
      [20, "The stock purchase agreement", ["Reps come from the company", "The disclosure schedule", "Closing conditions"]],
      [15, "Closing", ["The checklist and diligence", "Consents, filings, Form D"]],
      [25, "Practice inbox", ["Graham: the first drafts", "Stop at 5:50; the rest is homework"]],
      [10, "Break", []],
      [50, "Hypotheticals and a closing checklist", ["“Customary”", "The consent nobody asked for", "The rep the founder can’t give"]],
      [5, "Close and next week", ["Next week: Taylor and Mason", "Read Kupor chapters 4 and 5"]]
    ] },
  8: { note: "Taylor and Mason speak from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", ["What does a VC do all day? Write answers on the board"]],
      [10, "The case: “Someone else’s clock”", ["Recap the chapter"]],
      [20, "How a fund works", ["GP and LP, the LPA", "Fees, carry, fund life", "Fund economics: $100M fund"]],
      [10, "When returns disappoint", ["Fund returns at 2x, not 3x", "What happens to the GP?"]],
      [10, "The market right now", ["Fundraising, valuations, concentration, exits"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: the fund that won’t close; the 101st investor; year eight"]],
      [10, "Break", []],
      [55, "Guests: Taylor Sargent and Mason Angel", ["Taylor Sargent and Mason Angel, Industrious Ventures", "Thesis: space, defense, deep tech", "How they decide; what they want from lawyers"]],
      [5, "Close and next week", ["Next week: founder departures and tax", "Read chapter 8", "Dinner"]]
    ] },
  9: { rows: [
      [5, "Open", ["A co-founder wants out before the Series B. Whose problem?"]],
      [10, "The case: “The big round”", ["Recap the chapter"]],
      [20, "A founder leaves", ["Which vesting agreement controls", "Repurchase, board consent", "ROFR, co-sale, separation agreement"]],
      [15, "QSBS and exit tax", ["Tax tool: QSBS on a $25M gain", "83(b) and option tax, reviewed"]],
      [5, "Structuring, briefly", ["Structures that change the tax"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: which agreement controls; QSBS on the way out; the disqualifying disposition"]],
      [10, "Break", []],
      [55, "Guest: venture tax partner", ["Venture tax partner", "Most common startup tax mistake", "How they’d advise Charlie"]],
      [5, "Close", ["Spring break next week", "Back Mar 25 with Elliott Portnoy; read chapter 9"]]
    ] },
  10: { note: "Elliott speaks from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", ["Four months of cash. What are the options?"]],
      [10, "The case: “The bill”", ["Recap the chapter"]],
      [15, "Notes versus SAFEs", ["Interest, maturity, conversion", "Why notes came back"]],
      [15, "Venture debt", ["Warrants and covenants", "The lender’s economics", "Waterfall: $600M sale, $250M debt"]],
      [15, "Down rounds and the board", ["Insider bridges", "Clearing the pref stack: convert the preferred to common; pay-to-play", "Fiduciary questions when cash is low"]],
      [20, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: the covenant trip; the 2x bridge; note v. SAFE"]],
      [10, "Break", []],
      [55, "Guest: Elliott Portnoy", ["Elliott Portnoy, founding global CEO of Dentons", "Building the largest law firm", "Where the business of law is going"]],
      [5, "Close and next week", ["Next week: M&A", "Read chapter 10", "Dinner at 7:30"]]
    ] },
  11: { rows: [
      [5, "Open", ["Higher offer pays founders less. Which should the board take?"]],
      [10, "The case: “The sale”", ["Recap the chapter"]],
      [15, "The board’s job in a sale", ["Asset sale v. stock sale", "Competing bids", "Duty to get the best price"]],
      [15, "Who gets what", ["Waterfall: $600M sale after a $10B valuation", "Retention bonuses and the carve-out"]],
      [10, "The purchase agreement", ["Reps, indemnities, escrows, earnouts"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: below the preference stack; the retention bonus; asset or stock sale"]],
      [10, "Break", []],
      [55, "Guest: M&A partner", ["M&A partner", "What gets fought over in the last week"]],
      [5, "Close and next week", ["Next week: liquidity", "Read chapter 11"]]
    ] },
  12: { note: "Megan and Jamie speak from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", ["An employee wants to sell before the IPO. Let them?"]],
      [10, "The case: “Who got paid”", ["Recap the chapter"]],
      [20, "Secondaries and tender offers", ["Transfer restrictions and ROFR", "Tender offer rules", "Cap table tool: Charlie’s secondary"]],
      [10, "The whole story in one picture", ["Cap table movie, incorporation to Series B"]],
      [10, "The IPO, briefly", ["Registration rights, the S-1, lockups"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework", "Spares: Eli and the marketplace; tender or secondary; registration rights at the IPO"]],
      [10, "Break", []],
      [55, "Guests: Megan Baier and Jamie Anderson", ["Megan Baier (Wilson Sonsini) and Jamie Anderson (Midi Health)", "How IPOs and secondaries have changed", "What a GC sees that outside counsel doesn’t", "Off the record"]],
      [5, "Close and next week", ["Next week: the ideas behind venture", "Bring one thinker and one deal term"]]
    ] },
  13: { note: "This is the student-led class. Assign thinkers two weeks ahead so groups can prepare.",
    rows: [
      [5, "Open", ["Thiel’s question again. Has your answer changed?"]],
      [10, "Frame", ["Every term encodes a belief about risk and power"]],
      [30, "The case for each thinker", ["Five groups, 8 + 2 minutes each", "Thiel, Graham, Andreessen, Christensen, Mazzucato", "Each names a deal term"]],
      [10, "The skeptics answer", ["Mazzucato: who funded the risk, who got the return?", "Fund economics: one winner returns the fund"]],
      [25, "Practice inbox", ["Inbox on the screen; go in order", "Draft a few minutes, compare with the model, score it", "Stop at 5:50; the rest is homework"]],
      [10, "Break", []],
      [55, "Guest: an investor who writes publicly", ["An investor who writes publicly", "Fallback: debate “VC is good for innovation”"]],
      [5, "Close and next week", ["Next week, the last class: legal AI", "Bring a laptop"]]
    ] },
  14: { note: "The last class keeps a 20-minute wrap, so the inbox is 20 minutes and the guest 45.",
    rows: [
      [5, "Open", ["Who used AI on legal work this semester? For what?"]],
      [10, "The case: “The machines”", ["Where Mostly Human AI ended up"]],
      [25, "Live workshop", ["Pairs, real tasks: SAFE review, board consent, IRA summary", "Check the work against the source"]],
      [15, "The rules", ["Confidentiality, verification, competence", "Billing for AI work", "ABA guidance"]],
      [20, "Practice inbox", ["Inbox on the screen; go in order", "Draft, compare with the model, score it", "Stop at 5:45; the rest is homework", "Spares: the AI-drafted consent; 200 contracts by Friday; billing for speed"]],
      [10, "Break", []],
      [45, "Guest: legal AI founder", ["Legal AI founder", "What lawyers will do in five years; what disappears"]],
      [20, "Wrap the course", ["Back to the Class 1 values results", "One sentence each: what you take away", "Evaluations and the final"]]
    ] }
};

/* Slide decks, by class. Files live in slides/. */
window.SLIDES = {
  1: [["How venture works", "slides/class-1-power-law.html"]],
  2: [["Founder stock basics", "slides/class-2-founder-stock.html"]],
  3: [["The SAFE", "slides/class-3-safe.html"]],
  4: [["Employee equity", "slides/class-4-employee-equity.html"]],
  5: [["The term sheet", "slides/class-5-term-sheet.html"]],
  6: [["Governance", "slides/class-6-governance.html"]],
  10: [["Debt and distress", "slides/class-10-debt-distress.html"]],
};
