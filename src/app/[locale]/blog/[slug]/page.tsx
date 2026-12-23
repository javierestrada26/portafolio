import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/Navigation";

const contentDir = path.join(process.cwd(), "content/blog");

function getPost(slug: string) {
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(source);
  if (data.status !== "published") return null;
  return { content, data };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navigation locale={locale} />
      <main className="shell article-page">
        <Link className="back-link" href={`/${locale}/blog`}><ArrowLeft size={15} /> Blog</Link>
        <p className="eyebrow">{String(post.data.category || "NOTES")} · {String(post.data.date || "")}</p>
        <h1>{String(post.data.title || slug)}</h1>
        <p className="article-description">{String(post.data.description || "")}</p>
        <article className="prose"><MDXRemote source={post.content} /></article>
      </main>
      <footer className="site-footer shell">
        <span>© {new Date().getFullYear()} Rodrigo Estrada</span>
        <span>Technical Notes</span>
        <a href={`/${locale}`}>Home ↑</a>
      </footer>
    </>
  );
}
