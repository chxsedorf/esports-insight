import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleCard from "@/components/ArticleCard";
import { getArticles } from "@/lib/microcms";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await getArticles();
  const featured = articles.slice(0, 2);
  const recent = articles.slice(0, 4);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">Featured Esports Media</span>
              <h1>
                eスポーツを
                <br />
                <span className="accent">観る・知る・考える</span>
              </h1>
              <p className="hero-copy">
                大会、人気タイトル、市場規模、チーム文化、教育活用まで。E-SPORTS INSIGHT は、
                eスポーツを単なるゲームニュースとしてではなく、文化と産業の両面から捉えるためのWebメディアです。
              </p>
              <div className="actions">
                <Link href="/articles" className="btn btn-primary">記事一覧を見る</Link>
                <a href="#about" className="btn btn-secondary">運営方針を見る</a>
              </div>
            </div>

            <div>
              <div className="card feature-card">
                <div className="kicker" style={{ color: "#a8e8ff" }}>特集</div>
                <h2>今、eスポーツは“ブーム”を超えたのか？</h2>
                <p>
                  市場データと競技シーンの変化から、eスポーツが持続的なメディア・産業として成立するのかを考察します。
                </p>
              </div>
              <div className="mini-grid">
                <div className="card mini-card">
                  <div className="label">注目ワード</div>
                  <strong>VALORANT / LoL / 世界大会</strong>
                </div>
                <div className="card mini-card">
                  <div className="label">CMS運用</div>
                  <strong>microCMSで記事追加に対応</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">Featured</div>
                <h2>注目記事</h2>
              </div>
              <p>トップには新しい記事を優先表示しています。microCMS 側で入稿すれば反映される前提です。</p>
            </div>
            <div className="grid-3">
              {featured.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
              <article className="card sidebar-card">
                <div className="kicker" style={{ color: "#a8e8ff" }}>Recent Posts</div>
                <h3 style={{ marginTop: "8px", fontSize: "1.55rem" }}>新着記事</h3>
                <div className="stack" style={{ marginTop: "16px" }}>
                  {recent.map((article) => (
                    <div className="stat-row" key={article.id}>
                      <Link href={`/articles/${article.id}`}>{article.title}</Link>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container grid-2">
            <div>
              <div className="kicker" style={{ color: "#a8e8ff" }}>Topics</div>
              <h2 style={{ marginTop: "8px", marginBottom: "18px" }}>最近取り上げたい話題</h2>
              <div className="topic-list">
                {[
                  "大型大会の開催情報と賞金規模の変化",
                  "大学生・高校生によるeスポーツ部活動の広がり",
                  "配信文化とショート動画が競技シーンに与える影響",
                  "地方イベントと地域活性化におけるeスポーツ活用",
                ].map((topic, index) => (
                  <div className="topic" key={topic}>
                    <div className="topic-num">{index + 1}</div>
                    <div>{topic}</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="contact" className="card contact-card">
              <div className="kicker">Contact</div>
              <h2 style={{ marginTop: "8px" }}>問い合わせ導線</h2>
              <p style={{ marginTop: "14px", color: "var(--muted)", lineHeight: "1.9" }}>
                本番運用では、取材依頼・PR相談・記事修正依頼を受けられるフォーム導線をここに置くのがおすすめです。
              </p>
              <div style={{ marginTop: "18px" }}>
                <a href="mailto:contact@example.com" className="btn btn-primary">お問い合わせする</a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container grid-2">
            <div className="card about-card">
              <div className="kicker">About</div>
              <h2 style={{ marginTop: "8px" }}>このメディアの方向性</h2>
              <p style={{ marginTop: "14px", color: "var(--muted)", lineHeight: "1.9" }}>
                このサイトは、eスポーツのニュースをただ並べるのではなく、背景・構造・文化的な意味まで含めて伝えることを目指したメディアです。
                初心者でも読みやすく、詳しい読者にも発見がある設計を意識しています。
              </p>
            </div>
            <div className="card about-card">
              <div className="kicker" style={{ color: "#a8e8ff" }}>MicroCMS</div>
              <h2 style={{ marginTop: "8px" }}>入稿型の運用へ</h2>
              <p style={{ marginTop: "14px", color: "var(--muted)", lineHeight: "1.9" }}>
                記事本文はコード直書きではなく、microCMS で追加・更新できる構成です。ライター運用や更新継続に向いています。
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
