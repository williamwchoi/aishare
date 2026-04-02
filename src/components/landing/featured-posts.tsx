import { posts } from "@/lib/posts";
import { PostCard } from "@/components/posts/post-card";

export function FeaturedPosts() {
  const featured = [...posts].sort((a, b) => b.upvotes - a.upvotes).slice(0, 6);

  return (
    <section id="posts" className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          Popular use cases
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Real examples from real people. Click any to read the full guide.
        </p>
        <div className="flex flex-col gap-3">
          {featured.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
