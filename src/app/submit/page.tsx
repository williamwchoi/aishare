import { Metadata } from "next";
import { PostForm } from "@/components/posts/post-form";

export const metadata: Metadata = {
  title: "Share a Use Case",
  description: "Share your favorite AI use case with the community.",
};

export default function SubmitPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
          Share a Use Case
        </h1>
        <p className="text-slate-500">
          Describe how you use AI in your daily life or work. Be specific —
          include the prompts, tools, and steps that make it work.
        </p>
      </div>
      <PostForm />
    </div>
  );
}
