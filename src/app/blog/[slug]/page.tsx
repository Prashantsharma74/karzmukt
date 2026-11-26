import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getPost, posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return pageMetadata({
      title: "Note not found | Karz Mukt",
      description: "This borrower note is not on the Karz Mukt desk.",
      path: "/blog",
      noIndex: true,
    });
  }

  return pageMetadata({
    title: `${post.title} | Karz Mukt`,
    description: post.dek,
    path: `/blog/${post.slug}`,
    openGraphType: "article",
    keywords: [post.topic, "loan settlement India", "borrower guidance"],
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="page-enter">
        <article className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-16">
          <p className="kicker">
            {post.topic} · {post.date}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-soft">{post.dek}</p>
          <div className="mt-8 space-y-5 text-base leading-8 text-soft">
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-10 text-sm leading-7 text-soft">
            This note is general guidance for borrowers in India. It is not a quote from your lender, and it is not
            legal advice on a notice that has already been served.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/eligibility" className="btn btn-forest">
              Check your case
            </Link>
            <Link href="/blog" className="btn btn-quiet">
              All notes
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
