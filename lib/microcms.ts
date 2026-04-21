import { createClient } from "microcms-js-sdk";

const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = process.env.MICROCMS_API_KEY;

if (!serviceDomain) {
  throw new Error("MICROCMS_SERVICE_DOMAIN is not set");
}

if (!apiKey) {
  throw new Error("MICROCMS_API_KEY is not set");
}

export const microcmsClient = createClient({
  serviceDomain,
  apiKey,
});

export type MicroCMSArticle = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  imageLabel: string;
  body: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export async function getArticles() {
  const data = await microcmsClient.getList<MicroCMSArticle>({
    endpoint: "news",
    queries: {
      orders: "-publishedAt",
      limit: 50,
    },
  });

  return data.contents;
}

export async function getArticleById(contentId: string) {
  return microcmsClient.getListDetail<MicroCMSArticle>({
    endpoint: "news",
    contentId,
  });
}
