import { Category } from "./types";

export const categories: Category[] = [
  {
    name: "Writing & Content",
    slug: "writing",
    icon: "✍️",
    description: "Create better emails, articles, social posts, and more",
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Business & Marketing",
    slug: "business",
    icon: "📈",
    description: "Grow your business with AI-powered strategies",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Education & Learning",
    slug: "education",
    icon: "🎓",
    description: "Learn faster and teach more effectively",
    color: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    name: "Design & Visual",
    slug: "design",
    icon: "🎨",
    description: "Create stunning visuals and design assets",
    color: "bg-pink-50 text-pink-700 border-pink-200",
  },
  {
    name: "Productivity & Automation",
    slug: "productivity",
    icon: "⚡",
    description: "Save time and automate repetitive tasks",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    name: "Data & Analysis",
    slug: "data",
    icon: "📊",
    description: "Make sense of numbers and extract insights",
    color: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    name: "Personal & Lifestyle",
    slug: "personal",
    icon: "🏠",
    description: "AI for cooking, fitness, travel, and everyday life",
    color: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    name: "Research & Knowledge",
    slug: "research",
    icon: "🔍",
    description: "Dig deeper and find answers faster",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
