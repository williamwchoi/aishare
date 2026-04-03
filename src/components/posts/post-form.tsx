"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Loader2, GripVertical } from "lucide-react";
import { categories } from "@/lib/categories";
import { VideoEmbed } from "@/components/posts/video-embed";

const AI_TOOLS = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Midjourney",
  "DALL-E",
  "Perplexity",
  "Copilot",
  "Canva AI",
  "Notion AI",
  "Runway",
  "ElevenLabs",
  "Sora",
];

interface Step {
  title: string;
  content: string;
}

export function PostForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [steps, setSteps] = useState<Step[]>([
    { title: "", content: "" },
    { title: "", content: "" },
  ]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [customTool, setCustomTool] = useState("");
  const [domain, setDomain] = useState("");
  const [difficulty, setDifficulty] = useState("beginner");
  const [tagsInput, setTagsInput] = useState("");
  const [authorName, setAuthorName] = useState("");

  function addStep() {
    setSteps([...steps, { title: "", content: "" }]);
  }

  function removeStep(index: number) {
    if (steps.length <= 1) return;
    setSteps(steps.filter((_, i) => i !== index));
  }

  function updateStep(index: number, field: keyof Step, value: string) {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setSteps(newSteps);
  }

  function toggleTool(tool: string) {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
    );
  }

  function addCustomTool() {
    if (customTool.trim() && !selectedTools.includes(customTool.trim())) {
      setSelectedTools([...selectedTools, customTool.trim()]);
      setCustomTool("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          summary,
          steps: steps.filter((s) => s.title.trim() || s.content.trim()),
          videoUrl: videoUrl.trim() || undefined,
          aiTools: selectedTools.map((t) => t.toLowerCase()),
          domain,
          difficulty,
          tags,
          authorName: authorName || "Anonymous",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      router.push(`/posts/${data.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          Title <span className="text-red-500">*</span>
        </label>
        <Input
          placeholder='e.g., "How I Use ChatGPT to Plan My Workouts"'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="text-base"
          maxLength={120}
        />
        <p className="text-xs text-muted-foreground mt-1">
          {title.length}/120 characters
        </p>
      </div>

      {/* Summary */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          Summary <span className="text-red-500">*</span>
        </label>
        <textarea
          placeholder="A one-line description of what this use case does and why it's useful"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          required
          maxLength={280}
          rows={2}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="text-xs text-muted-foreground mt-1">
          {summary.length}/280 characters
        </p>
      </div>

      {/* Video URL */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          Video URL{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </label>
        <Input
          type="url"
          placeholder="Paste a YouTube or Loom link"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        {videoUrl && (
          <div className="mt-3">
            <VideoEmbed url={videoUrl} />
          </div>
        )}
      </div>

      <Separator />

      {/* Steps */}
      <div>
        <label className="block text-sm font-medium mb-3">
          Steps <span className="text-red-500">*</span>
          <span className="text-muted-foreground font-normal ml-2">
            Break down your use case into clear steps
          </span>
        </label>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={i} className="relative border rounded-lg p-4 bg-card">
              <div className="flex items-center gap-2 mb-3">
                <GripVertical className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground">
                  Step {i + 1}
                </span>
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(i)}
                    className="ml-auto text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <Input
                placeholder="Step title (e.g., 'The Prompt I Use')"
                value={step.title}
                onChange={(e) => updateStep(i, "title", e.target.value)}
                className="mb-2"
              />
              <textarea
                placeholder="Describe this step in detail. Include prompts, tips, examples..."
                value={step.content}
                onChange={(e) => updateStep(i, "content", e.target.value)}
                rows={4}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addStep}
          className="mt-3"
        >
          <Plus className="h-4 w-4 mr-1" /> Add Step
        </Button>
      </div>

      <Separator />

      {/* AI Tools */}
      <div>
        <label className="block text-sm font-medium mb-2">
          AI Tools Used <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-wrap gap-2 mb-3">
          {AI_TOOLS.map((tool) => (
            <Badge
              key={tool}
              variant={selectedTools.includes(tool) ? "default" : "outline"}
              className="cursor-pointer select-none"
              onClick={() => toggleTool(tool)}
            >
              {tool}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Other tool..."
            value={customTool}
            onChange={(e) => setCustomTool(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomTool();
              }
            }}
            className="max-w-[200px]"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addCustomTool}
          >
            Add
          </Button>
        </div>
      </div>

      {/* Category + Difficulty */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            required
            className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Difficulty</label>
          <div className="flex gap-2">
            {(["beginner", "intermediate", "advanced"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                  difficulty === d
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground hover:border-primary/50"
                }`}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          Tags{" "}
          <span className="text-muted-foreground font-normal">
            (comma-separated)
          </span>
        </label>
        <Input
          placeholder="e.g., email, productivity, time-saving"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
        />
      </div>

      {/* Author */}
      <div>
        <label className="block text-sm font-medium mb-1.5">Your Name</label>
        <Input
          placeholder="Anonymous"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className="max-w-[300px]"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Publishing...
          </>
        ) : (
          "Publish Use Case"
        )}
      </Button>
    </form>
  );
}
