import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleCard from "@/components/ArticleCard";
import { getArticleById, getArticles } from "@/lib/microcms";
import { formatDate, splitBody } from "@/lib/format";

export const revalidate = 60;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.id }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const article = await getArticleById(slug);
    const allArticles = await getArticles();
    const related = allArticles.filter((item) => item.id !== article.id).slice(0, 2);

    return (
      <div className="site-shell">
        <SiteHeader />
        <main className="article-layout">
          <div className="container">
            <Link href="/articles" className="back-link">← 記事一覧へ戻る</Link>

            <article className="card article-page-card" style={{ marginTop: "20px" }}>
              <div className="article-meta">
                <span className="pill">{article.category}</span>
                <span>{article.readTime}</span>
                <span>{formatDate(article.publishedAt)}</span>
                <span>{article.author}</span>
              </div>

              <h1 style={{ marginTop: "18px", fontSize: "clamp(2.2rem, 6vw, 4.2rem)", lineHeight: "1.08" }}>
                {article.title}
              </h1>
              <p className="lead">{article.excerpt}</p>

              <div className="article-thumb" style={{ marginTop: "24px", height: "280px" }}>
                <div>
                  <div className="kicker" style={{ color: "rgba(255,255,255,.72)" }}>Featured Visual</div>
                  <h2 style={{ marginTop: "8px" }}>{article.imageLabel}</h2>
                </div>
              </div>

              <div className="article-body">
                {splitBody(article.body).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <section style={{ marginTop: "28px" }}>
              <div className="section-head">
                <div>
                  <div className="kicker">Related</div>
                  <h2>関連記事</h2>
                </div>
              </div>
              <div className="grid-2">
                {related.map((item) => (
                  <ArticleCard key={item.id} article={item} />
                ))}
              </div>
            </section>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  } catch {
    notFound();
  }
}
