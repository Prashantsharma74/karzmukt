import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Karz Mukt — India's Debt Resolution Desk",
  description:
    "Learn how Karz Mukt helps Indian borrowers organise loan files, choose settlement or EMI paths, and speak to lenders with clear paper—not promises of a waiver.",
  path: "/about",
});

const principles = [
  {
    title: "The lender decides the number",
    text: "A settlement, a revised EMI, or a refusal comes from the bank or NBFC. We prepare the file and say what is realistic. We do not invent a discount and then hope.",
  },
  {
    title: "Paper before pressure",
    text: "Calls feel urgent. Letters close accounts. We would rather send one clear note than ten anxious phone calls that leave you with nothing to keep.",
  },
  {
    title: "You can stop",
    text: "The first reading is free. After that, a service note names the work and the fee. If you do not accept it, the lender is not contacted. You are not locked into a programme.",
  },
  {
    title: "A score is part of the choice",
    text: "Settling can mark an account for years. Paying in full, when you can, leaves a cleaner report. We say that before money moves, not as a surprise afterwards.",
  },
];

const week = [
  {
    day: "Day 1",
    title: "The numbers land",
    text: "You send a name, a city, the lender, and what is still due. An advisor reads it. Nothing is written to the bank yet.",
  },
  {
    day: "Day 2",
    title: "A path is named",
    text: "Settlement, a longer EMI, a notice reply, a harassment record, or “not yet”. You hear the reason, including when the path is a poor fit.",
  },
  {
    day: "Day 3",
    title: "The note, if you want the work",
    text: "The fee, the account we will touch, and what we will not do go into a short service note. You accept it or you do not.",
  },
  {
    day: "After that",
    title: "The file moves, or it waits",
    text: "Papers are asked for only when the path needs them. Updates show on your tracker. If the lender says no, you are told that in plain words.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="page-enter">
        <section className="hero">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <p className="kicker">About the desk</p>
            <h1 className="contact-hindi">कर्ज़ की बात, साफ़ शब्दों में।</h1>
            <p className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ink md:text-5xl">
              Karz Mukt sits between a worried borrower and a lender that has already stopped listening.
            </p>
            <p className="hero-lede">
              We are not a bank. We do not lend, and we do not pay your dues. We help you put a personal loan, a credit
              card, or a recovery dispute into a file a person can act on: a settlement request, a revised EMI, a reply
              to a notice, or a record of calls that crossed the line.
            </p>
          </div>
        </section>

        <nav className="chapter-nav" aria-label="On this page">
          <div className="chapter-nav-inner">
            <a href="#why">Why we exist</a>
            <a href="#principles">How we work</a>
            <a href="#week">A file’s first days</a>
            <a href="#refuse">What we refuse</a>
            <a href="#desk">Who holds the file</a>
          </div>
        </nav>

        <section id="why" className="chapter">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <Reveal>
              <p className="kicker">Why we exist</p>
              <h2 className="mt-2 max-w-3xl font-display text-4xl leading-tight">
                Most people in this spot are not looking for a lecture. They are looking for the next true step.
              </h2>
              <div className="mt-6 grid gap-6 text-base leading-7 text-soft lg:grid-cols-2">
                <p>
                  A missed EMI turns quickly into calls, then into calls to family, then into a letter that uses words
                  like recall, arbitration, or cheque bounce. The borrower is told, often by the same agent, to pay a
                  number today or lose everything tomorrow. Some of that is pressure. Some of it is a real deadline.
                  Telling those apart is the whole job.
                </p>
                <p>
                  Karz Mukt was built for that moment. The homepage calculator shows the shape of a settlement so you
                  can see it is not magic. This desk then does the slower part: reading your numbers, naming a path,
                  and, only if you ask, putting that path on paper for the lender. The name means debt-free. The work
                  is narrower than the name. Freedom here means a closed file you can prove, or an honest no.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="principles" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <Reveal>
            <p className="kicker">How we work</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight">Four rules we do not bend for a sale.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="who-card h-full">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="week" className="chapter">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="kicker">A file’s first days</p>
              <h2 className="mt-2 font-display text-4xl leading-tight">Slow on purpose. Fast only where a date is real.</h2>
              <p className="mt-4 leading-7 text-soft">
                A notice has a clock. A feeling of panic does not. We move quickly when a reply date is printed on
                paper, and we refuse to rush a settlement just because an agent is loud. This is the ordinary rhythm
                of a new file. Your case can be shorter or longer. The tracker shows which day you are actually on.
              </p>
            </Reveal>
            <div className="about-week">
              {week.map((item, index) => (
                <Reveal key={item.day} delay={index * 70}>
                  <article>
                    <p className="step-index">{item.day}</p>
                    <h3 className="mt-1 font-display text-2xl">{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="refuse" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <Reveal>
            <p className="kicker">What we refuse</p>
            <h2 className="mt-2 max-w-3xl font-display text-4xl leading-tight">
              The promises that make this market feel unsafe are the ones we will not make.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Reveal>
              <article className="who-card who-card-quiet h-full">
                <h3 className="font-display text-2xl">No guaranteed cut</h3>
                <p className="mt-3 text-sm leading-7">
                  Anyone who promises 50 or 70 percent off, before your lender has seen the file, is guessing with your
                  fear. We show an illustration. The letter, if it comes, is theirs.
                </p>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="who-card who-card-quiet h-full">
                <h3 className="font-display text-2xl">No new loan</h3>
                <p className="mt-3 text-sm leading-7">
                  We do not top up, consolidate into a fresh loan, or hold your money to “pay the bank later”. If money
                  is due to a lender, it goes to that lender, against their written terms.
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className="who-card who-card-quiet h-full">
                <h3 className="font-display text-2xl">No fake calm</h3>
                <p className="mt-3 text-sm leading-7">
                  We will not tell you to ignore a summons, to hide from a secured loan on your house or vehicle, or to
                  treat an abusive call and a lawful reminder as the same thing.
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <section id="desk" className="chapter">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <Reveal>
              <p className="kicker">Who holds the file</p>
              <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight">Three roles. None of them is a lender.</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              <Reveal>
                <article className="who-card h-full">
                  <p className="service-kicker">01</p>
                  <h3 className="mt-2 font-display text-2xl">You</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">
                    The amounts, the dates, and the papers have to be true. You choose whether to accept a figure, a
                    longer EMI, or a stop. The tracker is yours to open with the reference and the mobile you gave.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={80}>
                <article className="who-card h-full">
                  <p className="service-kicker">02</p>
                  <h3 className="mt-2 font-display text-2xl">The advisor</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">
                    Reads the file, names the path, drafts the hardship note or the grievance record, and keeps the
                    update you see. Speaks Hindi or English, whichever you asked for on the form.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={160}>
                <article className="who-card h-full">
                  <p className="service-kicker">03</p>
                  <h3 className="mt-2 font-display text-2xl">A lawyer, when paper demands one</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">
                    A recall, an arbitration note, or a cheque-bounce summons needs someone admitted to practise. We
                    brief them. They reply or appear. We do not pretend to be that person in court.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 md:px-6">
          <div className="cta-band hero-wash mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              If this is the kind of help you wanted, start with the numbers.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-cream/80">
              Or write a short note first. Either way, a person reads it before any lender is told you called.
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
