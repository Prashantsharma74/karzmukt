import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AdminDesk } from "@/components/AdminDesk";

export const metadata = {
  title: "Advisor desk — Karz Mukt",
};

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
