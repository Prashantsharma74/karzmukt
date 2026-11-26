export const services = [
  {
    num: "01",
    slug: "settlement",
    title: "Settlement guidance",
    text: "If EMIs have already slipped, we prepare a hardship file and ask the lender for a one-time closure figure. The bank or NBFC decides the number.",
    detail:
      "A one-time settlement is a written offer from your own lender to close an account for a stated amount. We organise the outstanding, the missed EMIs, and a short hardship note, then the request goes to that lender’s settlement desk. Their grid decides the figure. We do not quote a discount in advance.",
    fits: "Personal loans and credit cards where payments have already stopped, and you can gather a lump sum if a figure is agreed.",
  },
  {
    num: "02",
    slug: "harassment",
    title: "Harassment record",
    text: "Abusive calls, threats, and visits to your workplace can be written down and raised under the RBI fair-practice rules and the lender’s own grievance desk.",
    detail:
      "A genuine debt can still be collected. Abuse cannot. We help you log the number, the time, what was said, and who was contacted, then point that record at the lender’s grievance office and, where it fits, the RBI complaint route. A lawful reminder to pay can still come.",
    fits: "Calls or visits that threaten, shame you at work, or contact family and colleagues who are not the borrower.",
  },
  {
    num: "03",
    slug: "notices",
    title: "Notice support",
    text: "A recall notice, arbitration note, or cheque-bounce summons needs a proper reply. We help you brief a lawyer with the facts, dates, and papers.",
    detail:
      "Deadlines on a recall notice, an arbitration note, or a cheque-bounce matter are real. We sort the dates, the loan papers, and the cheque or notice so a lawyer can reply in time. Court appearances stay with that lawyer. This desk does not stand in for one.",
    fits: "A written notice is already in the house, or a Section 138 cheque-bounce matter has started.",
  },
  {
    num: "04",
    slug: "restructuring",
    title: "Restructuring advice",
    text: "When income is steady, a longer EMI can be the cleaner path. We say so plainly instead of pushing a settlement you do not need.",
    detail:
      "If you are still paying, stretching the EMI often keeps a cleaner credit report than a settlement. We look at income, the remaining tenure, and the rate, and say whether to ask the lender for a revised instalment. The account stays live. Interest usually keeps running.",
    fits: "Income is steady, EMIs are current or only briefly late, and you want the account to stay open rather than be marked settled.",
  },
  {
    num: "05",
    slug: "priority",
    title: "Which loan first",
    text: "Credit cards, app loans, and personal loans do not all deserve the same urgency. We rank them by notices, interest, and family exposure.",
    detail:
      "When several accounts are overdue, paying a little on each one often does nothing. We rank them by who has sent a notice, which rate is compounding fastest, and which calls have reached your family. Secured loans against a house or vehicle are flagged separately, because the lender can act on the asset.",
    fits: "More than one personal loan, card, or app loan, and you cannot clear all of them at once.",
  },
  {
    num: "06",
    slug: "after-closure",
    title: "After closure",
    text: "A settled account can stay on your credit report. We explain what to ask the lender for, and what rebuilding a score actually takes.",
    detail:
      "Closing a file means keeping the lender’s letter: a settlement letter or a no-dues letter, in their name. A settled or written-off status can stay on the credit report and pull the score down for a period. We explain what to ask for, what the bureau may still show, and the ordinary steps that rebuild a score afterwards.",
    fits: "A lender has agreed a figure, or you already hold a closure letter and want to know what it does to the report.",
  },
] as const;

export const steps = [
  {
    title: "You share the real numbers",
    text: "Outstanding, lender name, missed EMIs, and whether a notice has arrived. No branch visit.",
  },
  {
    title: "We name the path",
    text: "Settlement, a revised EMI, a legal reply, or “not yet”. You see the reason in writing.",
  },
  {
    title: "Fee before work",
    text: "Professional fees are quoted in a service note before negotiation starts. Consultation on the form is free.",
  },
  {
    title: "Paper, or a clear no",
    text: "If the lender agrees, you should receive their settlement or no-dues letter. If they refuse, we tell you that too.",
  },
] as const;

export const scenarios = [
  {
    tag: "Personal loan",
    title: "Calls after six missed EMIs",
    text: "A salaried borrower stops paying a personal loan, then gets morning calls to family. The useful first step is a written hardship note to the lender, plus a record of any abusive calls.",
  },
  {
    tag: "Credit card",
    title: "Dues that grew past the limit",
    text: "Card interest and late fees can dwarf the original spend. A one-time figure is sometimes discussed once the account is already in a recovery bucket. It is the lender’s offer, not a discount we can promise.",
  },
  {
    tag: "Legal paper",
    title: "A notice is already in the house",
    text: "Ignoring a cheque-bounce or arbitration notice makes the file worse. The case needs dates, the cheque or loan agreement, and a lawyer who can reply inside the deadline.",
  },
] as const;

export const faqs = [
  {
    q: "What is Karz Mukt?",
    a: "Karz Mukt is a debt-resolution desk for people in India. We help you organise a personal loan, credit card, or recovery dispute, and decide whether to seek a settlement, a revised EMI, or a legal reply. We are not a bank, NBFC, or lender, and we do not pay your dues for you.",
  },
  {
    q: "Is loan settlement legal?",
    a: "A settlement is legal when the lender agrees in writing to close the account for a stated amount. Verbal promises from a recovery agent are not a settlement. Keep the lender’s letter.",
  },
  {
    q: "Can you guarantee a 50% or 70% reduction?",
    a: "No. Anyone who guarantees a cut is guessing. Banks and NBFCs set their own settlement grids. The calculator on this site shows an illustrative band so you can see the shape of a deal, not a quote.",
  },
  {
    q: "Will this stop recovery calls?",
    a: "A legal request and a complaint to the lender’s grievance office can stop abusive conduct. It does not erase a genuine debt, and a lawful reminder to pay can still come.",
  },
  {
    q: "What happens to my credit score?",
    a: "A settled or written-off account is usually reported to the credit bureaus and can pull the score down for a period. Paying the full outstanding keeps a cleaner report. We explain that trade-off before you choose.",
  },
  {
    q: "Do I have to visit an office?",
    a: "No. The first case file is online. If a notice needs a local advocate, we say which papers that advocate will need. Court appearances are a lawyer’s work, arranged separately.",
  },
  {
    q: "What do you charge?",
    a: "Reading the eligibility form is free. Settlement support, notice drafting support, and follow-up with a lender are paid work. The fee, what it covers, and what it does not cover go into a service note before you pay.",
  },
  {
    q: "Which debts can you look at?",
    a: "Personal loans, credit cards, and many NBFC loans. Home loans and vehicle loans are secured. The lender can still act on the property or vehicle, so those files need a different plan. We will say if your case is outside what this desk handles.",
  },
] as const;

export const loanKinds: { id: string; label: string }[] = [
  { id: "personal", label: "Personal loan" },
  { id: "credit_card", label: "Credit card" },
  { id: "business", label: "Business loan" },
  { id: "vehicle", label: "Vehicle loan" },
  { id: "consumer", label: "Consumer / app loan" },
  { id: "multiple", label: "More than one loan" },
];

export const lenders = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
  "Bank of Baroda",
  "IDFC First Bank",
  "IndusInd Bank",
  "Yes Bank",
  "Bajaj Finance",
  "Tata Capital",
  "Aditya Birla Finance",
  "Hero FinCorp",
  "Other NBFC",
];
