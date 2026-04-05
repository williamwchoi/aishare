"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Post } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";
import { VoteButton } from "@/components/posts/vote-button";
import { VideoEmbed } from "@/components/posts/video-embed";

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald-50 text-emerald-600 border-emerald-200",
  intermediate: "bg-amber-50 text-amber-600 border-amber-200",
  advanced: "bg-red-50 text-red-600 border-red-200",
};

export default function PostPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`/api/posts/${id}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
        }
      } catch {
        // Post not found
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-slate-100 animate-pulse rounded-lg" />
          <div className="h-12 w-full bg-slate-100 animate-pulse rounded-lg" />
          <div className="h-6 w-3/4 bg-slate-100 animate-pulse rounded-lg" />
          <div className="h-64 w-full bg-slate-50 animate-pulse rounded-lg" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Post not found
        </h1>
        <p className="text-slate-500 mb-6">This post may have been removed.</p>
        <Link href="/" className="text-primary font-medium hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(post.domain);
  const body = post.body;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-700 mb-8 transition-colors font-medium"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to feed
      </Link>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {category && (
          <Badge className={`text-xs font-medium border ${category.color}`}>
            {category.icon} {category.name}
          </Badge>
        )}
        <Badge
          variant="outline"
          className={`text-xs font-medium ${difficultyColors[post.difficulty]}`}
        >
          {post.difficulty}
        </Badge>
        {post.ai_tools.map((tool) => (
          <span
            key={tool}
            className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium"
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-slate-900 tracking-tight mb-4">
        {post.title}
      </h1>

      <p className="text-lg text-slate-500 leading-relaxed mb-8">
        {post.summary}
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-8">
        <span className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-xs font-bold text-white">
            {post.author_name[0]}
          </div>
          <span className="font-medium text-slate-700">
            {post.author_name}
          </span>
        </span>
        <span>
          {new Date(post.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>

      <Separator className="mb-10 bg-slate-100" />

      {/* Video embed */}
      {body.videoUrl && <VideoEmbed url={body.videoUrl} />}

      {/* Steps */}
      {body.steps && body.steps.length > 0 && (
        <div className="space-y-10">
          {body.steps.map((step, i) => (
            <div key={i}>
              {step.title && (
                <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {i + 1}
                  </span>
                  {step.title}
                </h2>
              )}
              <div className="pl-11 prose prose-slate max-w-none prose-p:leading-relaxed prose-p:text-slate-600 prose-pre:bg-slate-50 prose-pre:border prose-pre:border-slate-200 prose-code:text-sm prose-code:before:content-none prose-code:after:content-none">
                {step.content.split("\n").map((line, j) => {
                  if (line.startsWith("```")) return null;
                  if (!line.trim()) return <br key={j} />;
                  return (
                    <p key={j} className="mb-2">
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <Separator className="my-10 bg-slate-100" />

      {/* Engagement bar */}
      <div className="flex items-center gap-4">
        <VoteButton
          postId={post.id}
          initialCount={post.upvote_count}
          initialVoted={false}
        />
        <span className="flex items-center gap-1.5 text-sm text-slate-400">
          <MessageCircle className="h-4 w-4" />
          {post.comment_count} comments
        </span>
        {post.tags.length > 0 && (
          <div className="flex gap-1.5 ml-auto">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
