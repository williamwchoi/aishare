"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { PostCard } from "@/components/posts/post-card";
import { SearchBar } from "@/components/layout/search-bar";
import { searchPosts } from "@/lib/posts";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = query ? searchPosts(query) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">Search results</h1>
        <div className="max-w-md">
          <SearchBar />
        </div>
      </div>

      {query && (
        <p className="text-sm text-muted-foreground mb-6">
          {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;
          {query}&rdquo;
        </p>
      )}

      {results.length === 0 && query ? (
        <div className="text-center py-16">
          <SearchX className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg font-medium mb-2">No results found</p>
          <p className="text-sm text-muted-foreground">
            Try searching for a different term, AI tool, or category.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {results.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <p>Loading...</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
