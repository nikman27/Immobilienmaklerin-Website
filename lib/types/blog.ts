export type BlogCategory =
  | "Verkaufen"
  | "Kaufen"
  | "Markt"
  | "Finanzierung"
  | "Recht";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: number;
  coverImage: string;
  body: string;
  author?: {
    name: string;
    avatar: string;
  };
}
