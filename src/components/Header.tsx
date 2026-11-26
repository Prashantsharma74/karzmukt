"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
  { href: "/track", label: "Track case" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="mark">Km</span>
          <span>
            <span className="brand-name">{site.name}</span>
            <span className="brand-line">{site.line}</span>
          </span>
        </Link>
        <nav className="site-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/eligibility" className="btn btn-forest">
            Check your case
          </Link>
        </nav>
        <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="mobile-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/eligibility" className="btn btn-forest" onClick={() => setOpen(false)}>
            Check your case
          </Link>
        </div>
      ) : null}
    </header>
  );
}
