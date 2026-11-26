import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Karz Mukt — Talk to an Advisor",
  description:
    "Send a note to the Karz Mukt desk. An advisor reads it and calls you back. Nothing goes to your lender from this form, and there is no branch visit.",
  path: "/contact",
});

const ways = [
  {
    title: "A person replies",
    text: "This is not a bot queue. An advisor reads the note and calls the mobile number you leave.",
  },
  {
    title: "Hindi or English",
    text: "Say which language feels easier. The reply follows that, not a script.",
  },
  {
    title: "No office visit",
    text: "Stay at home. If a notice later needs a local lawyer, we say so separately.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="page-enter contact-page">
        <section className="contact-hero">
          <span className="contact-orb contact-orb-a" aria-hidden="true" />
          <span className="contact-orb contact-orb-b" aria-hidden="true" />
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
            <div className="contact-intro">
              <p className="kicker">Contact</p>
              <h1 className="contact-hindi">बात करें। बिना जज किए।</h1>
              <p className="contact-title font-display">Tell us what is going on. We will take it from there.</p>
              <p className="hero-lede">
                A name, a city, and a mobile number are enough to start. Add as much or as little as you want about the
                loan, the calls, or the notice. Nothing on this form is sent to a bank.
              </p>
              <ul className="contact-ways">
                {ways.map((way, index) => (
                  <li key={way.title} style={{ animationDelay: `${0.15 + index * 0.1}s` }}>
                    <h2>{way.title}</h2>
                    <p>{way.text}</p>
                  </li>
                ))}
              </ul>
              <p className="contact-hours">
                <span>Hours</span>
                {site.hours}
                {site.phone ? <span>{site.phone}</span> : null}
                {site.email ? <span>{site.email}</span> : null}
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
