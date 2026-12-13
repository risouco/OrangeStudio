import type { News, Work, FAQ } from "@/types/cms";
import newsData from "@/data/news.json";
import worksData from "@/data/works.json";
import faqsData from "@/data/faqs.json";

// 試作用データソース（Google スプレッドシート「OrangeStudio HP 試作データ」のローカルスナップショット）。
// News / Works / FAQ を Notion の代わりにこのローカル JSON から読み込む。
// 元の Notion 版は src/lib/notion.ts に残してあります（このファイルが差し替え）。

export async function getNews(): Promise<News[]> {
  return newsData
    .filter((r) => r.published)
    .map((r) => ({
      id: r.id,
      title: r.title,
      date: r.date,
      body: r.body,
    }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, 5);
}

export async function getWorks(): Promise<Work[]> {
  return worksData
    .filter((r) => r.published)
    .map((r) => ({
      id: r.id,
      title: r.title,
      videoUrl: r.videoUrl,
      type: r.type,
      genres: r.genres,
      effects: r.effects,
      order: r.order,
      featured: r.featured,
    }))
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      // Order が 1 以上のものを先に・空(0)は末尾
      const ao = a.order > 0 ? a.order : Number.MAX_SAFE_INTEGER;
      const bo = b.order > 0 ? b.order : Number.MAX_SAFE_INTEGER;
      return ao - bo;
    });
}

export async function getFaqs(): Promise<FAQ[]> {
  return faqsData
    .filter((r) => r.published)
    .map((r) => ({
      id: r.id,
      question: r.question,
      answer: r.answer,
      category: r.category,
      order: r.order,
    }))
    .sort((a, b) => a.order - b.order);
}
