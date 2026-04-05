"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Post } from "@/lib/types";
import { PostCard } from "@/components/posts/post-card";
import { FeedTabs } from "@/components/feed/feed-tabs";
import { CategorySidebar } from "@/components/feed/category-sidebar";
import { getVoterId } from "@/lib/voter";

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("trending");
  const [domain, setDomain] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const voterId = getVoterId();
    const params = new URLSearchParams({ sort });
    if (domain) params.set("domain", domain);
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
  }, [sort, domain]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Explore AI Use Cases
          </h1>
          <p className="text-sm text-slate-500 mt-1.5">
            Practical guides shared by real people
          </p>
        </div>
        <Link href="/submit">
          <Button className="gap-2 bg-primary hover:bg-primary/90 text-white font-medium shadow-sm">
            <Plus className="h-4 w-4" />
            Share a Use Case
          </Button>
        </Link>
      </div>

      <div className="flex gap-10">
        {/* Sidebar */}
        <aside className="hidden lg:block w-48 shrink-0">
          <CategorySidebar active={domain} onChange={setDomain} />
        </aside>

        {/* Main feed */}
        <div className="flex-1 min-w-0">
          {/* Mobile category filter */}
          <div className="lg:hidden mb-4 overflow-x-auto">
            <div className="flex gap-2 pb-2">
              <button
                onClick={() => setDomain(null)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  domain === null
                    ? "bg-primary text-white border-primary"
                    : "text-slate-500 border-slate-200 hover:border-primary/50"
                }`}
              >
                All
              </button>
              {["productivity", "business", "writing", "personal", "education", "data", "design", "research"].map(
                (d) => (
                  <button
                    key={d}
                    onClick={() => setDomain(d === domain ? null : d)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${
                      domain === d
                        ? "bg-primary text-white border-primary"
                        : "text-slate-500 border-slate-200 hover:border-primary/50"
                    }`}
                  >
                    {d}
                  </button>
                )
              )}
            </div>
          </div>

          <FeedTabs active={sort} onChange={setSort} />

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
                No posts yet
              </p>
              <p className="text-sm text-slate-500 mb-6">
                Be the first to share an AI use case!
              </p>
              <Link href="/submit">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  Share a Use Case
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
