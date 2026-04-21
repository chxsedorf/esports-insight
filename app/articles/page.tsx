import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleCard from "@/components/ArticleCard";
import { getArticles } from "@/lib/microcms";

export const revalidate = 60;

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">All Articles</div>
              <h1 style={{ marginTop: "8px", fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>記事一覧</h1>
            </div>
            <p>このページは microCMS の `news` API から記事一覧を取得しています。</p>
          </div>

          <div className="grid-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
