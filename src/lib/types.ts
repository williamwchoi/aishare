export type FormatType = "guide" | "video" | "tip";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface PostStep {
  title: string;
  content: string;
}

export interface PostBody {
  steps: PostStep[];
  videoUrl?: string;
}

export interface Post {
  id: string;
  title: string;
  summary: string;
  body: PostBody;
  format_type: FormatType;
  difficulty: Difficulty;
  domain: string;
  ai_tools: string[];
  tags: string[];
  author_name: string;
  upvote_count: number;
  comment_count: number;
  created_at: string;
  has_voted?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  description: string;
  color: string;
}
