import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { EligibilityForm } from "@/components/EligibilityForm";

export const metadata = {
  title: "Check your case — Karz Mukt",
};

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
