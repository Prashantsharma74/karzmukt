import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Tracker } from "@/components/Tracker";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Track Your Karz Mukt Case Status Online",
  description:
    "Look up an open case with your case ID and mobile number. See status updates from the desk—settlement work in progress, not a lender guarantee.",
  path: "/track",
});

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
