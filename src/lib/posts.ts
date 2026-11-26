export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  topic: string;
  paragraphs: string[];
};

export const posts: Post[] = [
  {
    slug: "settlement-or-longer-emi",
    title: "A longer EMI and a settlement are not the same relief",
    dek: "One keeps the account alive. The other tries to close it for a lump sum the lender must agree in writing.",
    date: "12 March 2026",
    topic: "Settlement",
    paragraphs: [
      "When an EMI starts to hurt, the first offer people hear is a smaller instalment stretched over more months. That can be a real kindness if income is steady and only a month or two has slipped. It is also a longer loan. Interest usually keeps running. The account stays on the books. You feel lighter this month and pay more by the end.",
      "A one-time settlement is a different request. You ask the lender to close the account for a stated amount, often because payments have already stopped and a recovery desk is involved. The bank or NBFC decides whether to offer a figure at all. Until their letter names the account, the amount, and the date, nothing is closed. A sentence from a recovery agent on the phone is not that letter.",
      "The credit report treats the two paths differently. A live, revised EMI can remain an open account in good standing if you pay it. A settled or written-off account is often reported as such, and the score can fall for a period even after you have paid. Paying the full outstanding, when you can, leaves a cleaner line than a settlement. That trade-off belongs in the conversation before money moves.",
      "Karz Mukt will say which path fits the file in front of us. If you are still paying and income is about to resume, we will not dress a longer EMI up as a waiver. If many instalments are already gone, we will not pretend a small revised EMI is likely to be accepted. The illustration on the homepage is a teaching band, not a quote.",
      "Bring the lender’s name, the latest outstanding, and how many payments were missed. The first reading is free. No one writes to the lender until you accept a service note that says what the work is, and what it cannot promise.",
    ],
  },
  {
    slug: "recovery-calls",
    title: "What to write down when recovery calls cross the line",
    dek: "A genuine debt can still be asked for. Threats, workplace visits, and calls to relatives are a separate record.",
    date: "2 April 2026",
    topic: "Calls",
    paragraphs: [
      "Collection calls are allowed when money is due. What is not allowed, under the fair-practice rules lenders already have to follow, is abuse: threats, shame at your office, late-night harassment, or pressure on people who never signed the loan. Those calls feel like the whole case. They are not. The dues and the conduct should be written as two different things.",
      "A useful record is dull. Note the number, the date, the rough time, the words used, and who else was contacted. A week of notes beats a year of anger with no dates. Screenshots help if you still have them. You do not need a perfect diary to start.",
      "That note can go to the lender’s own grievance office. Where the conduct is serious, the RBI complaint route is the next public door. Neither step deletes the debt. A polite reminder can still come. The point is to stop the part that sits outside the rules, and to stop answering panic with panic.",
      "If a written notice arrives while the calls continue, the notice has its own deadline. A harassment record does not answer a summons. Keep the papers apart, and do not ignore a date printed on a legal page because the calls feel louder.",
    ],
  },
  {
    slug: "when-a-notice-arrives",
    title: "When a notice arrives, read the date before the tone",
    dek: "A recall, an arbitration note, and a cheque-bounce summons are not the same document as a collection SMS.",
    date: "18 April 2026",
    topic: "Notices",
    paragraphs: [
      "A message that says “pay today” and a notice that names a section, a forum, or a hearing date are different objects. The first is pressure. The second has a clock. Missing a reply date does more harm than a plain, slightly imperfect reply sent on time.",
      "Start by reading who sent it, which account it names, and what it asks you to do by when. Keep every page, including the last one. The deadline and the office that must be answered are often not on the cover. If you still have the envelope, the date on it matters too.",
      "A recall notice, an arbitration note, and a cheque-bounce complaint under Section 138 do not share one answer. Cheque-bounce matters follow their own procedure. They are not closed by paying cash to an agent without a receipt from the lender, and they are not closed by staying silent.",
      "Karz Mukt can line up the facts a lawyer needs: the agreement, the statement, the cheque if there is one, and the dates you paid. A lawyer admitted to practise drafts the reply or appears. This desk does not stand in court in their place. If you are unsure what the paper even is, send all of it. Guessing the category is how deadlines get missed.",
    ],
  },
  {
    slug: "after-the-account-is-settled",
    title: "After a settlement, keep the letter and expect the report to lag",
    dek: "The account is closed when the lender’s letter says so. The credit bureau may tell a slower story.",
    date: "9 May 2026",
    topic: "Credit report",
    paragraphs: [
      "People expect quiet the day they pay. What you should hold instead is paper: a settlement letter or a no-dues letter, on the lender’s letterhead, naming the account and the amount. Agents lose chat messages. Years later, another bank may ask what happened to that loan. The letter is the answer.",
      "A settled or written-off status is usually sent to the credit bureaus. The score often drops. The mark can remain for a period even though you have paid. That is not a glitch you can talk away. It is how settled accounts are commonly reported. Paying the full outstanding, when you are able, avoids that mark. We say this before you choose a settlement, not after the money has moved.",
      "Rebuilding is ordinary and slow. No new missed payments. Credit, if you use it, used lightly and paid on time. A dispute is worth filing only when the report is wrong, for example if a closed account is still shown as open and overdue. A bureau will not delete a true settled status because the stress is over.",
      "If a demand arrives after you believe the loan is finished, do not argue from memory. Put the letter next to the demand and ask the lender, in writing, which account they think is still due. Karz Mukt can help you read those two papers side by side. We do not sell a score, and we do not promise a date on which it will recover.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
