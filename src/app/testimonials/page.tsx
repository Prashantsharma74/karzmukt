import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Example Borrower Situations | Karz Mukt Desk",
  description:
    "Illustrative cases—missed EMIs, recovery pressure, notices—not named client reviews or promised settlements. See how a debt desk typically reads a file.",
  path: "/testimonials",
});

const examples = [
  {
    tag: "Example · personal loan",
    title: "Six missed EMIs, and the calls have reached home",
    text: "A salaried borrower stops a personal loan after a job gap. Morning calls start going to a parent. The useful first step is a written hardship note to the lender, plus a dated record of any abusive calls. Whether the bank offers a figure is still the bank’s decision.",
  },
  {
    tag: "Example · credit card",
    title: "The card bill is mostly interest now",
    text: "A card that started as a small spend is now a revolving balance of late fees. A one-time figure is sometimes discussed once the account is already with recovery. It can also be reported as settled. The example exists to show the trade-off, not to predict a discount.",
  },
  {
    tag: "Example · still paying",
    title: "Income is back, and settlement would be the wrong ask",
    text: "Someone is only one EMI behind and the salary has resumed. A longer instalment may keep the account cleaner than a settlement mark. The desk’s job in this situation is to say so, even if a settlement sounds more dramatic.",
  },
  {
    tag: "Example · a notice",
    title: "The paper on the table has a date",
    text: "A recall or cheque-bounce page arrives while calls continue. The calls feel louder. The date on the paper matters more. The file needs every page of the notice and a lawyer for the reply. Ignoring it because an agent promised “we will manage” is how these examples get worse.",
  },
  {
    tag: "Example · several loans",
    title: "Paying a little to everyone, and moving none of them",
    text: "A personal loan, two cards, and an app loan. Small payments go out each month and every caller still calls. Ordering the accounts — notice first, then the fastest interest, then the noise — is the point of the example. A house or vehicle loan would sit above all of them.",
  },
  {
    tag: "Example · after payment",
    title: "The money was paid, and a letter never arrived",
    text: "Someone paid an agent and kept only a chat screenshot. Months later a bureau still shows the account open. The example is why we ask for the lender’s own settlement or no-dues letter, and why a screenshot is not that letter.",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      <main className="page-enter">
        <section className="hero">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <p className="kicker">Examples, not reviews</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight text-ink md:text-6xl">
              Situations the desk is built for. Not quotes from people we invented.
            </h1>
            <p className="hero-lede">
              These cards are teaching examples. They are not testimonials, not star ratings, and not proof that a
              lender reduced anyone’s dues. If your file looks like one of them, the next step is still a reading of
              your own numbers.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-2 md:px-6">
          {examples.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <article className="scenario-card h-full">
                <p className="kicker">{item.tag}</p>
                <h2 className="mt-3 font-display text-3xl leading-tight">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-soft">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </section>
        <section className="px-4 pb-14 md:px-6">
          <div className="cta-band hero-wash mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-4xl leading-tight">Your file is not an example until it is written down.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-cream/80">
              Send the lender and the outstanding, or write a short note first. We will tell you if the situation is
              even one we should take.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/eligibility" className="btn btn-gold">
                Check your case
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Contact the desk
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
