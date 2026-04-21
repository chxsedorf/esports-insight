import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/">
          <div>
            <div className="brand-title">E-SPORTS INSIGHT</div>
            <div className="brand-sub">eスポーツの今を、深く、わかりやすく。</div>
          </div>
        </Link>
        <nav className="nav">
          <Link href="/">ホーム</Link>
          <Link href="/articles">記事一覧</Link>
          <a href="/#about">運営方針</a>
          <a href="/#contact">問い合わせ</a>
        </nav>
      </div>
    </header>
  );
}
