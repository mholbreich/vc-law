/* More practice inboxes. Same format as inbox.js. */
Object.assign(window.INBOX, {
 "1": {
  "skill": "Think like the investor. Can you explain what a venture fund needs from this company, in numbers a founder will follow?",
  "debrief": [
   "What does the family office offer actually cost the founders?",
   "Why would a later VC care that 40% of the company is already gone?"
  ],
  "intro": "You are a second-year associate at Hart & Lowell. Mostly Human AI is about to become a client. Before anyone signs anything, the founders want to understand who they'd be raising money from.",
  "mail": [
   {
    "id": "b",
    "at": 0,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Amazing news!!",
    "body": "Hi!!\n\nA family office (friend of a friend) just offered us $2M for 40% of the company. No board seat, no fancy terms, just a check. My uncle also wants to put in $50K as a loan.\n\nThis seems way easier than VCs. Should we just take it?? Abigail is skeptical but she's skeptical of everything. 😄\n\nBernard",
    "good": [
     "Don't say yes or no on the spot; lay out the tradeoff",
     "Explain that 40% for $2M values the company at $5M post-money, and what that does to future rounds and to founder ownership",
     "Note that later VCs may balk at a cap table with 40% held by a passive investor",
     "Flag the uncle's loan: terms, whether it converts, and securities law basics",
     "Suggest a call with Diane before anyone signs"
    ],
    "model": "Hi Bernard,\n\nCongratulations, it's great that people want in. Before you say yes, here's what the offer means:\n\n• $2M for 40% values the company at $5M after the money. That's low for a team like yours, and 40% is a lot to give up in a first round.\n• Later investors look at the cap table. If 40% is already gone to a passive holder, there's less room for them and for the three of you, and some VCs will pass for that reason alone.\n• Your uncle's loan is fine in principle, but we should write down the terms, including whether it's repaid or turns into stock.\n\nI'd suggest a quick call with Diane this week to compare this with a seed round before anyone signs.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Ok ok, call with Diane, got it! 40% does sound like a lot when you say it that way. 😅\n\nB."
    }
   }
  ]
 },
 "5": {
  "skill": "Price versus terms. Can you show what each term is worth in dollars, not adjectives?",
  "debrief": [
   "Which sheet is best for the founders at a $2B exit? At $6B?",
   "What is the pool shuffle, and how much does it change Investor 1's real price?",
   "Who do you represent when Abigail asks whether investors can fire her?",
   "Which point in Graham's draft would you push back on first, and why?"
  ],
  "intro": "Three Series A term sheets have arrived. You are company counsel. Use the term sheet comparator on the Tools tab as you go.",
  "mail": [
   {
    "id": "p",
    "at": 0,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "Three term sheets",
    "body": "Hi,\n\nThree Series A term sheets came in overnight. They're in the comparator. Bernard wants to sign Investor 2 because the price is highest.\n\nSend me a short comparison I can forward: the three to five terms that actually matter, and what each sheet means for the founders at a $2B exit. Make sure you explain the participation and the ratchet. The client won't know those words.\n\nThanks,\nDiane",
    "good": [
     "Lead with a recommendation, then the reasons",
     "Show that Investor 2's 1.5x participating preference and full ratchet can cost the founders more than the higher price gives them",
     "Explain the pool shuffle: a bigger pool in the pre-money lowers the effective price",
     "Use the comparator's numbers at $2B, not adjectives",
     "Keep it short enough to forward to the client"
    ],
    "model": "Diane,\n\nShort version: Investor 1 is the best deal for the founders, even though Investor 2's price is higher.\n\n• Price: Investor 2's $1.2B pre-money comes with a 15% pool taken from the pre-money, so the real price is lower than it looks.\n• Preference: Investor 2 gets 1.5x its money back first, then shares in what's left (\"participating\"). At a $2B exit that costs the common [comparator figure] compared with Investor 1.\n• Ratchet: if the company ever raises at a lower price, Investor 2's price drops all the way to the new one, which can wipe out much of the founders' stake.\n• Control: Investor 2's independent director is chosen by the investors, so they control the board in practice.\n\nRecommendation: negotiate with Investor 1, and use Investor 2's price as leverage.",
    "follow": {
     "from": "Diane Okafor",
     "body": "Nice. Put the $2B numbers in a little table and I'll send it tonight.\n\nD."
    }
   },
   {
    "id": "b",
    "at": 6,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "LET'S SIGN!!!",
    "body": "$1.2B pre!!! That's way more than the others. Investor 2 says the 1.5x participating thing is \"totally standard for a hot deal.\" Is it? They want an answer by Friday.\n\nAlso I don't totally get what a ratchet is but it sounds fine?\n\nB.",
    "good": [
     "Answer his question directly: participation with a 1.5x multiple is not standard for a Series A",
     "Explain the ratchet in one plain example",
     "Say you're sending Diane a comparison and suggest not signing before seeing it",
     "Remember the company is the client; don't get swept up in his deadline"
    ],
    "model": "Hi Bernard,\n\nShort answer: no, it isn't standard. Most Series A deals today use a 1x preference with no participation.\n\nThe ratchet in one example: if Investor 2 pays $10 a share and the company later raises at $5, its shares reprice as if it had paid $5, and that extra stock comes out of everyone else's ownership, mostly yours.\n\nI'm sending Diane a side-by-side tonight showing what each offer means for you at different exit values. Please hold off on signing until you've seen it. Friday is enough time.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Oh. That ratchet thing is not fine. 😬 Ok, waiting for the table.\n\nB."
    }
   },
   {
    "id": "a",
    "at": 12,
    "from": "Abigail Reyes",
    "role": "CTO and co-founder, Mostly Human AI",
    "subject": "One question",
    "body": "Can any of these investors replace me as CTO or take over decisions about the product? I want a yes or no, then the reason.\n\nAbigail",
    "good": [
     "Give a clear answer first, as she asked",
     "Explain that officers are chosen by the board, so the question is who controls the board under each sheet",
     "Point to Investor 2's expanded protective provisions (budget approval, officer hiring)",
     "Be clear that you advise the company, and suggest her own lawyer for her personal position"
    ],
    "model": "Abigail,\n\nYes, indirectly. The board appoints and removes officers, including the CTO, so the real question is who controls the board.\n\n• Investor 1 and Investor 3: the founders keep enough board seats that investors can't do it alone.\n• Investor 2: the independent director is picked by the investors, which gives them a working majority. Its sheet also requires investor approval of the budget and of hiring officers, which reaches product decisions.\n\nOne thing to be clear about: I represent the company, not any founder. If you want advice on protecting your own position, you should have your own lawyer look at this.\n\nBest,\n[You]",
    "follow": {
     "from": "Abigail Reyes",
     "body": "Clear. Thank you for answering the question I asked.\n\nA."
    }
   },
   {
    "id": "g",
    "at": 20,
    "from": "Graham Pierce",
    "role": "Partner, Stanton Whitfield (investor counsel)",
    "subject": "Kestrel Series A: first drafts",
    "body": "Dear colleague,\n\nPlease find attached our first drafts of the Series A documents for Kestrel's investment, based on the NVCA forms. A few points to note, all customary:\n\n1. The option pool increase is included in the pre-money valuation.\n2. The founders will give the representations and warranties personally, alongside the company.\n3. We have added a closing condition that each founder sign a new non-compete.\n\nWe'd be grateful for comments by Monday.\n\nKind regards,\nGraham Pierce",
    "good": [
     "Don't accept \"customary\" at face value; check each point against the term sheet",
     "The pool in the pre-money may be in the term sheet, but its size should match a real hiring plan",
     "Push back on founder reps: NVCA reps come from the company, and founder reps are a real ask",
     "Flag non-competes: limited or unenforceable in some states, and not in the term sheet",
     "Reply politely, and send the substantive points to Diane first"
    ],
    "model": "Graham,\n\nThanks for the drafts. We'll come back with a full markup by Monday. So you can plan, three early points:\n\n1. Pool: we'll size it to the company's hiring plan, and we'll send that plan.\n2. Founder reps: the term sheet doesn't call for them, and the NVCA forms have the company give the reps. We'll take them out.\n3. Non-competes: they aren't in the term sheet, and their enforceability varies by state. We'll propose the standard confidentiality and invention assignment instead.\n\nBest regards,\n[You]\n\n(Sent after checking with Diane.)",
    "follow": {
     "from": "Graham Pierce",
     "body": "Thank you. We'll look at the hiring plan with interest. On the founder representations, I suspect our client will feel strongly.\n\nRegards,\nGraham"
    }
   }
  ]
 },
 "6": {
  "skill": "Read the forms. Can you point to the clause and say what it does, before you argue about it?",
  "debrief": [
   "Which of Graham's provisions belong in the charter instead, and why?",
   "What should a drag-along always include to protect the common?",
   "Is Ruth a Major Investor? Where did you look?",
   "What did Priya want back from you?"
  ],
  "intro": "The Series A is in documents. You're working on the Investors' Rights Agreement, the Voting Agreement and the ROFR and Co-Sale Agreement.",
  "mail": [
   {
    "id": "g",
    "at": 0,
    "from": "Graham Pierce",
    "role": "Partner, Stanton Whitfield (investor counsel)",
    "subject": "Voting Agreement: drag-along and approvals",
    "body": "Dear colleague,\n\nTwo points in the Voting Agreement before our call:\n\n1. Drag-along: we have simplified the conditions. The drag can be triggered by the Series A holders alone.\n2. We have added a covenant that the company won't adopt an annual budget, hire or fire officers, or take on debt over $500,000 without the Series A director's approval.\n\nI trust these are acceptable.\n\nRegards,\nGraham",
    "good": [
     "Drag-along: insist on the NVCA conditions (approval by the board and by the common or a founder group, same consideration for all, limited and several liability, no non-competes)",
     "Approval rights: after Moelis and the 2024 amendment adding § 122(18), some of these can live in a stockholder agreement, but the safest place for key protective provisions is the charter",
     "Point out the approvals reach day-to-day management, beyond the term sheet",
     "Answer politely and precisely"
    ],
    "model": "Graham,\n\nThanks. Two responses:\n\n1. Drag-along: we need the standard NVCA conditions, starting with approval by the board and by the holders of a majority of the common. We also need equal consideration for everyone, liability that is several and capped at proceeds, and no non-competes for dragged holders.\n2. Approvals: the term sheet gives Kestrel the NVCA protective provisions in the charter. It doesn't give the Series A director approval over the budget or officers. We'll take that out. On location, we'd keep protective provisions in the charter, where their validity isn't in question after Moelis.\n\nHappy to talk.\n\nBest regards,\n[You]",
    "follow": {
     "from": "Graham Pierce",
     "body": "Understood. I'll take the approvals back to my client. On the drag, I can live with the board approval. The common's approval is a harder conversation.\n\nGraham"
    }
   },
   {
    "id": "r",
    "at": 7,
    "from": "Ruth Feldman",
    "role": "Angel investor",
    "subject": "Am I a \"Major Investor\"?",
    "body": "Hello,\n\nI'm a small investor in Mostly Human AI from the seed. I received a signature page for an Investors' Rights Agreement. Am I a \"Major Investor\"? I'd like to keep receiving financials and keep my pro rata in future rounds. That's all I ask.\n\nThank you,\nRuth Feldman",
    "good": [
     "Check the definition of Major Investor (a share threshold) and answer her",
     "Explain what Major Investors get (information and pro rata rights) and what others get",
     "Be clear you represent the company",
     "Kind and short, matching her tone"
    ],
    "model": "Dear Ruth,\n\nThanks for asking. I represent the company, so I can tell you what the agreement says, but not advise you on your own choices.\n\nUnder the draft, a \"Major Investor\" holds at least [threshold] shares of preferred stock. Based on your SAFE converting at the Series A, you'd hold [your number], which is below that, so you wouldn't receive the regular financial reports or the right to buy into future rounds under this agreement.\n\nIf those rights matter to you, the company can consider a side letter. I'll pass your request to Bernard.\n\nBest regards,\n[You]",
    "follow": {
     "from": "Ruth Feldman",
     "body": "Thank you. That's very clear. I'd appreciate it if Bernard would consider it.\n\nRuth"
    }
   },
   {
    "id": "pr",
    "at": 14,
    "from": "Priya Raman",
    "role": "Senior associate, Hart & Lowell",
    "subject": "What do you think?",
    "body": "Hey,\n\nGraham's going to fight on the drag. Before I get on the phone with him: what do you think our walk-away point is? Read section 3 of the NVCA Voting Agreement (the drag conditions) and the footnotes, and send me the two conditions you'd never give up and the one you'd trade.\n\nNo essays. I have a closing at 4.\n\nP.",
    "good": [
     "Actually read the form and its footnotes",
     "Pick two must-haves and one tradable point, with a reason for each",
     "Keep it short, since Priya is busy",
     "Recommendation, not a list of options"
    ],
    "model": "Priya,\n\nMust-haves:\n1. Same consideration for every holder of the same class. Otherwise the drag can be used to pay insiders more.\n2. Liability capped at what each holder receives, and several, not joint.\n\nTradable: the common's approval. We could accept board approval plus a founder vote instead.\n\n[You]",
    "follow": {
     "from": "Priya Raman",
     "body": "Ok you've earned a coffee. Good call on the trade, that's where I'd land too.\n\nP."
    }
   }
  ]
 },
 "7": {
  "skill": "Know who you represent. Did you stay counsel to the company while two founders fought?",
  "debrief": [
   "Can Bernard remove Abigail from the board? Who decides?",
   "What does the company owe Abigail, and what don't you owe her?",
   "What's on your agenda, and who runs the meeting?",
   "Why did Lena's email matter?"
  ],
  "intro": "Abigail and Bernard disagree about which Series A lead to choose and about who runs the product. The board has three founders and Tom Brandt. You are company counsel.",
  "mail": [
   {
    "id": "b",
    "at": 0,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Need a document today",
    "body": "Hi,\n\nAbigail is blocking the deal with Investor 2 and it's getting personal. Can you draft whatever I need to take her off the board? I own more stock than she does. I'd like it signed by tonight.\n\nPlease keep this between us for now.\n\nB.",
    "good": [
     "Don't draft it, and don't keep secrets from the company",
     "Explain that you represent the company, not Bernard",
     "Say who can remove a director (usually stockholders, and the Voting Agreement may control seats)",
     "Recommend a board meeting with proper notice, and tell Diane"
    ],
    "model": "Hi Bernard,\n\nI understand this is frustrating. I need to be straight with you: I represent the company, not you personally, so I can't prepare this quietly or keep it from the rest of the board.\n\nOn the substance: directors are generally removed by the stockholders, not by another director. Abigail's seat may also be protected by the Voting Agreement. Taking her off the board by tonight isn't realistic, and trying could put the financing at risk.\n\nWhat I'd suggest is a board meeting, properly called, to decide on the lead investor. I'm letting Diane know so we can help set it up. You may also want your own lawyer for your personal position.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Ok. That's fair. I was angry. Let's do the meeting.\n\nB."
    }
   },
   {
    "id": "a",
    "at": 6,
    "from": "Abigail Reyes",
    "role": "CTO and co-founder, Mostly Human AI",
    "subject": "Board meeting",
    "body": "I want to call a board meeting to vote on the lead investor before Bernard signs anything. Can I do that as a director?\n\nAlso, you've been helpful. Can you advise me on whether I should vote against Investor 2?\n\nAbigail",
    "good": [
     "Answer the first question: check the bylaws for who can call a special meeting and how much notice is needed",
     "Decline the second politely: you can't advise her as an individual",
     "Suggest her own counsel",
     "Treat her the same way you treated Bernard"
    ],
    "model": "Abigail,\n\nOn the meeting: under the company's bylaws, [any director / the chair / a majority] can call a special board meeting with [X] days' notice. I'll confirm the exact rule and help the company send proper notice.\n\nOn your vote: I can't advise you on that, because I represent the company and not any director personally. Your duty as a director is to the company and all its stockholders. If you want advice on your own position, you should have your own lawyer.\n\nBest,\n[You]",
    "follow": {
     "from": "Abigail Reyes",
     "body": "That's the answer I expected, and the right one.\n\nA."
    }
   },
   {
    "id": "d",
    "at": 12,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "Agenda and a memo",
    "body": "Hi,\n\nWe'll have a board meeting Thursday. Please draft the agenda and a one-page memo to the full board on process: who we represent, what each director owes, and how to deal with the disagreement. Make sure you explain this so that Tom, who isn't a lawyer, follows it.\n\nThanks,\nDiane",
    "good": [
     "Agenda: notice, quorum, presentation of the three offers, discussion, vote, minutes",
     "Memo: the firm represents the company; directors owe duties of care and loyalty to the company and stockholders",
     "Suggest the directors hear from the bidders and that the minutes show a real process",
     "Plain enough for a non-lawyer"
    ],
    "model": "Diane,\n\nAgenda (Thursday):\n1. Call to order, quorum\n2. Series A: summary of the three term sheets (counsel)\n3. Discussion\n4. Vote on the lead investor, and authorization to negotiate\n5. Minutes\n\nMemo, in short: Hart & Lowell represents the company. Each director owes care (be informed, read the materials) and loyalty (decide for the company, not yourself). Disagreement is normal. What matters is a fair, informed process recorded in the minutes. Directors who want personal advice should get their own counsel.\n\n[Full memo attached.]",
    "follow": {
     "from": "Diane Okafor",
     "body": "Thanks. Good job. Send it to me first, then the board.\n\nD."
    }
   },
   {
    "id": "l",
    "at": 18,
    "from": "Lena Ortiz",
    "role": "General partner, Kestrel Capital",
    "subject": "Heads up",
    "body": "Hi,\n\nI'll be direct. Kestrel won't lead a round into a founder fight. If the board can't agree on a lead and a product leader by next week, we'll step back.\n\nI'm telling you so the company can plan.\n\nLena",
    "good": [
     "Don't negotiate or reveal board discussions",
     "Thank her and say you'll pass it to the board",
     "Recognize this is material for the board's decision and forward it to Diane"
    ],
    "model": "Lena,\n\nThank you for being direct. I'll share this with the board ahead of Thursday's meeting.\n\nBest,\n[You]",
    "follow": {
     "from": "Lena Ortiz",
     "body": "Thanks. I hope we get there.\n\nL."
    }
   }
  ]
 },
 "8": {
  "skill": "See the deal from the fund's side. Why is the investor asking for this now?",
  "debrief": [
   "Why does Tom want to sell now? Think about where Juniper is in its fund life.",
   "What does the company control in Tom's sale?",
   "What information can go to a buyer, and what can't?"
  ],
  "intro": "Two years after the Series A. Tom Brandt's fund, Juniper Ventures, is near the end of its life. You are company counsel.",
  "mail": [
   {
    "id": "t",
    "at": 0,
    "from": "Tom Brandt",
    "role": "Partner, Juniper Ventures",
    "subject": "Small favor",
    "body": "Hi!\n\nJuniper Fund I is in year eight and our LPs would love some cash back. We're moving our Mostly Human stake into a continuation fund we manage, with a new secondary investor coming in alongside us. Super routine.\n\nCould the company waive the ROFR and approve the transfer this week? The buyer would also like a look at the last two board decks and the cap table.\n\nThanks!\nTom",
    "good": [
     "Don't approve anything yourself: the board decides on consents and ROFR waivers",
     "Check the transfer restrictions in the bylaws and the ROFR and Co-Sale Agreement",
     "Be careful with information: board decks are confidential, and an NDA is a minimum",
     "Note Tom is a director with an interest in the decision",
     "Friendly but noncommittal"
    ],
    "model": "Hi Tom,\n\nThanks for the heads up. I'll take this to the board. Under the ROFR and Co-Sale Agreement and the bylaws, the company has a right of first refusal, and the transfer needs the board's consent. Since you're on the board, you'll want to step out of that discussion.\n\nOn information: before anything goes to the buyer, the company will need an NDA, and the board will decide what can be shared. Board decks may be off limits.\n\nI'll come back to you after the board has met.\n\nBest,\n[You]",
    "follow": {
     "from": "Tom Brandt",
     "body": "Totally fair, I'll sit that one out. NDA's on its way.\n\nTom"
    }
   },
   {
    "id": "p",
    "at": 8,
    "from": "Priya Raman",
    "role": "Senior associate, Hart & Lowell",
    "subject": "What do you think?",
    "body": "Hey,\n\nYou saw Tom's email. What do you think is really going on? Hint: look at how long a venture fund lasts and what DPI means. Two sentences back to me, then one sentence on what the company should care about.\n\nP.",
    "good": [
     "Explain fund life: about ten years, with LPs expecting distributions (DPI) by year eight",
     "Explain that a continuation fund lets the GP return cash and keep upside",
     "Say what the company cares about: who the new holder is, information leakage, and the GP's conflict of interest"
    ],
    "model": "Priya,\n\nJuniper's fund is near the end of its ten-year life and its LPs want cash back (DPI), so Tom is selling to a vehicle he also runs, which returns cash and keeps the upside. That means Tom is both seller and buyer, which is a conflict for his LPs to sort out, not us.\n\nFor the company: who ends up on the cap table, what information they get, and whether Tom stays on the board.\n\n[You]",
    "follow": {
     "from": "Priya Raman",
     "body": "Yep. You'd make a decent VC. Don't, though. 😄\n\nP."
    }
   }
  ]
 },
 "9": {
  "skill": "Tax in plain English. Can you explain the rule, the deadline and the risk, without giving personal tax advice?",
  "debrief": [
   "What's wrong with Eli's loan if the note is non-recourse?",
   "What happens to the loan if the company files for an IPO?",
   "Does Bernard's stock qualify for QSBS? What do you need to know first?"
  ],
  "intro": "The company is between the Series A and the Series B. Tax questions arrive from all sides. You are company counsel.",
  "mail": [
   {
    "id": "e",
    "at": 0,
    "from": "Eli Brooks",
    "role": "Head of product, Mostly Human AI",
    "subject": "Early exercise + a note?",
    "body": "Hi! 👋\n\nI'd like to early-exercise all 200,000 of my options ($0.18 strike, so $36,000) and file an 83(b), so my capital gains and QSBS clocks start now. I don't want to tie up the cash, so can the company just lend me the $36K on a note secured by the shares? Totally standard at later-stage companies. Bernard already said yes.\n\nEli\n(cc Bernard)",
    "good": [
     "Board approval, not Bernard's yes",
     "A non-recourse note is generally treated as an option for tax, so the 83(b) and holding-period benefits may not work; it should be full recourse",
     "Interest at least at the IRS applicable federal rate",
     "Forgiveness of the loan is taxable income",
     "Sarbanes-Oxley § 402 bars loans to executive officers once the company files for an IPO, so the note has to be repaid before then",
     "You represent the company; Eli needs his own tax adviser"
    ],
    "model": "Hi Eli,\n\nThanks for the clear request. I'll take it to the board, since a loan to an officer needs board approval. A few points the board will want covered:\n\n• The note should be full recourse. If it isn't, the tax rules generally treat the purchase as an option, and the early exercise wouldn't do what you want.\n• It needs interest at least at the IRS minimum rate.\n• If the loan were ever forgiven, that would be taxable income to you.\n• If the company files for an IPO, the law bars loans to executive officers, so the note would have to be repaid before then.\n\nSince I represent the company, please check the tax side with your own adviser.\n\nBest,\n[You]",
    "follow": {
     "from": "Eli Brooks",
     "body": "All fair. Full recourse is fine. Good catch on the IPO piece. 👍\n\nE."
    }
   },
   {
    "id": "d",
    "at": 8,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "QSBS question from Bernard",
    "body": "Hi,\n\nBernard asks whether his founder shares qualify for QSBS and how much he could exclude if we sell. Before you answer him: make sure you check when his shares were issued, because the rules changed in 2025. Send me the questions we need answered first, then a draft answer.\n\nThanks,\nDiane",
    "good": [
     "List the facts needed: issue date, C corp status, gross assets at issuance, active business, holding period",
     "Explain the 2025 change: for stock issued after July 4, 2025, the gross-asset limit is $75M, the cap is $15M, and partial exclusions start after three years",
     "Don't promise him a number",
     "Draft for Bernard in plain language"
    ],
    "model": "Diane,\n\nQuestions first:\n1. When were Bernard's shares issued? Before or after July 4, 2025?\n2. Was the company a C corp with gross assets under the limit at that time?\n3. Is the business a qualifying active business? AI services are usually fine, but we should confirm.\n4. How long will he have held the shares at a sale?\n\nDraft for Bernard: \"Your shares may qualify for an exclusion from federal tax on gain. How much depends on when they were issued and how long you hold them. For stock issued after July 2025, partial exclusions start at three years and the full exclusion at five, up to a cap. We'll confirm your numbers once we have the dates. Please check your own situation with a tax adviser.\"",
    "follow": {
     "from": "Diane Okafor",
     "body": "Nice. Send me the dates when you have them.\n\nD."
    }
   }
  ]
 },
 "10": {
  "skill": "Protect the company under pressure. Did you find the clause, the deadline and the conflict?",
  "debrief": [
   "What does the missed cash covenant let the lender do?",
   "Why can't Lena's fund just approve its own bridge?",
   "What would a fair process for the bridge look like?"
  ],
  "intro": "Minion is popular, but inference costs are high. The company has venture debt and about five months of cash. You are company counsel.",
  "mail": [
   {
    "id": "d",
    "at": 0,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "Covenant problem",
    "body": "Hi,\n\nHana says cash dropped below the $150M minimum in the loan agreement last week. Please read the agreement tonight and tell me: is it a default, what notice do we owe the lender and by when, and what can the lender do? Make sure you give me the section numbers.\n\nThanks,\nDiane",
    "good": [
     "Find and cite the covenant, notice and default sections",
     "Say whether there's a cure period",
     "List lender remedies: acceleration, sweeping cash, default interest",
     "Recommend contacting the lender early about a waiver or amendment"
    ],
    "model": "Diane,\n\nShort answer: yes, it's likely a default.\n\n• Covenant (§ [x]): minimum cash of $150M, tested [monthly].\n• Notice (§ [y]): the company has to notify the lender within [z] business days of knowing about a default.\n• Cure: [none / X days].\n• Remedies (§ [w]): the lender can speed up repayment, charge default interest, and use its control over the bank accounts.\n\nRecommendation: call the lender before the notice deadline and ask for a waiver or a lower minimum. Lenders usually prefer to negotiate rather than enforce.",
    "follow": {
     "from": "Diane Okafor",
     "body": "Thanks. Good job on the section numbers. Set up the lender call for Thursday.\n\nD."
    }
   },
   {
    "id": "l",
    "at": 7,
    "from": "Lena Ortiz",
    "role": "General partner, Kestrel Capital",
    "subject": "Bridge offer",
    "body": "Hi,\n\nKestrel and Juniper are willing to bridge the company with $300M in notes. Terms: the notes convert at the next round with a 2x liquidation preference. We'd like a board vote this week. I'll be presenting it.\n\nLena",
    "good": [
     "Recognize the conflict: the bridge investors have directors on the board",
     "Recommend a process: independent director or special committee, outside offers, a rights offering to all holders",
     "Note the lender's consent may be needed for new debt",
     "Keep the tone neutral; send it to Diane"
    ],
    "model": "Lena,\n\nThank you. The company appreciates the support. Because Kestrel and Juniper both have directors on the board, we'll recommend that the board use a process that protects everyone. That could mean the independent director leading, a look at other options, and possibly offering the notes to all holders. We'll also check whether the lender needs to consent.\n\nI'll get back to you on timing after I've spoken with Diane.\n\nBest,\n[You]",
    "follow": {
     "from": "Lena Ortiz",
     "body": "Understood. We expected that. A rights offering is fine with us.\n\nL."
    }
   },
   {
    "id": "b",
    "at": 14,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Lender wants more",
    "body": "The lender says they'll waive the covenant if we give them more warrants and add a clause saying they can call the loan if \"investors stop supporting the company.\" Should I just sign? We need the cash.\n\nB.",
    "good": [
     "Explain the investor-abandonment clause: it hands the lender a trigger the company doesn't control",
     "Note the cost of the extra warrants",
     "Suggest negotiating: a time-limited waiver or a lower covenant",
     "Don't let him sign before the board sees it"
    ],
    "model": "Hi Bernard,\n\nPlease don't sign yet. Two things to know:\n\n• The \"investors stop supporting\" clause lets the lender call the loan based on what Kestrel and Juniper decide, which the company doesn't control. That's a serious risk right now.\n• More warrants mean more dilution for everyone.\n\nWe can push for a waiver without that clause, or a lower cash minimum for six months. The board should see the final terms before anyone signs. I'll set up a call with Diane today.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Got it, not signing. Call today works.\n\nB."
    }
   }
  ]
 },
 "11": {
  "skill": "Advise the board, not a person. Did you show who gets what, and who has a conflict?",
  "debrief": [
   "Run the waterfall at $600M. The last round valued the company at $10B. What does the common get?",
   "Why is Bernard's retention package a problem for the board?",
   "What do Lena's fund's interests look like compared with the common's?",
   "What process would you recommend?"
  ],
  "intro": "About six weeks of cash left. Two offers are on the table: a stock sale below the last valuation and an acqui-hire. You are company counsel.",
  "mail": [
   {
    "id": "d",
    "at": 0,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "Two offers",
    "body": "Hi,\n\nWe have two offers: a $600M stock purchase and an acqui-hire worth about $150M to the company plus jobs for the engineers. Please run both through the waterfall and send me a one-page memo for the board: who gets what, and the process you'd recommend. Make sure you explain the preferences so the board follows.\n\nThanks,\nDiane",
    "good": [
     "Use the waterfall: debt first, then preferences, then common",
     "Show that common may get little or nothing in the acqui-hire",
     "Flag the conflicts: management packages and preferred versus common (Trados)",
     "Recommend a process: independent director, outside advice, a record of options considered"
    ],
    "model": "Diane,\n\nWho gets what (from the waterfall):\n• $600M sale: the lender is paid first, then the preferred takes its preferences, which leaves the common about [figure].\n• Acqui-hire: after the lender and preferences, the common gets about [figure], and most of the value goes to the engineers as new pay.\n\nProcess: the board should rely on the independent director, look at alternatives, record why it chose what it did, and deal openly with management's retention packages. When the preferred and common have different interests, the directors owe their duties to the common too.",
    "follow": {
     "from": "Diane Okafor",
     "body": "Nice. Add one line on the timing risk and it's ready.\n\nD."
    }
   },
   {
    "id": "b",
    "at": 6,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Personal question",
    "body": "The buyer offered me a $25M retention package and a VP title if we take the $600M deal. The rest of the team gets a lot less. That's normal, right? Should I tell the board?\n\nB.",
    "good": [
     "Yes, he must disclose it to the board",
     "Explain why: a personal benefit creates a conflict in his vote",
     "You represent the company; he should get his own lawyer for the package",
     "Suggest the board consider a management carve-out or retention plan"
    ],
    "model": "Hi Bernard,\n\nYes, please tell the board, and before it votes. A $25M package that the other stockholders don't get is a personal interest in the deal, and the board needs to know to decide fairly. That protects you too.\n\nThe board may want to look at the retention terms across the team. Since I represent the company, please have your own lawyer review the offer.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Ok. I'll tell them Thursday. Kind of glad you said that.\n\nB."
    }
   },
   {
    "id": "a",
    "at": 12,
    "from": "Abigail Reyes",
    "role": "CTO and co-founder, Mostly Human AI",
    "subject": "The acqui-hire",
    "body": "If we take the acqui-hire, what happens to my unvested shares, the models I built, and my stock? Do the investors just take everything?\n\nAbigail",
    "good": [
     "Answer the general mechanics: unvested shares depend on the deal and any acceleration terms; the IP goes with the company's assets",
     "Explain the preference stack in plain words",
     "Be clear you represent the company; she needs her own lawyer for her position"
    ],
    "model": "Abigail,\n\nGenerally:\n• The models belong to the company, so they go with the deal.\n• Unvested shares depend on your stock agreement and the deal terms. Some agreements speed up vesting on a sale, and some don't.\n• In an acqui-hire, the price for the company is low, so after the lender and the investors' preferences, there may be little for the common, including you.\n\nI represent the company, so for your own position please talk to your own lawyer.\n\nBest,\n[You]",
    "follow": {
     "from": "Abigail Reyes",
     "body": "Understood. Thank you for not dressing it up.\n\nA."
    }
   }
  ]
 },
 "12": {
  "skill": "Liquidity without chaos. Did you match the right tool to each request?",
  "debrief": [
   "Why can't Eli just sell on a marketplace?",
   "Tender offer or negotiated secondary: which fits the company now?",
   "Does Marcus have registration rights? Where would you look?"
  ],
  "intro": "The Series B is closing. Employees and early investors want to sell. You are company counsel.",
  "mail": [
   {
    "id": "d",
    "at": 0,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "Employee liquidity",
    "body": "Hi,\n\nThe board wants to let employees sell some shares at the Series B. The Series B lead would buy up to $300M. Please send me a short comparison: a company-run tender offer versus a negotiated secondary. Who can take part, what information they need, and which securities rules apply. Make sure you explain this so the board follows.\n\nThanks,\nDiane",
    "good": [
     "Tender offer: open to a broad group, with Regulation 14E rules (open 20 business days, equal treatment)",
     "Negotiated secondary: a few sellers, faster, but fairness and information concerns",
     "Information: buyers and sellers should have the same information",
     "Note the 409A and tax effects",
     "Recommendation"
    ],
    "model": "Diane,\n\n• Tender offer: open to all eligible holders. Tender offer rules (Regulation 14E) apply, so it stays open 20 business days and everyone gets the same price and information. Fairer, but slower and more costly.\n• Negotiated secondary: a few chosen sellers. Faster and cheaper, but it can feel unfair to everyone else and still raises information issues.\n• Either way: sellers need an information package, and the price may affect the next 409A.\n\nRecommendation: a tender offer, given how many employees have asked.",
    "follow": {
     "from": "Diane Okafor",
     "body": "Thanks. Good job. Board will like the recommendation.\n\nD."
    }
   },
   {
    "id": "e",
    "at": 6,
    "from": "Eli Brooks",
    "role": "Head of product, Mostly Human AI",
    "subject": "Selling on a marketplace?",
    "body": "Hey!\n\nA secondary marketplace says they'll buy my shares at $450. Better than the tender! Can I just go ahead? It's my stock. 🙂\n\nEli",
    "good": [
     "No: the bylaws and the ROFR and Co-Sale Agreement restrict transfers and require consent",
     "Explain the ROFR",
     "Mention that the company may decline transfers outside its program",
     "Represent the company; he can get his own advice"
    ],
    "model": "Hi Eli,\n\nNot without the company's consent. The bylaws restrict transfers of company stock, and the company has a right of first refusal on any sale. Many companies also decline transfers outside their own programs, to keep the cap table clean and the price consistent.\n\nThe board will decide on the tender offer soon. I'd wait for that. For your personal decision, check with your own adviser.\n\nBest,\n[You]",
    "follow": {
     "from": "Eli Brooks",
     "body": "Makes sense. I'll wait. 👍\n\nE."
    }
   },
   {
    "id": "m",
    "at": 12,
    "from": "Marcus Lee",
    "role": "Angel investor",
    "subject": "My IPO rights",
    "body": "Dear counsel,\n\nI understand an IPO may be coming. As an early investor I expect to sell all my shares on the first day, and I will also need DEMAND registration. Please confirm my registration rights under the \"Investors Agreement of Rights\" and the date I can sell.\n\nRegards,\nProf. Marcus Lee, PhD",
    "good": [
     "Check whether Marcus is party to the Investors' Rights Agreement and holds registrable securities",
     "Explain that demand rights belong to a group of holders, not one person, and usually start some time after the IPO",
     "Explain the lock-up: usually about 180 days",
     "Polite and firm; you represent the company"
    ],
    "model": "Dear Professor Lee,\n\nThanks for your note. I represent the company, so I can explain the documents but can't advise you personally.\n\n• Registration rights: these come from the Investors' Rights Agreement, and only holders who signed it have them. Demand rights must be exercised by a group of holders, not one person, and usually not until some time after an IPO.\n• Lock-up: in an IPO, early holders usually agree not to sell for about 180 days.\n\nThere's no IPO planned right now. If there is one, the company will contact all holders.\n\nBest regards,\n[You]",
    "follow": {
     "from": "Marcus Lee",
     "body": "Most disappointing. I shall consult my own counsel, who is very good.\n\nProf. Marcus Lee, PhD"
    }
   }
  ]
 },
 "13": {
  "skill": "Connect ideas to documents. Can you show where a big idea turns into a clause?",
  "debrief": [
   "Which thinker's idea best explains the 1x non-participating preference?",
   "Where does the power law show up in a term sheet?",
   "Is Bernard right to quote Thiel?"
  ],
  "intro": "No deal this week. Diane and the client have been reading.",
  "mail": [
   {
    "id": "b",
    "at": 0,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Read this on the plane!!",
    "body": "Just finished Zero to One. \"Competition is for losers!\" We should never raise a down round and stay private forever like the best companies. Can you put that in our charter? 😄\n\nB.",
    "good": [
     "Take the question seriously but answer it",
     "A charter can't prevent future financing, and a ban would hurt the company when it needs money",
     "Connect Thiel's idea (monopoly, long horizon) to what the documents actually do",
     "Light tone"
    ],
    "model": "Hi Bernard,\n\nGreat book. But no, we can't put that in the charter, and you wouldn't want it there. A ban on down rounds would block the company from raising money exactly when it might need it most.\n\nThiel's point is more about building something so different it has no real competition. The documents do reflect that long view: preferences and protective provisions are how investors protect themselves while waiting a long time for a big outcome.\n\nHappy to talk about it over coffee.\n\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Ha, ok, no charter amendment. Coffee yes!\n\nB."
    }
   },
   {
    "id": "p",
    "at": 6,
    "from": "Priya Raman",
    "role": "Senior associate, Hart & Lowell",
    "subject": "What do you think?",
    "body": "Hey,\n\nPick one thinker from this week's reading and one clause in our Series A documents. Three sentences: what the idea is, where it shows up in the clause, and whether the clause gets it right.\n\nNo citations needed. I just want to see you think.\n\nP.",
    "good": [
     "Pick one specific idea and one specific clause",
     "Explain the link clearly",
     "Take a position"
    ],
    "model": "Priya,\n\nPaul Graham says startups are built for growth, so a company either grows fast or fails. The protective provisions in our charter show investors worrying about the opposite risk: management taking the company somewhere slow and safe. I think the provisions get it mostly right, but the debt limit is too tight for a company that needs to spend to grow.\n\n[You]",
    "follow": {
     "from": "Priya Raman",
     "body": "Ooh, a take. I like it. Argue it at dinner.\n\nP."
    }
   }
  ]
 },
 "14": {
  "skill": "Use AI like a lawyer. Did you keep competence, confidentiality and judgment with you?",
  "debrief": [
   "What does ABA Formal Opinion 512 require before the firm uses AI on client documents?",
   "What's the risk in Bernard's AI-drafted consent?",
   "How should the bill reflect AI time savings?"
  ],
  "intro": "AI tools are everywhere, at the firm and at the client.",
  "mail": [
   {
    "id": "d",
    "at": 0,
    "from": "Diane Okafor",
    "role": "Partner, Hart & Lowell",
    "subject": "AI diligence",
    "body": "Hi,\n\nWe've been asked to run diligence on 200 customer contracts for a buyer of Mostly Human AI's assets, and the client asks if we can use an AI review tool to save fees. What do we need to do first? Make sure you cover what the ABA has said.\n\nThanks,\nDiane",
    "good": [
     "ABA Formal Opinion 512: competence, confidentiality, communication with the client, supervision, reasonable fees",
     "Check the tool's data terms (no training on client data, security)",
     "Get client consent where needed",
     "Lawyer review of the output",
     "Bill for actual time, not time saved"
    ],
    "model": "Diane,\n\nBefore we use the tool (ABA Formal Opinion 512):\n• Competence: we understand what it does well and badly, and a lawyer checks its output.\n• Confidentiality: the vendor can't train on or share client data. We check the terms and security, and get the client's informed consent if needed.\n• Communication: tell the client we're using it.\n• Supervision: the associates using it are trained and supervised.\n• Fees: bill for real time spent. We can't charge for time the tool saved.",
    "follow": {
     "from": "Diane Okafor",
     "body": "Thanks. Good job. Send me the vendor terms.\n\nD."
    }
   },
   {
    "id": "b",
    "at": 6,
    "from": "Bernard Walsh",
    "role": "CEO, Mostly Human AI",
    "subject": "Saved you some work!",
    "body": "I had an AI draft our board consent approving the asset sale, plus the bill of sale. Can you just give it a quick look and approve it today? Should save fees! 😄\n\nB.",
    "good": [
     "Thank him, but explain a lawyer still has to review it fully",
     "Spot the usual problems: wrong form, missing approvals (§ 271 stockholder vote), wrong names or numbers",
     "You're responsible for what you approve",
     "Give a realistic timeline"
    ],
    "model": "Hi Bernard,\n\nThanks, that may help. I'll need to review it properly, not just a quick look, because the company relies on it. An asset sale of this size also needs stockholder approval, not just the board, and AI drafts often miss that kind of step.\n\nI'll send comments tomorrow.\n\nBest,\n[You]",
    "follow": {
     "from": "Bernard Walsh",
     "body": "Ha, ok. It did look a little too easy.\n\nB."
    }
   }
  ]
 }
});
window.INBOX[4] = {
 skill: "Price it right, and explain it plainly. Did you tie each grant to the 409A, and tell each person what they can do and what it costs?",
 intro: "The $20M seed is in, payroll has started, and Mostly Human AI is hiring. You are company counsel. Reply to each email as it arrives.",
 debrief: [
 "What percent did you tell Dana, and why that denominator? Is she worse off as it falls?",
 "Bernard wanted to grant Farah at last year’s $0.18. Why couldn’t you use it, and what does a new 409A buy the company?",
 "Why is a common share worth about $2.28 when the funds paid about $7.30?",
 "Why does early exercise for QSBS cost Eli so much more now than a year ago? When does the QSBS window close?",
 "Should a company tell employees to exercise?",
 "Why does Nina get NSOs, not ISOs? What’s the tax difference?"
],
 mail: [
 {
  "id": "dn",
  "at": 0,
  "from": "Dana Park",
  "role": "First engineer, Mostly Human AI",
  "subject": "Sorry, a few questions!",
  "body": "Hi! Sorry to bother you!\n\nNow that I'm officially on payroll, I realized I don't really understand my equity. My offer letter says 250,000 options. A few questions:\n\n1. Is 250,000 a lot? What percent of the company is that?\n2. What's a strike price? Mine says $0.0001. Is that a typo??\n3. Do I own the shares now, or do I have to buy them?\n4. It also says \"four-year vesting with a one-year cliff.\" What falls off the cliff?\n5. If I leave, do I lose everything?\n\nSorry, that's a lot!\n\nDana\n\nP.S. Is it normal that the VCs paid about $7.30 a share and I pay $0.0001?",
  "good": [
   "Be warm: no question is dumb, and answer each one in plain English",
   "Percent: her options divided by fully diluted shares (all shares, all options, the unused pool, and the SAFEs as converted), about 1.8%. It falls as the company raises and hires, which is normal",
   "Strike: what she pays per share to buy, set at the 409A value of common on her grant date. Tiny because she was granted at formation",
   "Options are a right to buy, not shares. Buying all 250,000 costs about $25, but exercising can be taxed",
   "The cliff: nothing vests for a year, then 25% at once, then monthly. If she leaves, unvested options end and vested ones usually must be bought within 90 days",
   "P.S.: the funds bought SAFEs that will become preferred stock at about $7.30. Preferred has rights her common doesn't, and her price was set when the company was worth almost nothing",
   "The firm represents the company, so her personal tax choices go to her own adviser"
  ],
  "model": "Hi Dana,\n\nNot a bother at all. These are good questions. Here's how the company's plan works:\n\n1. About 1.8% of the company. That counts every share, every option and the seed investors' SAFEs as if they had already turned into stock (\"fully diluted\"). It will shrink as we raise money and hire. That's normal, and each share should be worth more.\n2. The strike is what you pay for each share when you buy. It's set at the value of a common share on the day of your grant, and you got yours when the company was brand new. Not a typo!\n3. Not yet. An option is a right to buy. Buying (\"exercising\") all 250,000 would cost about $25, but it can trigger tax, so talk to a tax adviser before you do.\n4. Nothing vests in your first year. On your one-year date, 25% vests at once, and the rest vests monthly over the next three years.\n5. No. If you leave, the unvested part ends, but you keep what has vested. You usually have 90 days after you leave to buy those shares.\n\nOn the P.S.: yes, that's normal. The seed funds bought SAFEs that will turn into preferred stock at about $7.30 a share. Preferred gets paid back first in a sale and has rights your common stock doesn't. And your price was set when the company was worth almost nothing. Someone hired today will pay much more than you.\n\nI represent the company, so for what you should do personally, please talk to a tax adviser.\n\nBest,\n[You]",
  "follow": {
   "from": "Dana Park",
   "body": "This is SO helpful, thank you!! Printing it out. One more: what's a tax adviser? 😅 Kidding. Mostly.\n\nDana"
  }
 },
 {
  "id": "fv",
  "at": 6,
  "from": "Bernard Walsh",
  "role": "CEO, Mostly Human AI",
  "subject": "Farah's grant (can we use the old price?)",
  "body": "Hi,\n\nFarah, our new VP Sales, starts Monday. I told her 350,000 options. Can we grant them at $0.18 like Eli's? Our 409A from last spring is still under a year old, so we're covered, right?\n\nIf we need a new one, can the board (the three of us) just pick a number, like $0.50? The 409A firm wants $4K and three weeks.\n\nAlso, Farah's friend says the new number could be over $2. How can it jump from $0.18? And if the funds paid $7.30, why isn't it $7.30?\n\nBernard",
  "good": [
   "Lead with the answer: no grant at $0.18. Order a new 409A now and grant after it's in",
   "The $20M seed made the old 409A stale. The safe harbor needs an independent appraisal no more than 12 months old with nothing material since, and a round is the most material thing there is",
   "What the safe harbor buys: the IRS has to show the value was grossly unreasonable. Without it, the company has to defend its own number",
   "A strike below fair market value is a discounted option: it can't be an ISO, Farah is taxed on the spread as it vests, plus a 20% additional tax and interest, and the company has withholding and reporting exposure",
   "The board can't just pick $0.50 after a $20M round. The $4K appraisal is cheap insurance",
   "Why it jumped, and why it's below $7.30: the round is the best evidence of value, so the appraiser works back from the $100M cap. Common has no preference, no special rights and can't be sold, so it's worth a fraction of the preferred, here about $2.28",
   "Process: the board approves the grant at the 409A value on or after the report date, the offer letter says \"fair market value on the grant date\" rather than a number, and a new 409A comes every 12 months and after each round"
  ],
  "model": "Bernard,\n\nShort answer: no on $0.18, and no on picking a number. Let's order the new 409A today.\n\nWhy the old one doesn't work: a 409A protects us only if it's less than a year old and nothing big has happened since. A $20M round is as big as it gets. The funds just put a price on the company.\n\nWhat goes wrong if we use it: an option priced below the stock's real value can't be an ISO, and Farah gets taxed on the spread as it vests, plus a 20% penalty tax and interest. The company has its own withholding problem. A board-picked $0.50 has the same risk, with nothing to back it up. With an independent appraisal, the IRS has to prove the value was way off. That's what the $4K buys.\n\nWhy over $2, and why not $7.30: last year there was no round to price against. Now there is, so the appraiser works back from the $100M cap. But the funds will get preferred stock, which is paid first in a sale and has rights common doesn't, and common can't be sold. So common comes in at a fraction of the preferred price. I'd expect about $2.28.\n\nNext steps: I'll get the appraiser started. When the report is in, the board approves Farah's grant at that value. Her offer letter should say the strike is fair market value on the grant date, not a number. Please don't promise anyone a strike price.\n\n[You]",
  "follow": {
   "from": "Bernard Walsh",
   "body": "Ugh, fine. $4K it is. Farah will love that her strike is 12x Eli's. 🙃\n\nB."
  }
 },
 {
  "id": "ex",
  "at": 12,
  "from": "Eli Brooks",
  "role": "Head of product, Mostly Human AI",
  "subject": "Should we all exercise now?",
  "body": "Hi! 👋\n\nAt all-hands Bernard told everyone to exercise their options now \"so the QSBS clock starts,\" and said whoever waits is leaving money on the table.\n\nShould I? I have 200,000 options at $0.18, so $36K, which is most of my savings. Now that the new 409A is $2.28, is it too late? And should the company be telling people to do this?\n\nEli",
  "good": [
   "QSBS applies to stock, not options. The holding clock starts when he owns shares: at exercise, or at early exercise with an 83(b)",
   "The 2025 rules: 50% of the gain excluded after 3 years, 75% after 4, 100% after 5, up to $15M",
   "The company has to be a qualified small business when the stock is issued: no more than $75M in gross assets. After $20M raised it is. After the Series A it won't be, so shares bought later may not qualify",
   "Cost: $36K in cash, and tax on the spread. At the new 409A that's $2.10 a share, or $420K. For ISOs that counts for AMT; for NSOs it's ordinary income now",
   "The best time to exercise is right after the grant, when the spread is near zero. Now it costs real money",
   "The company can offer early exercise and explain the rules, but shouldn't push people. Employees can lose the cash if the company fails",
   "Bernard's all-hands advice is a problem. Fix it with a short, accurate note to the team, and tell everyone to see their own tax adviser"
  ],
  "model": "Eli,\n\nGood questions. I represent the company, so for your own decision please talk to a tax adviser. Here's how it works.\n\nQSBS only counts for stock, not options. Your clock starts when you buy the shares. Under the current rules, if you hold the stock for 3 years, half the gain is tax-free; at 4 years, 75%; at 5 years, all of it, up to $15M.\n\nThere's also a deadline nobody mentions. The company has to have $75M or less in assets when you buy the stock. Today it does. After a big round it won't, and shares you buy after that may not qualify. So there's a real reason to think about it now.\n\nThe cost: $36,000 in cash, plus tax on the gap between your $0.18 strike and the $2.28 value, which is $420,000. If your options are ISOs, that gap counts toward the alternative minimum tax. If they're NSOs, it's ordinary income now. A year ago the gap was almost zero, and exercising would have cost you $36,000 and no tax.\n\nIt's also real risk. If the company fails, the money is gone.\n\nOn your last question: the company can offer early exercise and explain the rules, but it shouldn't tell people what to do. I'll send Bernard a short note for the team that explains the trade-offs and points everyone to their own adviser.\n\n[You]",
  "follow": {
   "from": "Eli Brooks",
   "body": "Ok, $420K of AMT exposure was not in my plan. 😅 Talking to a tax person this week. Thanks for the note to the team, people were freaking out.\n\nE."
  }
 },
 {
  "id": "ad",
  "at": 18,
  "from": "Bernard Walsh",
  "role": "CEO, Mostly Human AI",
  "subject": "Equity for our advisor",
  "body": "Hi,\n\nI told Nina Shah, who ran growth at a big scheduling app, she'd get 0.5% as an advisor. She's helping with customers and says she'll introduce us to some VCs too.\n\nCan we just give her ISOs like everyone else? They seem better.\n\nAlso, do we have to file anything for all these grants?\n\nBernard",
  "good": [
   "ISOs are only for employees. Nina is an advisor, so she gets NSOs",
   "The difference: an NSO is taxed as ordinary income on the spread when exercised. An ISO has no regular tax at exercise (AMT may apply), and if held 2 years from grant and 1 year from exercise, the whole gain is long-term capital gain",
   "ISOs also have limits: $100K a year can first become exercisable, and they become NSOs 3 months after leaving",
   "Turn 0.5% into a share count (about 68,500 shares fully diluted). Market for an advisor is usually 0.25% to 0.5%, vesting over 2 years",
   "Paper it: a written advisor agreement with IP assignment and confidentiality, and board approval of the grant at the 409A price",
   "Rule 701 covers grants to advisors only for real services, not for helping raise money. Equity for VC introductions is a problem, and paying for intros can raise broker-dealer issues",
   "Every grant is a securities offering. Rule 701 exempts it if grants stay under the greatest of $1M, 15% of assets or 15% of the class in any 12 months. Plus state notice filings"
  ],
  "model": "Bernard,\n\nNina gets NSOs, not ISOs. ISOs are only for employees.\n\nThe difference, in short: with an NSO, she pays ordinary income tax on the gap between the strike and the stock's value when she exercises. With an ISO, there's no regular tax at exercise, and if the employee holds the shares long enough, the whole gain is taxed as capital gain. That's why ISOs seem better. But they come with limits, and advisors can't have them.\n\nFor Nina:\n• Grant a number of shares, not a percent. 0.5% is about 68,500 shares today. Market for an advisor is usually 0.25% to 0.5%, vesting over two years.\n• Sign an advisor agreement first, with IP assignment and confidentiality.\n• The board approves the grant at the new 409A price.\n\nOne thing to fix: the equity should be for her help with customers, not VC introductions. The exemption we rely on for employee and advisor grants (Rule 701) doesn't cover help raising money, and paying people for introductions to investors raises its own securities problems.\n\nFilings: every grant is technically a sale of securities. Rule 701 covers ours as long as we stay under its yearly limits, which we will. Some states want a short notice filing. I'll keep track.\n\n[You]",
  "follow": {
   "from": "Bernard Walsh",
   "body": "Ok, NSOs, customers only, and a real agreement. Nina says 0.4% over two years is fine. 👍\n\nB."
  }
 }
]
};

/* Founder departures joined the tax class (class 9). */
(function () {
  var I = window.INBOX, d = I.dep, t = I[9];
  delete I.dep;
  if (!d || !t) return;
  var last = Math.max.apply(null, t.mail.map(function (m) { return m.at || 0; }));
  t.intro = "It's the week before the Series B closes. Charlie has told the CEO he's leaving, and tax questions are arriving from all sides. You are company counsel. Reply to each email as it arrives.";
  t.mail = d.mail.concat(t.mail.map(function (m) { return Object.assign({}, m, { at: (m.at || 0) + 15 }); }));
  t.debrief = d.debrief.concat(t.debrief);
})();
