import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sort = searchParams.get("sort") || "trending";
  const domain = searchParams.get("domain");
  const difficulty = searchParams.get("difficulty");
  const tool = searchParams.get("tool");
  const q = searchParams.get("q");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = parseInt(searchParams.get("offset") || "0");
  const voterId = searchParams.get("voter_id");

  let query = supabase.from("posts").select("*");

  // Filters
  if (domain) query = query.eq("domain", domain);
  if (difficulty) query = query.eq("difficulty", difficulty);
  if (tool) query = query.contains("ai_tools", [tool]);
  if (q) {
    query = query.or(
      `title.ilike.%${q}%,summary.ilike.%${q}%`
    );
  }

  // Sorting
  if (sort === "new") {
    query = query.order("created_at", { ascending: false });
  } else if (sort === "top") {
    query = query.order("upvote_count", { ascending: false });
  } else {
    // trending — fetch all then sort in JS (Supabase can't do computed sort)
    query = query.order("created_at", { ascending: false });
  }

  query = query.range(offset, offset + limit - 1);

  const { data: posts, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // For trending, compute score and re-sort
  let result = posts || [];
  if (sort === "trending") {
    const now = Date.now();
    result = result
      .map((p) => ({
        ...p,
        _score:
          p.upvote_count /
          Math.pow(
            (now - new Date(p.created_at).getTime()) / 3600000 + 2,
            1.5
          ),
      }))
      .sort((a, b) => b._score - a._score)
      .map(({ _score, ...p }) => p);
  }

  // Check which posts the voter has voted on
  if (voterId && result.length > 0) {
    const postIds = result.map((p) => p.id);
    const { data: votes } = await supabase
      .from("votes")
      .select("post_id")
      .eq("voter_id", voterId)
      .in("post_id", postIds);

    const votedIds = new Set(votes?.map((v) => v.post_id) || []);
    result = result.map((p) => ({
      ...p,
      has_voted: votedIds.has(p.id),
    }));
  }

  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, summary, steps, videoUrl, aiTools, domain, difficulty, tags, authorName } = body;

    if (!title?.trim() || !summary?.trim() || !domain) {
      return NextResponse.json(
        { error: "Title, summary, and category are required." },
        { status: 400 }
      );
    }

    if (!steps || steps.length === 0) {
      return NextResponse.json(
        { error: "At least one step is required." },
        { status: 400 }
      );
    }

    const postBody = {
      steps: steps.filter((s: { title: string; content: string }) => s.title?.trim() || s.content?.trim()),
      ...(videoUrl ? { videoUrl } : {}),
    };

    const formatType = videoUrl ? "video" : steps.length <= 2 ? "tip" : "guide";

    const { data, error } = await supabase
      .from("posts")
      .insert({
        title: title.trim(),
        summary: summary.trim(),
        body: postBody,
        format_type: formatType,
        difficulty: difficulty || "beginner",
        domain,
        ai_tools: aiTools || [],
        tags: tags || [],
        author_name: (authorName || "Anonymous").trim(),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
