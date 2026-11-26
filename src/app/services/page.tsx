import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { chapters, papers } from "@/lib/service-chapters";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Loan Settlement & Borrower Services | Karz Mukt",
  description:
    "Settlement files, recovery harassment records, notice replies, EMI restructuring, and multi-loan triage. Fees quoted before lender contact—no bank guarantees.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="page-enter">
        <section className="hero">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <p className="kicker">The long version</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight text-ink md:text-6xl">
              What this desk actually does with a loan file.
            </h1>
            <p className="hero-lede">
              The homepage only names the work. This page is the rest of it: who should write to us, how each path
              differs, what you will be asked to send, and where a fee begins. Read it before you open a case. Nothing
              here is a promise that a bank will agree.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/eligibility" className="btn btn-forest">
                Check your case
              </Link>
              <a href="#who" className="btn btn-quiet">
                Start with who it is for
              </a>
            </div>
          </div>
        </section>

        <nav className="chapter-nav" aria-label="On this page">
          <div className="chapter-nav-inner">
            <a href="#who">Who it is for</a>
            {chapters.map((chapter) => (
              <a key={chapter.id} href={`#${chapter.id}`}>
                {chapter.nav}
              </a>
            ))}
            <a href="#papers">Papers</a>
            <a href="#fees">Fees</a>
          </div>
        </nav>

        <section id="who" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <p className="kicker">Before the services</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
            A borrower in India, with a loan that has already gone wrong.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="who-card">
              <h3 className="font-display text-2xl">Write to us if</h3>
              <ul>
                <li>You are 18 or older and live in India.</li>
                <li>A personal loan, credit card, or NBFC loan is behind, or a notice has arrived.</li>
                <li>Recovery calls have reached your family, your office, or the middle of the night.</li>
                <li>You have more than one account and cannot tell which one to face first.</li>
                <li>You can share true numbers. A file built on guesses fails at the lender.</li>
              </ul>
            </article>
            <article className="who-card who-card-quiet">
              <h3 className="font-display text-2xl">This desk is not</h3>
              <ul>
                <li>A bank, an NBFC, or a place to take a new loan.</li>
                <li>Someone who pays your dues, or who can order a lender to waive them.</li>
                <li>A guarantee of any percentage off the outstanding.</li>
                <li>A substitute for a lawyer at a hearing. We prepare the brief. They appear.</li>
                <li>The right first stop for a home or vehicle loan, unless you accept that the asset is at stake.</li>
              </ul>
            </article>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-soft">
            The first reading of the eligibility form is free. After that, a service note says what we will do, what we
            will not do, and what it costs. You can stop there. No one writes to your lender until you accept that note.
          </p>
        </section>

        {chapters.map((chapter) => (
          <section key={chapter.id} id={chapter.id} className="chapter">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 md:px-6 lg:grid-cols-[1.4fr_0.8fr]">
              <div>
                <p className="kicker">
                  {chapter.num} · {chapter.nav}
                </p>
                <h2 className="mt-2 font-display text-4xl leading-tight">{chapter.title}</h2>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mt-4 text-base leading-7 text-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
              <aside className="chapter-side">
                <div>
                  <h3>What you bring</h3>
                  <ul>
                    {chapter.bring.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>What we will not do</h3>
                  <ul>
                    {chapter.wont.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>
        ))}

        <section id="papers" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <p className="kicker">The file</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
            Papers we ask for, and papers we do not.
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-soft">
            You do not need a perfect set on the first day. The eligibility form is only your name, city, lender, and
            the amounts. The documents below come after an advisor has said which path fits. Sending everything at once
            usually slows the reading.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {papers.map((item) => (
              <article key={item.title} className="who-card">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="fees" className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
          <div className="chapter-side fees-panel">
            <div>
              <p className="kicker">Fees</p>
              <h2 className="mt-2 font-display text-4xl leading-tight">Free to be read. Paid only after a written note.</h2>
              <p className="mt-4 leading-7 text-soft">
                Opening a case on this site costs nothing. An advisor looks at the numbers and tells you whether the
                file should be a settlement, a revised EMI, a notice reply, a harassment record, or none of those yet.
                That answer is the free part.
              </p>
              <p className="mt-4 leading-7 text-soft">
                If you want the desk to keep going, the service note names the fee, the work it covers, and the point
                at which we stop. There is no charge hidden inside “processing”. A lender’s refusal does not create a
                second bill for the same note. Court fees, if a lawyer is engaged for a hearing, are theirs and are
                quoted separately.
              </p>
            </div>
            <div>
              <h3>What the note should say</h3>
              <ul>
                <li>Which account we will write about, and which we will leave alone.</li>
                <li>Whether the work is a hardship file, a grievance note, a lawyer’s brief, or a ranking of loans.</li>
                <li>The fee, and the moment it is due.</li>
                <li>That the lender can refuse, and that a score can fall if an account is settled.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 md:px-6">
          <div className="cta-band hero-wash mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              If the path is clear enough, send the numbers.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-cream/80">
              Lender, outstanding, and whether a notice or a call problem is already in the house. You get a case
              reference immediately. The lender hears nothing until you approve the service note.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/eligibility" className="btn btn-gold">
                Open a case file
              </Link>
              <Link href="/track" className="btn btn-ghost">
                Track a case you already opened
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
