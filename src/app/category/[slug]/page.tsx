"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PostCard } from "@/components/posts/post-card";
import { Post } from "@/lib/types";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { getVoterId } from "@/lib/voter";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const category = getCategoryBySlug(slug);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const voterId = getVoterId();
    const params = new URLSearchParams({ domain: slug, sort: "top" });
    if (voterId) params.set("voter_id", voterId);

    try {
      const res = await fetch(`/api/posts?${params}`);
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Category not found
        </h1>
        <Link href="/" className="text-primary font-medium hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-700 mb-8 transition-colors font-medium"
      >
        <ArrowLeft className="h-4 w-4" />
        All categories
      </Link>

      <div className="mb-8">
        <div className="text-4xl mb-3">{category.icon}</div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
          {category.name}
        </h1>
        <p className="text-slate-500">{category.description}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/category/${cat.slug}`}>
            <Badge
              className={`cursor-pointer text-sm px-3 py-1 font-medium border ${
                cat.slug === slug
                  ? cat.color
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
              }`}
            >
              {cat.icon} {cat.name}
            </Badge>
          </Link>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-xl border border-slate-100 bg-slate-50/50 animate-pulse"
            />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg font-semibold text-slate-900 mb-2">
            No use cases in this category yet.
          </p>
          <p className="text-sm text-slate-500">Be the first to share one!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
