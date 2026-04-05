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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-700 mb-8 transition-colors font-medium"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to feed
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">
          Search results
        </h1>
        <div className="max-w-md">
          <SearchBar />
        </div>
      </div>

      {query && !loading && (
        <p className="text-sm text-slate-500 mb-6">
          {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;
          {query}&rdquo;
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-xl border border-slate-100 bg-slate-50/50 animate-pulse"
            />
          ))}
        </div>
      ) : results.length === 0 && query ? (
        <div className="text-center py-20">
          <SearchX className="h-10 w-10 mx-auto text-slate-300 mb-4" />
          <p className="text-lg font-semibold text-slate-900 mb-2">
            No results found
          </p>
          <p className="text-sm text-slate-500">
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          <p className="text-slate-400">Loading...</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
