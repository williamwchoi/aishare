import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowUp, MessageCircle, ArrowLeft, Bookmark } from "lucide-react";
import { posts, getPostBySlug } from "@/lib/posts";
import { getCategoryBySlug } from "@/lib/categories";

const difficultyColors: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced: "bg-red-100 text-red-700",
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = getCategoryBySlug(post.domain);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all posts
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
        {post.aiTools.map((tool) => (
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

      {/* Author & stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
        <span className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
            {post.author.name[0]}
          </div>
          <span className="font-medium text-foreground">
            {post.author.name}
          </span>
        </span>
        <span>
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>

      <Separator className="mb-8" />

      {/* Body */}
      <div className="prose prose-neutral max-w-none prose-headings:font-semibold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-h3:text-lg prose-p:leading-relaxed prose-pre:bg-muted prose-pre:border prose-code:text-sm prose-code:before:content-none prose-code:after:content-none">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>

      <Separator className="my-8" />

      {/* Engagement bar */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" className="gap-2">
          <ArrowUp className="h-4 w-4" />
          {post.upvotes}
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <MessageCircle className="h-4 w-4" />
          {post.comments} comments
        </Button>
        <Button variant="ghost" size="sm" className="gap-2">
          <Bookmark className="h-4 w-4" />
          Save
        </Button>
      </div>

      {/* Waitlist CTA */}
      <div className="mt-12 p-6 rounded-xl border bg-muted/30 text-center">
        <h3 className="font-semibold text-lg mb-2">
          Want to share your own AI use cases?
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Join the waitlist to be first to post, comment, and upvote when we
          launch.
        </p>
        <Link href="/#waitlist">
          <Button>Join the Waitlist</Button>
        </Link>
      </div>
    </article>
  );
}
