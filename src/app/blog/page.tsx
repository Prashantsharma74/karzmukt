import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Notes — Karz Mukt",
  description:
    "Plain notes on loan settlement, recovery calls, legal notices, and what a settled account can do to a credit report in India.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="page-enter">
        <section className="hero">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <p className="kicker">Notes</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight text-ink md:text-6xl">
              Read this before you believe a phone call.
            </h1>
            <p className="hero-lede">
              Short essays from the desk. They explain the difference between paths. They are not offers, and they do
              not name a discount your lender has not agreed.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-2 md:px-6">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 70}>
              <article className="post-card">
                <p className="kicker">
                  {post.topic} · {post.date}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-tight">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-7 text-soft">{post.dek}</p>
                <Link className="service-more" href={`/blog/${post.slug}`}>
                  Read the note
                </Link>
              </article>
            </Reveal>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
