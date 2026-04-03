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
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced: "bg-red-100 text-red-700",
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          <div className="h-12 w-full bg-muted animate-pulse rounded" />
          <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
          <div className="h-64 w-full bg-muted animate-pulse rounded" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Post not found</h1>
        <p className="text-muted-foreground mb-4">
          This post may have been removed.
        </p>
        <Link href="/" className="text-primary hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(post.domain);
  const body = post.body;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to feed
      </Link>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {category && (
          <Badge variant="outline" className={category.color}>
            {category.icon} {category.name}
          </Badge>
        )}
        <Badge
          variant="secondary"
          className={difficultyColors[post.difficulty]}
        >
          {post.difficulty}
        </Badge>
        {post.ai_tools.map((tool) => (
          <Badge key={tool} variant="outline">
            {tool}
          </Badge>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">
        {post.title}
      </h1>

      <p className="text-lg text-muted-foreground mb-6">{post.summary}</p>

      {/* Author */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
        <span className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
            {post.author_name[0]}
          </div>
          <span className="font-medium text-foreground">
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

      <Separator className="mb-8" />

      {/* Video embed */}
      {body.videoUrl && <VideoEmbed url={body.videoUrl} />}

      {/* Steps */}
      {body.steps && body.steps.length > 0 && (
        <div className="space-y-8">
          {body.steps.map((step, i) => (
            <div key={i}>
              {step.title && (
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {i + 1}
                  </span>
                  {step.title}
                </h2>
              )}
              <div className="pl-10 prose prose-neutral max-w-none prose-p:leading-relaxed prose-pre:bg-muted prose-pre:border prose-code:text-sm prose-code:before:content-none prose-code:after:content-none">
                {step.content.split("\n").map((line, j) => {
                  if (line.startsWith("```")) return null;
                  if (!line.trim()) return <br key={j} />;
                  return <p key={j} className="mb-2">{line}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <Separator className="my-8" />

      {/* Engagement bar */}
      <div className="flex items-center gap-4">
        <VoteButton
          postId={post.id}
          initialCount={post.upvote_count}
          initialVoted={false}
        />
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageCircle className="h-4 w-4" />
          {post.comment_count} comments
        </span>
        {post.tags.length > 0 && (
          <div className="flex gap-1 ml-auto">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
