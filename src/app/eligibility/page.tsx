import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { EligibilityForm } from "@/components/EligibilityForm";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Check Your Loan Case — Free First Reading",
  description:
    "Tell Karz Mukt about your loan, lender, and pressure from recovery. Get a first reading at no fee; illustrative figures only until a service note is accepted.",
  path: "/eligibility",
});

export default function EligibilityPage() {
  return (
    <>
      <Header />
      <main className="page-enter px-4 py-10 md:px-6 md:py-14">
        <Suspense fallback={<p className="mx-auto max-w-xl text-sm text-soft">Opening the form…</p>}>
          <EligibilityForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
