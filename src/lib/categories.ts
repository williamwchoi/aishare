import { Category } from "./types";

// Static fallback — used during SSR and as default until API loads
export const defaultCategories: Category[] = [
  { name: "Writing & Content", slug: "writing", icon: "✍️", description: "Create better emails, articles, social posts, and more", color: "bg-blue-500 text-white border-blue-500" },
  { name: "Business & Marketing", slug: "business", icon: "📈", description: "Grow your business with AI-powered strategies", color: "bg-emerald-500 text-white border-emerald-500" },
  { name: "Education & Learning", slug: "education", icon: "🎓", description: "Learn faster and teach more effectively", color: "bg-violet-500 text-white border-violet-500" },
  { name: "Design & Visual", slug: "design", icon: "🎨", description: "Create stunning visuals and design assets", color: "bg-pink-500 text-white border-pink-500" },
  { name: "Productivity & Automation", slug: "productivity", icon: "⚡", description: "Save time and automate repetitive tasks", color: "bg-amber-500 text-white border-amber-500" },
  { name: "Data & Analysis", slug: "data", icon: "📊", description: "Make sense of numbers and extract insights", color: "bg-cyan-500 text-white border-cyan-500" },
  { name: "Personal & Lifestyle", slug: "personal", icon: "🏠", description: "AI for cooking, fitness, travel, and everyday life", color: "bg-orange-500 text-white border-orange-500" },
  { name: "Research & Knowledge", slug: "research", icon: "🔍", description: "Dig deeper and find answers faster", color: "bg-indigo-500 text-white border-indigo-500" },
];

// Keep this for components that import it statically
export const categories = defaultCategories;

export function getCategoryBySlug(slug: string): Category | undefined {
  return defaultCategories.find((c) => c.slug === slug);
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch("/api/categories");
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fall through
  }
  return defaultCategories;
}
