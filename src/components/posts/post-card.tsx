import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";
import { Post } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";
import { VoteButton } from "@/components/posts/vote-button";

const difficultyColors: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced: "bg-red-100 text-red-700",
};

const formatLabels: Record<string, string> = {
  guide: "📖 Guide",
  video: "🎬 Video",
  tip: "💡 Quick Tip",
};

function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function PostCard({ post }: { post: Post }) {
  const category = getCategoryBySlug(post.domain);

  return (
    <Card className="group hover:shadow-md transition-all duration-200 hover:border-primary/20">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          {/* Vote column */}
          <VoteButton
            postId={post.id}
            initialCount={post.upvote_count}
            initialVoted={post.has_voted ?? false}
          />

          {/* Content */}
          <Link href={`/posts/${post.id}`} className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs text-muted-foreground">
                {formatLabels[post.format_type] || "📖 Guide"}
              </span>
              {category && (
                <Badge
                  variant="outline"
                  className={`text-xs ${category.color}`}
                >
                  {category.icon} {category.name}
                </Badge>
              )}
              <Badge
                variant="secondary"
                className={`text-xs ${difficultyColors[post.difficulty]}`}
              >
                {post.difficulty}
              </Badge>
            </div>

            <h3 className="font-semibold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>

            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {post.summary}
            </p>

            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-[10px] font-medium">
                  {post.author_name[0]}
                </div>
                {post.author_name}
              </span>
              <span>{timeAgo(post.created_at)}</span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3.5 w-3.5" />
                {post.comment_count}
              </span>
              <div className="flex gap-1">
                {post.ai_tools.map((tool) => (
                  <Badge
                    key={tool}
                    variant="outline"
                    className="text-[10px] px-1.5 py-0"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
