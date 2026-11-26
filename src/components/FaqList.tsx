"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function FaqList() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {faqs.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.q} className={`faq-item ${active ? "is-open" : ""}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={active}
              onClick={() => setOpen(active ? -1 : index)}
            >
              <span>{item.q}</span>
              <span aria-hidden="true">+</span>
            </button>
            <div className="faq-a-wrap">
              <p className="faq-a">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
