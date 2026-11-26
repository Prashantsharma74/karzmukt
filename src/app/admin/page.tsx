import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AdminDesk } from "@/components/AdminDesk";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Advisor desk — Karz Mukt (internal)",
  description: "Internal advisor tools for Karz Mukt staff. Not intended for public indexing.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return (
    <>
      <Header />
      <main className="page-enter px-4 py-10 md:px-6 md:py-14">
        <AdminDesk />
      </main>
      <Footer />
    </>
  );
}
