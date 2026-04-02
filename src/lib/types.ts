export type FormatType = "guide" | "video" | "tip";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Author {
  name: string;
  avatar: string;
}

export interface Post {
  slug: string;
  title: string;
  summary: string;
  body: string; // Markdown
  formatType: FormatType;
  difficulty: Difficulty;
  domain: string; // category slug
  aiTools: string[];
  tags: string[];
  author: Author;
  upvotes: number;
  comments: number;
  publishedAt: string;
  coverImage?: string;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  description: string;
  color: string; // Tailwind color class
}
