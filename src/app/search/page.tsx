"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { PostCard } from "@/components/posts/post-card";
import { SearchBar } from "@/components/layout/search-bar";
import { Post } from "@/lib/types";
import { getVoterId } from "@/lib/voter";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async () => {
    if (!query) return;
    setLoading(true);
    const voterId = getVoterId();
    const params = new URLSearchParams({ q: query, sort: "top" });
    if (voterId) params.set("voter_id", voterId);

    try {
      const res = await fetch(`/api/posts?${params}`);
      const data = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    search();
  }, [search]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to feed
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">Search results</h1>
        <div className="max-w-md">
          <SearchBar />
        </div>
      </div>

      {query && !loading && (
        <p className="text-sm text-muted-foreground mb-6">
          {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;
          {query}&rdquo;
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-lg border bg-muted/50 animate-pulse"
            />
          ))}
        </div>
      ) : results.length === 0 && query ? (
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
            <PostCard key={post.id} post={post} />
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
