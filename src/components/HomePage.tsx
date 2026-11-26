import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { scenarios, services, steps } from "@/lib/content";

export function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="hero-copy">
            <p className="kicker">India · Borrowers, not lenders</p>
            <h1 className="hero-hindi">कर्ज़ से आज़ादी, कागज़ के साथ।</h1>
            <p className="hero-title font-display">Close the loan properly, or do not close it at all.</p>
            <p className="hero-lede">
              Personal loans, credit cards, recovery calls, and legal notices. Karz Mukt helps you pick a lawful next
              step: a written settlement, a revised EMI, or a reply drafted with a lawyer. The lender still decides the
              figure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/eligibility" className="btn btn-forest">
                Check your case
              </Link>
              <Link href="/track" className="btn btn-quiet">
                Track a case
              </Link>
            </div>
            <ul className="trust-row">
              <li>Free first reading</li>
              <li>Fee quoted before work</li>
              <li>No guaranteed waiver</li>
            </ul>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <Reveal>
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="kicker">The difference</p>
            <h2 className="mt-2 font-display text-4xl leading-tight">A longer EMI is not the same as ending the debt.</h2>
          </div>
          <p className="text-sm leading-7 text-soft">
            Stretching a loan can lower this month’s bill and increase what you pay overall. A one-time settlement tries
            to close the account for a lump sum the lender accepts. Both are lawful. They are not interchangeable, and
            neither is a trick to make a real debt disappear.
          </p>
        </div>
        </Reveal>
        <Reveal delay={80}>
        <div className="compare">
          <table>
            <thead>
              <tr>
                <th> </th>
                <th>Revised EMI</th>
                <th>One-time settlement</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Monthly bill", "Often lower", "Replaced by a lump sum, sometimes in 1–3 parts"],
                ["Total interest", "Usually keeps running", "Part of what the lender may waive"],
                ["When it fits", "Income is steady", "EMIs have already slipped"],
                ["Credit report", "Account can stay live", "Often marked settled or written off"],
                ["What closes it", "The original contract", "A letter from that lender"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </Reveal>
      </section>

      <section id="services" className="bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="kicker">Services</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight">One desk for the mess around an unpaid loan.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.num} delay={index * 70}>
              <Link href={`/services#${service.slug}`} className="service-card">
                <p className="font-display text-2xl text-gold">{service.num}</p>
                <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-soft">{service.text}</p>
                <span className="service-more">Read this service</span>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <p className="kicker">How a file moves</p>
        <h2 className="mt-2 font-display text-4xl">Four steps. You can stop after any of them.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80}>
            <article className="step-card">
              <p className="step-index">0{index + 1}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-6">{step.text}</p>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mint/60 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="kicker">Example files</p>
          <h2 className="mt-2 font-display text-4xl">What people bring. These are situations, not claims.</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {scenarios.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
              <article className="scenario-card">
                <p className="text-xs uppercase tracking-[0.16em] text-leaf">{item.tag}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-soft">{item.text}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <Reveal>
        <p className="kicker">Questions</p>
        <h2 className="mt-2 font-display text-4xl">Before you send your numbers.</h2>
        <div className="mt-6">
          <FaqList />
        </div>
        </Reveal>
      </section>

      <section className="px-4 pb-16 md:px-6">
        <Reveal>
        <div className="cta-band hero-wash mx-auto max-w-6xl text-cream">
          <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
            Bring the outstanding, the lender’s name, and what the calls have been like.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-cream/75">
            You get a case reference immediately. An advisor reads it before anyone contacts a bank on your behalf.
          </p>
          <Link
            href="/eligibility"
            className="btn btn-gold mt-6"
          >
            Open a case file
          </Link>
        </div>
        </Reveal>
      </section>
    </main>
  );
}
