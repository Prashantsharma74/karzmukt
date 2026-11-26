import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p>
            A desk for borrowers who need a lawful way to deal with a personal loan, a credit card, or a recovery
            dispute. We do not lend money, and we do not promise a waiver.
          </p>
        </div>
        <div>
          <p className="footer-label">Desk</p>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/blog">Notes</Link>
          <Link href="/testimonials">Example situations</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/eligibility">Eligibility form</Link>
          <Link href="/track">Track a case</Link>
          <Link href="/legal">Terms and disclaimer</Link>
          <Link href="/admin">Advisor desk</Link>
        </div>
        <div>
          <p className="footer-label">Hours</p>
          <p>{site.hours}</p>
          {site.phone ? <p>{site.phone}</p> : null}
          {site.email ? <p>{site.email}</p> : null}
          {site.address ? <p>{site.address}</p> : null}
        </div>
      </div>
      <p className="footer-note">
        Settlement figures on this website are illustrations. Only a written letter from your lender closes an account.
      </p>
    </footer>
  );
}
