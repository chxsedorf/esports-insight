import Link from "next/link";

export type ArticleCardData = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  imageLabel: string;
  readTime: string;
  publishedAt?: string;
};

export default function ArticleCard({ article }: { article: ArticleCardData }) {
  return (
    <article className="card article-card">
      <div className="article-thumb">
        <div>
          <div className="kicker" style={{ color: "rgba(255,255,255,.72)" }}>Featured Visual</div>
          <h3>{article.imageLabel}</h3>
        </div>
      </div>
      <div className="article-meta">
        <span className="pill">{article.category}</span>
        <span>{article.readTime}</span>
        <span>{article.publishedAt?.slice(0, 10) ?? ""}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <div style={{ marginTop: "16px" }}>
        <Link href={`/articles/${article.id}`} className="btn btn-secondary">記事を読む</Link>
      </div>
    </article>
  );
}
