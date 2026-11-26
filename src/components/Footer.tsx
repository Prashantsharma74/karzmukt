import Link from "next/link";
import { site } from "@/lib/site";

const visit = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/careers", label: "Careers" },
];

const desk = [
  { href: "/eligibility", label: "Check your case" },
  { href: "/track", label: "Track a case" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand-block">
          <Link href="/" className="footer-logo-link">
            <img
              src="/karz-mukt-logo.png"
              alt="Karz Mukt — Karz Se Azaadi, Behtar Kal Ki Shuruaat"
              width={963}
              height={335}
              className="footer-logo"
            />
          </Link>
          <p className="footer-brand-copy">
            A desk for a personal loan, a credit card, or a recovery dispute. We do not lend money, and we do not
            promise a waiver.
          </p>
        </div>
        <div className="footer-cols">
          <nav className="footer-col" aria-label="Visit">
            <p className="footer-label">Visit</p>
            {visit.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav className="footer-col" aria-label="Your case">
            <p className="footer-label">Your case</p>
            {desk.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-hours">
          <p className="footer-label">Hours</p>
          <p>{site.hours}</p>
          {site.phone ? <p>{site.phone}</p> : null}
          {site.email ? <p>{site.email}</p> : null}
          {site.address ? <p>{site.address}</p> : null}
          <Link href="/admin" className="footer-quiet">
            Advisor desk
          </Link>
        </div>
      </div>
      <div className="footer-bar">
        <p className="footer-note">
          Settlement figures on this website are illustrations. Only a written letter from your lender closes an
          account.
        </p>
      </div>
    </footer>
  );
}
