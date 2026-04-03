import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

type Props = {
  params: Promise<{ id: string }>;
};

export async function POST(request: Request, { params }: Props) {
  const { id } = await params;
  const { voter_id } = await request.json();

  if (!voter_id) {
    return NextResponse.json({ error: "voter_id required" }, { status: 400 });
  }

  // Check if vote exists
  const { data: existing } = await supabase
    .from("votes")
    .select("id")
    .eq("post_id", id)
    .eq("voter_id", voter_id)
    .maybeSingle();

  if (existing) {
    // Un-vote: delete vote, decrement count
    await supabase.from("votes").delete().eq("id", existing.id);

    const { data: post } = await supabase
      .from("posts")
      .select("upvote_count")
      .eq("id", id)
      .single();

    if (post) {
      await supabase
        .from("posts")
        .update({ upvote_count: Math.max(0, post.upvote_count - 1) })
        .eq("id", id);
    }

    const { data: updated } = await supabase
      .from("posts")
      .select("upvote_count")
      .eq("id", id)
      .single();

    return NextResponse.json({
      voted: false,
      upvote_count: updated?.upvote_count ?? 0,
    });
  } else {
    // Add vote: insert vote, increment count
    const { error } = await supabase
      .from("votes")
      .insert({ post_id: id, voter_id });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const { data: post } = await supabase
      .from("posts")
      .select("upvote_count")
      .eq("id", id)
      .single();

    if (post) {
      await supabase
        .from("posts")
        .update({ upvote_count: post.upvote_count + 1 })
        .eq("id", id);
    }

    const { data: updated } = await supabase
      .from("posts")
      .select("upvote_count")
      .eq("id", id)
      .single();

    return NextResponse.json({
      voted: true,
      upvote_count: updated?.upvote_count ?? 0,
    });
  }
}
