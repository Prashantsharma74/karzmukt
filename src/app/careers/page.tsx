import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers at Karz Mukt — Advisor & Desk Roles",
  description:
    "Sample openings at the Karz Mukt debt-resolution desk. Illustrative listings the owner can edit before hiring—remote India roles in Hindi and English.",
  path: "/careers",
});

const roles = [
  {
    title: "Borrower advisor",
    where: "Remote, India · Hindi and English",
    text: "Read new files, name a path in plain language, and keep the tracker honest. You would rather say “not a settlement” than stretch a promise. Comfort with loan statements and a calm phone manner matter more than a sales target.",
  },
  {
    title: "File and notice coordinator",
    where: "Remote, India",
    text: "Turn a messy set of statements, notices, and call notes into a brief a lawyer or a lender desk can read. Deadlines are the job. You track dates, missing pages, and which account is which.",
  },
  {
    title: "Panel counsel, as needed",
    where: "City-wise, when a matter needs a lawyer",
    text: "Advocates who already handle recovery, arbitration, or cheque-bounce replies. This is not a staff seat. It is a panel the desk can brief when a paper needs someone admitted to practise. Appearance fees stay separate from the desk’s service note.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="page-enter">
        <section className="hero">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <p className="kicker">Careers · sample roles</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight text-ink md:text-6xl">
              Work that stays calm when the caller is not.
            </h1>
            <p className="hero-lede">
              The roles below are illustrations, written so the shape of the desk is visible. They are not live job
              ads until the owner replaces this note with real openings, cities, and a way to apply. If you write in
              now, say you are asking about a sample role.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <Reveal>
            <p className="kicker">The day</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight">What the work actually is.</h2>
            <p className="mt-4 max-w-3xl leading-7 text-soft">
              People arrive frightened, sometimes angry, often with three loans and one notice. The job is to slow the
              file down until the next true step is clear, then to move quickly only when a date is printed on paper.
              Nobody here is paid to promise a waiver. Nobody here is a lender.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4">
            {roles.map((role, index) => (
              <Reveal key={role.title} delay={index * 70}>
                <article className="who-card">
                  <p className="kicker">{role.where}</p>
                  <h3 className="mt-2 font-display text-3xl">{role.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">{role.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-4 pb-14 md:px-6">
          <div className="cta-band hero-wash mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-4xl leading-tight">Write if this kind of work suits you.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-cream/80">
              Use the contact form. Put “Careers” in the note, name the sample role, and add your city and language.
              This is an introduction, not an application that creates a job.
            </p>
            <Link href="/contact" className="btn btn-gold mt-6">
              Write to the desk
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
