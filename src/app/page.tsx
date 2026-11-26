import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Karz Mukt — Loan Settlement & Debt Help in India",
  description:
    "Debt resolution desk for personal loans, credit cards, recovery calls, and legal notices. Pursue a written settlement or revised EMI—the lender decides. Free first reading.",
  path: "/",
  keywords: [
    "loan settlement India",
    "debt resolution",
    "personal loan help",
    "credit card settlement guidance",
  ],
});

export default function Page() {
  const jsonLd = organizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <HomePage />
      <Footer />
    </>
  );
}