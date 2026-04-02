import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PostCard } from "@/components/posts/post-card";
import { getPostsByCategory } from "@/lib/posts";
import { categories, getCategoryBySlug } from "@/lib/categories";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: `${category.name} AI Use Cases`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = getPostsByCategory(slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All categories
      </Link>

      <div className="mb-8">
        <div className="text-4xl mb-3">{category.icon}</div>
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        <p className="text-muted-foreground">{category.description}</p>
      </div>

      {/* Category nav */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/category/${cat.slug}`}>
            <Badge
              variant={cat.slug === slug ? "default" : "outline"}
              className="cursor-pointer text-sm px-3 py-1"
            >
              {cat.icon} {cat.name}
            </Badge>
          </Link>
        ))}
      </div>

      {/* Posts */}
      {categoryPosts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg mb-2">
            No use cases in this category yet.
          </p>
          <p className="text-sm text-muted-foreground">
            Be the first to share one when we launch!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {categoryPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
