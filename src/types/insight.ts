export const CATEGORIES = [
  "Mental Health",
  "Physical Wellness",
  "Productivity",
  "Relationships",
  "Nutrition",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Insight {
  id: string;
  title: string;
  tagline: string;
  body: string;
  imageUrl: string;
  category: Category;
  score: number;
  source: string;
  createdAt: string;
}

export type SortOption = "score-desc" | "score-asc" | "date-desc" | "date-asc";
