export type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured: boolean;
  excerpt: string;
  imageLabel: string;
  body: string[];
};

export const categories = ["すべて", "市場分析", "人気タイトル", "コラム", "教育", "メディア", "地域活性"];

export const articles: Article[] = [
  {
    id: 1,
    slug: "japan-esports-market-growth",
    title: "日本のeスポーツ市場は本当に伸びているのか",
    category: "市場分析",
    author: "Masato Yoshikawa",
    date: "2026-04-22",
    readTime: "6 min read",
    featured: true,
    excerpt: "国内市場規模の拡大、ファン数の増加、スポンサーや大会運営の動向から、日本eスポーツの現在地を読み解く。",
    imageLabel: "Market Insight",
    body: [
      "eスポーツは、もはや一部のゲームファンだけの話題ではない。近年は競技シーンの整備が進み、配信プラットフォームやスポンサー企業の参入によって、観る文化としても存在感を高めている。",
      "特に日本では、タイトルごとのコミュニティの成熟に加え、オフラインイベントの開催や学校・地域単位での取り組みも広がっている。市場が伸びているかを考える際には、単純な売上規模だけでなく、観戦人口・イベント頻度・企業の関与もあわせて見る必要がある。",
      "今後の論点は、継続的に収益を生む仕組みをどう作るか、そして一過性のブームではなく文化として根付かせられるかにある。"
    ]
  },
  {
    id: 2,
    slug: "why-valorant-is-watchable",
    title: "VALORANTが観戦eスポーツとして強い理由",
    category: "人気タイトル",
    author: "Masato Yoshikawa",
    date: "2026-04-20",
    readTime: "5 min read",
    featured: true,
    excerpt: "観戦のしやすさ、キャラクター性、チーム文化、配信との相性からVALORANT人気を考察する。",
    imageLabel: "VALORANT Focus",
    body: [
      "VALORANTは、FPSとしての緊張感と、エージェントごとの個性が同時に楽しめるタイトルだ。視聴者にとっては『何が起きたか』が比較的分かりやすく、ラウンドごとの区切りもあるため、試合の流れを追いやすい。",
      "また、競技シーンではチームの戦術やロール分担が見どころになりやすく、単なる撃ち合いに留まらない深さがある。そこにストリーマー文化やSNSでの切り抜き拡散が重なり、観戦人口を押し上げている。",
      "初心者でも入りやすく、コア層は戦術面まで楽しめる。この二層構造が、VALORANTの強さだといえる。"
    ]
  },
  {
    id: 3,
    slug: "can-esports-be-a-sport",
    title: "eスポーツはスポーツになれるのか",
    category: "コラム",
    author: "Masato Yoshikawa",
    date: "2026-04-18",
    readTime: "7 min read",
    featured: false,
    excerpt: "オリンピックとの関係や競技性、公平性を切り口に、eスポーツの社会的な立ち位置を考える。",
    imageLabel: "Esports Debate",
    body: [
      "eスポーツをスポーツと呼ぶべきかという議論は、昔から繰り返されてきた。身体運動の量だけを基準にするなら違和感を持つ人もいるが、競技性・訓練・戦略・観戦性といった観点では、十分にスポーツ的な側面を備えている。",
      "一方で、タイトルが民間企業の知的財産であることや、アップデートによって競技環境が変わることなど、従来スポーツにはない特徴もある。",
      "だからこそ重要なのは、既存スポーツと同じかどうかではなく、eスポーツが独自の競技文化としてどのような価値を持つかを整理することだ。"
    ]
  },
  {
    id: 4,
    slug: "college-esports-clubs",
    title: "大学eスポーツ部はどこまで広がるのか",
    category: "教育",
    author: "Masato Yoshikawa",
    date: "2026-04-15",
    readTime: "4 min read",
    featured: false,
    excerpt: "大会参加だけでなく、広報・配信・イベント運営まで含めて育つ大学eスポーツ部の可能性を探る。",
    imageLabel: "Campus Esports",
    body: [
      "大学におけるeスポーツ部活動は、単にゲームをプレイする場ではなくなってきている。配信、実況、SNS運用、スポンサー調整など、多くの役割が生まれているためだ。",
      "これは、競技活動だけでなくメディア運営やチームビルディングの経験にもつながる。将来ゲーム業界やデジタル分野を目指す学生にとって、実践の場として機能する可能性がある。",
      "大学eスポーツの価値は、勝敗の外側にも広がっている。"
    ]
  },
  {
    id: 5,
    slug: "streaming-short-video-impact",
    title: "切り抜き動画は競技シーンをどう変えたか",
    category: "メディア",
    author: "Masato Yoshikawa",
    date: "2026-04-12",
    readTime: "5 min read",
    featured: false,
    excerpt: "ショート動画時代において、大会の名場面や選手のキャラクターがどう広まるのかを考察する。",
    imageLabel: "Media Shift",
    body: [
      "競技シーンの広がりには、ライブ配信だけでなくショート動画の存在が大きい。長時間の大会配信を見ない層にも、印象的なプレイやドラマ性のある瞬間が届くようになった。",
      "その一方で、切り抜きだけでは文脈が抜け落ちることもあり、競技理解の浅さにつながる面もある。",
      "それでも、入口としてのショート動画は非常に強い。メディア運営側は、深い記事と軽い導線を両立させる設計が求められる。"
    ]
  },
  {
    id: 6,
    slug: "local-esports-events",
    title: "地方イベントにeスポーツを活かす意味",
    category: "地域活性",
    author: "Masato Yoshikawa",
    date: "2026-04-10",
    readTime: "5 min read",
    featured: false,
    excerpt: "地域イベント、観光、教育との接点から、地方でeスポーツを活用する意味を整理する。",
    imageLabel: "Local Impact",
    body: [
      "地方におけるeスポーツ活用は、若者向けの話題づくりにとどまらない。世代を超えて参加できるイベント設計や、観光・商業施設との連携によって、新しい地域交流の形が生まれる可能性がある。",
      "また、デジタル人材育成や配信体験の場としても価値がある。",
      "地方イベントとして成功させるには、単にゲーム台を置くだけでなく、運営の目的と体験設計を明確にすることが重要だ。"
    ]
  }
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getFeaturedArticles() {
  return articles.filter((article) => article.featured);
}
