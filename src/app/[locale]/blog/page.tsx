import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { blogPosts } from "@/data/blog";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const es = locale !== "en";
  const posts = blogPosts.filter((post) => post.status === "published");

  return (
    <>
      <Navigation locale={locale} />
      <main className="shell blog-page">
        <Link className="back-link" href={`/${locale}`}><ArrowLeft size={15} /> {es ? "Volver al portafolio" : "Back to portfolio"}</Link>
        <p className="eyebrow">TECHNICAL NOTES / JOURNAL</p>
        <h1>{es ? "Blog técnico." : "Technical blog."}</h1>
        <p className="blog-intro">{es ? "Notas, aprendizajes y novedades sobre backend, DevOps, cloud y seguridad." : "Notes, learnings, and updates about backend, DevOps, cloud, and security."}</p>
        {posts.length ? (
          <div className="blog-post-grid">
            {posts.map((post) => (
              <Link className="blog-post-card" href={`/${locale}/blog/${post.slug}`} key={post.slug}>
                <span className="eyebrow">{post.category} · {post.date}</span>
                <h2>{post.title}</h2><p>{post.description}</p><span className="text-link">{es ? "Leer artículo" : "Read article"} <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <div className="empty-icon"><BookOpen size={22} /></div>
            <h2>{es ? "Próximamente: notas técnicas." : "Technical notes coming soon."}</h2>
            <p>{es ? "Aquí aparecerán artículos, guías y aprendizajes. Puedes publicar una nota agregando sus metadatos y contenido al repositorio." : "Articles, guides, and learnings will appear here. Publish a note by adding its metadata and content to the repository."}</p>
            <Link className="text-link" href={`/${locale}`}>{es ? "Volver al inicio" : "Back home"} <ArrowUpRight size={15} /></Link>
          </div>
        )}
      </main>
      <footer className="site-footer shell"><span>© {new Date().getFullYear()} Rodrigo Estrada</span><span>Technical Notes</span><a href={`/${locale}`}>Home ↑</a></footer>
    </>
  );
}
