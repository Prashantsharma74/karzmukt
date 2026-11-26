import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Tracker } from "@/components/Tracker";

export const metadata = {
  title: "Track a case — Karz Mukt",
};

export default function TrackPage() {
  return (
    <>
      <Header />
      <main className="page-enter px-4 py-10 md:px-6 md:py-14">
        <Suspense fallback={<p className="text-sm text-soft">Opening the tracker…</p>}>
          <Tracker />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
