/* Run of show for each class: [minutes, what, how]. Classes run 4:30 to 7:00 pm (150 minutes).
   Clock times are worked out from the minutes, so change a number and the rest shift.
   Shown only in the teacher's notes. */
window.PLANS = {
  1: { note: "Your outline from the call ran about 2 hours 45 minutes. To fit 2 hours 30 minutes, the values exercise is 20 minutes and the course overview is 10. If intros run long, cut the ecosystem segment to 5 minutes; it comes back in Class 8. The practice inbox gets 10 minutes, taken from intros and the close.",
    rows: [
      [12, "Welcome and intros", "About 30 students, 30 seconds each. A slide with four prompts: your name and year; what you’re doing next summer; your interest in VC (going into it, or exploring); one thing you hope to get from the course. You go first to set the length."],
      [15, "Values card sort", "Groups of four. Each student picks five of the 30 values, then cuts to three, on the site (#values). Groups compare: where did you agree, and what was hardest to cut?"],
      [5, "The class’s values, on the screen", "Project #values-results. It updates live. Ask: what surprises you? Where would you expect founders, VCs and lawyers to land?"],
      [5, "Life choices", "Tie the values to choices: firm or company, salary or equity, Denver or the coasts. No right answers; the point is to know what you are optimizing for."],
      [15, "What venture capital is, and how people make money", "Start with the definition slide. Venture is both a kind of business (built to be large, not cash flowing at first, heavy R&D up front) and a kind of capital (a long illiquid wait, no large cash obligations, so bank debt doesn’t fit). AI is changing the business side. Then Munger: show me the incentive and I’ll show you the outcome. Who gets paid what in venture: fees, carry, equity, legal fees. Compare VC with hedge funds, private equity and law firms."],
      [10, "The ecosystem", "Young, informal, give-first. Groupthink versus independent thinking. Thiel’s question: what important truth do very few people agree with you on? Ask two or three students."],
      [10, "Break", ""],
      [30, "Four laws of venture", "1. The power law (the slide deck). 2. Access comes from brand, the firm’s or your own, and from community. 3. Be interesting. 4. Give first. About seven minutes each, with one story apiece."],
      [20, "What a VC lawyer does", "Day to day: formations, financings, fund work, the late-night signing. Your own path, and what you wish you had known at their stage."],
      [10, "Practice inbox: Bernard's family office offer", "Show the inbox and how it works. Everyone drafts a reply to Bernard ($2M for 40%, and the uncle's loan) for five minutes, then compare one with the model answer. From next week the inbox gets 25 minutes, right before the break."],
      [10, "How the course works", "The two halves of every class, the case (Mostly Human AI), the practice inbox, the tools, guests and dinners, grading."],
      [8, "Close and next week", "Next week: Erick Rabin on incorporation and founder equity. Read chapter 1 of the case. The Cap table and Tax tools are open. Dinner picks are on the site. Take questions."]
    ] },
  2: { note: "55 minutes of teaching, then 25 in the inbox, before Erick arrives at 6:00. Most of the teaching goes to the first cap table and founder stock basics. Tax waits for Class 9 except the 83(b) and a QSBS teaser. IP is just “get it signed.” The three hypotheticals below are spares if a segment runs short.",
    rows: [
      [5, "Open: who is your client?", "Cold call: you’re the first lawyer the three founders meet. What are the first three questions you ask? Steer to the answer they miss: you represent the company, not the founders. Engagement letter, conflict waiver, and tell them to get their own advice on the split. Slide 2."],
      [5, "The case: “Paper”", "Recap the chapter. What did the founders get wrong before they called you?"],
      [5, "Where and what: Delaware C corp or LLC", "Why venture money wants a Delaware C corp: preferred stock, options, investors’ forms. Teaser: QSBS can make a founder’s gain tax-free, but only in a C corp. Details in Class 9."],
      [10, "The first cap table", "Slide 4, then open the Cap table tool at Incorporation. The split: Abigail and Bernard 4,000,000 each, Charlie 1,500,000. Ask what justifies it. The pool: 1,000,000 reserved before anyone is hired, 250,000 already promised to Dana. Authorized v. issued: the charter authorizes more shares than are issued, and the pool is reserved out of the authorized but unissued shares. Change the split live and show how every later round moves. Slide 5: the board, all three founders, and why removing a CTO is a board vote."],
      [20, "Founder stock basics", "What founders pay for their shares: a fraction of a cent each, at formation, so the price is fair and the tax is near zero. Founder preferred (FF stock), in one line: a class that can convert into the next round’s preferred so founders can sell a little in a secondary without resetting the common’s 409A. Vesting: four years, one-year cliff, and why it protects the founders who stay. When a co-founder leaves early, the company buys back the unvested stock at cost. Transfer limits and the right of first refusal. Acceleration: single trigger versus double trigger, and why buyers resist single. The custom terms founders ask for (milestones, no cliff, full acceleration) and where people go wrong."],
      [5, "83(b): the numbers", "Slide 9. Abigail pays $400 for 4,000,000 shares. Without an 83(b) she is taxed as each tranche vests: about $3.35M of ordinary income over four years, roughly $1.3M of tax on stock she can’t sell. With it: $0. Thirty days, no extensions."],
      [5, "IP: get it signed", "Every founder signs an invention assignment. Ask where the early work was done: a prior employer or CU (Abigail built the prototype in her CU lab). No deeper than that."],
      [25, "Practice inbox", "Four emails: Noah (what gets decided at formation), Bernard (milestone vesting, Texas, and does he need to file anything), Abigail (don't reply, call Bernard) and Dana (IP before equity). Go in order and debrief each against the model. Stop at 5:50; the rest is homework."],
      [10, "Break", ""],
      [55, "Guest: Erick Rabin", "GCVC and Bilt. Your questions first: what founders get wrong at formation, the vesting fight he has seen most, what he would do differently. Open to the room after about 25 minutes."],
      [5, "Close and next week", "Next week: SAFEs. Read chapter 2 and the YC SAFE user guide. The SAFEs tool opens. Dinner with Erick at 7:30."]
    ] },
  3: { note: "Focus on the post-money valuation-cap SAFE. Students read it before class and you go through it live. The message all class: the SAFE is simple, so take the standard form and don’t negotiate it.",
    rows: [
      [5, "Open", "Show of hands: who has signed a SAFE, or seen one? One line on the case: Ruth and Marcus both signed, on different forms."],
      [10, "Where the SAFE came from, and today’s forms", "Before 2013, seed money came in convertible notes: debt with interest and a maturity date. Carolynn Levy at Y Combinator wrote the SAFE in 2013 to replace them. The first SAFE was pre-money. In 2018 YC switched to the post-money SAFE. Today YC offers three forms (valuation cap, no discount; discount, no cap; uncapped MFN) plus a pro rata side letter. Data on the screen: 91% of SAFEs on Carta are post-money, and 73% of those have a cap only."],
      [10, "What a SAFE is", "A right to stock in the next priced round. It isn’t debt: no interest, no maturity, nothing to repay. It is equity, so the QSBS holding period can start on the SAFE date. And it’s simple: a few pages, and the only number anyone negotiates is the cap."],
      [15, "The post-money valuation-cap SAFE, live", "They read it before class. Put it on the screen and go through it: the purchase amount, the post-money valuation cap, the definitions of Equity Financing, Liquidity Event and Dissolution, and the conversion math. Ruth: $300K at an $8M post-money cap is 3.75%, fixed. Then run the SAFEs tool: “Two angels on SAFEs, then a Seed.” Show who absorbs the dilution when SAFEs stack (the founders)."],
      [5, "Why post-money, and why you take the form", "Post-money: everyone knows exactly what they own on the day they sign. Pre-money: nobody does until the round. Take the form as written. Don’t modify it and don’t negotiate it. A clean YC SAFE costs nothing in diligence; a custom one, like Marcus’s, gets read line by line by every investor after him."],
      [10, "Who can buy: accredited investors", "Rule 501(a): $200K of income ($300K with a spouse) in each of the last two years, or $1M of net worth not counting the home; Series 7, 65 or 82 holders; most entities with $5M of assets. Sell only to accredited investors under Rule 506(b), and file a Form D within 15 days of the first sale. The friend who isn’t accredited is the problem to spot."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: Two SAFEs, two caps; the friend who isn’t accredited; the side letter that ate the round."],
      [10, "Break", ""],
      [55, "Guest: seed investor or early-stage lawyer", "If no guest is confirmed: a mock pitch where three students are founders and the rest are angels, then debrief on terms."],
      [5, "Close and next week", "Next week: employee equity. Read chapter 3 and Kupor pages 103 to 106."]
    ] },
  4: { rows: [
      [5, "Open", "What would you want to know before you accept options at a startup?"],
      [5, "The case: “The first hires”", "Recap the chapter: Dana, Eli and Farah."],
      [10, "Fully diluted: what “1%” really means", "Fully diluted counts every share that exists or could: common, preferred as converted, granted options and RSUs, warrants, and the unissued pool. Same 10,000 options: 1% of 1,000,000 outstanding, but 0.67% of 1,500,000 fully diluted. Ask: which number did Dana’s offer use? Then: the offer should state the share count and the fully diluted total as of a date, and new money and pool top-ups shrink it later. Show the Fully diluted column in the Cap table tool."],
      [15, "Vesting, the cliff and back-weighting", "Use the notes below. Ask who has ever had equity."],
      [10, "ISO, NSO, RSU, and the 409A", "Work Dana’s exercise example in the notes below (exercise cost, NSO v. ISO tax, the sale at $25, early exercise). Then the Tax tool scenarios “ISO or NSO” and “What it costs to exercise.”"],
      [10, "Leaving: post-termination exercise periods", "The standard 90-day window: leave, and you have 90 days to exercise vested options or lose them. Why 90 days (ISOs become NSOs after three months, §422(a)(2)), why it traps employees who can’t afford the exercise price and tax, and the companies that now give 5 to 10 years. What gets negotiated, and the lawyer’s checklist for an extension."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: Pairs: one is the employee, one the lawyer. Explain Dana’s grant in two minutes. Then the hypotheticals."],
      [10, "Break", ""],
      [55, "Guest: executive compensation or employment lawyer", "If no guest is confirmed: a negotiation where a departing employee asks for an extended exercise period."],
      [5, "Close and next week", "Next week: the Series A. Read chapter 4 and skim the NVCA charter. The Term sheets and Exit waterfall tools open."]
    ] },
  5: { rows: [
      [5, "Open", "Three term sheets on the table. Which one would you sign, before you do any math?"],
      [10, "The case: “Three term sheets”", "Recap the chapter."],
      [20, "Term-sheet economics", "Pre- and post-money, the pool shuffle, liquidation preference and participation. Term sheets tool: “Three Series A term sheets.”"],
      [10, "Where the money goes at exit", "Exit waterfall tool, the same three offers at a low, middle and high sale price."],
      [10, "The SPA and the charter", "Reps, closing conditions, diligence. The rep the founder can’t give."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: The highest price; the pool shuffle; the rep the founder can’t give."],
      [10, "Break", ""],
      [55, "Guest: venture financing partner", "Ask how a real Series A term sheet gets negotiated, and which term founders regret most."],
      [5, "Close and next week", "Next week: control documents. Read chapter 5 and skim the NVCA IRA and Voting Agreement."]
    ] },
  6: { rows: [
      [5, "Open", "Who controls Mostly Human AI after the Series A? Write down a name."],
      [10, "The case: “The fine print”", "Recap the chapter."],
      [20, "The investor rights documents", "Information rights, pro rata, registration rights, ROFR and co-sale. One slide each."],
      [15, "Board seats and the drag-along", "Term sheets tool: “Investor 2’s control terms.” Count the votes."],
      [5, "Side letters", "What gets promised outside the main documents, and why it matters later."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: The drag-along; the information right; the board seat math."],
      [10, "Break", ""],
      [55, "Guest: venture financing partner or investor counsel", "Ask which rights investors actually use, and which are boilerplate."],
      [5, "Close and next week", "Next week: governance. Read chapter 6 and the Delaware opinions."]
    ] },
  7: { note: "The class time may move to Friday, Feb 26. Check before the week starts.",
    rows: [
      [5, "Open", "A founder asks you to help remove a director quietly. What do you say?"],
      [10, "The case: “Cracks”", "Recap the chapter."],
      [20, "Fiduciary duties in a venture-backed company", "Duty of care and loyalty, conflicted transactions, the 2025 amendments to section 144."],
      [10, "Who holds the votes", "Dilution tool: “Who holds the votes after the Series A.” Protective provisions in practice."],
      [10, "Who is your client?", "Company versus founder representation. Conflicts, and what to say in the first meeting."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: Quietly off the board; the insider’s deal; who do you represent?"],
      [10, "Break", ""],
      [55, "Guest: independent director or governance counsel", "If no guest is confirmed: run a mock board meeting with a conflicted vote."],
      [5, "Close and next week", "Next week: Taylor and Mason from Industrious Ventures. Read chapter 7 and Kupor chapters 4 and 5."]
    ] },
  8: { note: "Taylor and Mason speak from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", "Ask: what does a VC actually do all day? Collect answers on the board to compare with the guests later."],
      [10, "The case: “Someone else’s clock”", "Recap the chapter."],
      [20, "How a fund works", "GP and LP, the LPA, fees, carry, the fund’s life. Fund economics tool: “A $100M fund’s fees and carry.”"],
      [10, "When returns disappoint", "Fund economics: “Fund returns at 2x instead of 3x.” What happens to the GP?"],
      [10, "The market right now", "Fundraising, valuations, concentration in the largest funds, exits."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: The fund that won’t close; the 101st investor; year eight."],
      [10, "Break", ""],
      [55, "Guests: Taylor Sargent and Mason Angel", "Industrious Ventures. Ask about their thesis (space, defense, deep tech), how they decide, and what they want from lawyers."],
      [5, "Close and next week", "Next week: founder departures and tax. Read chapter 8. Thank the guests on the way to dinner."]
    ] },
  9: { rows: [
      [5, "Open", "A co-founder wants out before the Series B. Whose problem is it first?"],
      [10, "The case: “The big round”", "Recap the chapter."],
      [20, "A founder leaves", "Which vesting agreement controls, repurchase, board consent, ROFR and co-sale, the separation agreement."],
      [15, "QSBS and exit tax", "Tax tool: “QSBS on a $25M gain.” 83(b) and option tax, reviewed."],
      [5, "Structuring, briefly", "Entity and deal structure choices that change the tax."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: Which agreement controls; QSBS on the way out; the disqualifying disposition."],
      [10, "Break", ""],
      [55, "Guest: venture tax partner", "Ask what tax mistake they see most often in startups, and how they would have advised Charlie."],
      [5, "Close", "Spring break next week. Back on March 25 with Elliott Portnoy. Read chapter 9."]
    ] },
  10: { note: "Elliott speaks from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", "The company has four months of cash. What are the options?"],
      [10, "The case: “The bill”", "Recap the chapter."],
      [15, "Notes versus SAFEs", "Interest, maturity, conversion. Why notes came back."],
      [15, "Venture debt", "Warrants, covenants, the lender’s economics. Exit waterfall tool: “A $600M sale with $250M of venture debt.”"],
      [10, "Down rounds and the board", "Insider bridges, recaps, and the fiduciary questions when cash runs low."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: The covenant trip; the 2x bridge; note versus SAFE."],
      [10, "Break", ""],
      [55, "Guest: Elliott Portnoy", "Founding global CEO of Dentons. Ask about building the largest law firm, what clients want from lawyers, and where the business of law is going."],
      [5, "Close and next week", "Next week: M&A. Read chapter 10. Head to dinner at 7:30."]
    ] },
  11: { rows: [
      [5, "Open", "Two offers for the company. The higher one pays the founders less. Which should the board take?"],
      [10, "The case: “The sale”", "Recap the chapter."],
      [15, "The board’s job in a sale", "Asset sale versus stock sale, competing bids, the duty to get the best price."],
      [15, "Who gets what", "Exit waterfall tool: “A $600M sale, after a $10B valuation.” Retention bonuses and the carve-out."],
      [10, "The purchase agreement", "Reps, indemnities, escrows and earnouts in one pass."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: Below the preference stack; the retention bonus; asset sale or stock sale."],
      [10, "Break", ""],
      [55, "Guest: M&A partner", "Ask what gets fought over in the last week before signing."],
      [5, "Close and next week", "Next week: liquidity. Read chapter 11. The Cap table movie tool opens."]
    ] },
  12: { note: "Megan and Jamie speak from 6:00 to 6:55. Dinner is at 7:30.",
    rows: [
      [5, "Open", "An employee wants to sell shares before an IPO. Should the company let them?"],
      [10, "The case: “Who got paid”", "Recap the chapter."],
      [20, "Secondaries and tender offers", "Transfer restrictions, ROFR, the tender offer rules. Cap table tool: “Charlie’s secondary in the Series B.”"],
      [10, "The whole story in one picture", "Play the Cap table movie from incorporation to the Series B."],
      [10, "The IPO, briefly", "Registration rights, the S-1, lockups."],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework. If the inbox runs short: the hypotheticals: Eli and the marketplace; tender or secondary; registration rights at the IPO."],
      [10, "Break", ""],
      [55, "Guests: Megan Baier and Jamie Anderson", "Megan is co-CEO and chair of Wilson Sonsini and has led many IPOs; Jamie is chief legal officer of Midi Health. Ask Megan how IPOs and secondaries have changed; ask Jamie what a company GC handles that outside counsel doesn’t see. Off the record."],
      [5, "Close and next week", "Next week: the ideas behind venture. Each student comes with one thinker and one deal term their idea explains."]
    ] },
  13: { note: "This is the student-led class. Assign thinkers two weeks ahead so groups can prepare.",
    rows: [
      [5, "Open", "Thiel’s question again, from Class 1. Has anyone’s answer changed?"],
      [10, "Frame", "Why ideas matter in documents: every term encodes a belief about risk and power."],
      [30, "The case for each thinker", "Five groups, 8 minutes each plus 2 for questions: Thiel, Graham, Andreessen, Christensen, Mazzucato. Each names a deal term the idea explains."],
      [10, "The skeptics answer", "Mazzucato’s challenge: who funded the risk, and who got the return? Run the Fund economics scenario “Why one winner has to return the fund.”"],
      [25, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:50; whatever's left is homework."],
      [10, "Break", ""],
      [55, "Guest: an investor who writes publicly", "If no guest is confirmed: a debate with the class split for and against the motion “Venture capital is good for innovation.”"],
      [5, "Close and next week", "Next week, the last class: legal AI. Bring a laptop."]
    ] },
  14: { note: "The last class keeps a 20-minute wrap, so the inbox is 20 minutes and the guest 45.",
    rows: [
      [5, "Open", "Show of hands: who has used AI on legal work this semester? For what?"],
      [10, "The case: “The machines”", "The last chapter. Where Mostly Human AI ended up."],
      [25, "Live workshop", "Pairs use a legal AI tool on a real task from the course: review the SAFE, draft a board consent, summarize the IRA. Then check its work against the source."],
      [15, "The rules", "Confidentiality, verification, competence, and billing for work AI did. The ABA guidance."],
      [20, "Practice inbox", "Open the practice inbox on the screen. Start with the first email. Give everyone a few minutes to draft, then compare a reply or two with the model answer and score it. Keep going until 5:45; whatever's left is homework. If the inbox runs short: the hypotheticals: The AI-drafted consent; 200 contracts by Friday; billing for speed."],
      [10, "Break", ""],
      [45, "Guest: legal AI founder", "Ask what lawyers will do in five years that they don’t do now, and what will disappear."],
      [20, "Wrap the course", "Back to the Class 1 values results. Has anything changed? What each student takes away, in one sentence. Course evaluations and the final."]
    ] }
};

/* Slide decks, by class. Files live in slides/. */
window.SLIDES = {
  1: [["The power law", "slides/class-1-power-law.html"]],
  2: [["Founder stock basics", "slides/class-2-founder-stock.html"]],
  3: [["The SAFE", "slides/class-3-safe.html"]],
};
