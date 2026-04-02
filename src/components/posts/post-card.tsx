import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUp, MessageCircle } from "lucide-react";
import { Post } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";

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

export function PostCard({ post }: { post: Post }) {
  const category = getCategoryBySlug(post.domain);

  return (
    <Link href={`/posts/${post.slug}`}>
      <Card className="group hover:shadow-md transition-all duration-200 hover:border-primary/20 cursor-pointer">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Upvote column */}
            <div className="flex flex-col items-center gap-0.5 pt-1 min-w-[40px]">
              <ArrowUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">
                {post.upvotes}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs text-muted-foreground">
                  {formatLabels[post.formatType]}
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
                    {post.author.name[0]}
                  </div>
                  {post.author.name}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {post.comments}
                </span>
                <div className="flex gap-1">
                  {post.aiTools.map((tool) => (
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
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
