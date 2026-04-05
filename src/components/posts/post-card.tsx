import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MessageCircle } from "lucide-react";
import { Post } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";
import { VoteButton } from "@/components/posts/vote-button";

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald-50 text-emerald-600 border-emerald-200",
  intermediate: "bg-amber-50 text-amber-600 border-amber-200",
  advanced: "bg-red-50 text-red-600 border-red-200",
};

const formatLabels: Record<string, string> = {
  guide: "📖 Guide",
  video: "🎬 Video",
  tip: "💡 Tip",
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
    <div className="group relative bg-white rounded-xl border border-slate-100 p-5 transition-all duration-200 hover:shadow-[0_4px_20px_rgba(249,112,102,0.08)] hover:border-slate-200">
      <div className="flex items-start gap-4">
        {/* Vote column */}
        <VoteButton
          postId={post.id}
          initialCount={post.upvote_count}
          initialVoted={post.has_voted ?? false}
        />

        {/* Content */}
        <Link href={`/posts/${post.id}`} className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              {formatLabels[post.format_type] || "📖 Guide"}
            </span>
            {category && (
              <Badge className={`text-[11px] px-2 py-0.5 font-medium border ${category.color}`}>
                {category.icon} {category.name}
              </Badge>
            )}
            <Badge
              variant="outline"
              className={`text-[11px] px-2 py-0.5 font-medium ${difficultyColors[post.difficulty]}`}
            >
              {post.difficulty}
            </Badge>
          </div>

          <h3 className="font-semibold text-[15px] leading-snug text-slate-900 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-sm text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {post.summary}
          </p>

          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary/80 to-primary/40 flex items-center justify-center text-[10px] font-bold text-white">
                {post.author_name[0]}
              </div>
              <span className="font-medium text-slate-600">{post.author_name}</span>
            </span>
            <span>{timeAgo(post.created_at)}</span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" />
              {post.comment_count}
            </span>
            <div className="flex gap-1 ml-auto">
              {post.ai_tools.slice(0, 2).map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium"
                >
                  {tool}
                </span>
              ))}
              {post.ai_tools.length > 2 && (
                <span className="text-[10px] text-slate-400">
                  +{post.ai_tools.length - 2}
                </span>
              )}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
