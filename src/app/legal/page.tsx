import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Disclosures — Karz Mukt Debt Desk",
  description:
    "Karz Mukt is a borrower advisory desk in India, not a bank or NBFC. Fees, limitations, privacy, and what we cannot promise about settlements or credit scores.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <>
      <Header />
      <main className="page-enter mx-auto max-w-3xl px-4 py-12 md:px-6">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Terms</p>
        <h1 className="mt-2 font-display text-5xl">What this desk is, and is not.</h1>
        <div className="mt-8 space-y-6 text-sm leading-7 text-soft">
          <p>
            Karz Mukt is a debt-settlement and borrower-advisory desk for residents of India who are 18 or older. It is
            not a bank, NBFC, or lender. It does not issue loans, collect deposits, or pay a borrower’s dues.
          </p>
          <p>
            Reading the eligibility form is free. Paid work, if you choose it, is described in a service note before
            any fee is taken: what will be done, what will not, and that a lender can refuse a settlement.
          </p>
          <p>
            Figures on the homepage calculator are illustrations based on a wide band sometimes discussed for stressed
            unsecured loans. They are not an offer, a prediction, or a promise. Only a written communication from your
            own lender can change what you owe.
          </p>
          <p>
            A settled account can be reported to credit bureaus and can lower a score. Recovery of a genuine debt is
            lawful. This desk can help record abusive conduct and point a file toward the lender’s grievance process.
            Court replies and appearances are a lawyer’s work.
          </p>
          <p>
            You are responsible for the accuracy of the amounts, lender names, and papers you share. False information
            can make a negotiation or a legal reply fail.
          </p>
          <p>
            These terms are a starting point for the product. Have a lawyer admitted in India review them, your fee
            agreement, and your company registration before you take a paying client.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
