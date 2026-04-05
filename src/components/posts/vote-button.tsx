"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { getVoterId } from "@/lib/voter";

interface VoteButtonProps {
  postId: string;
  initialCount: number;
  initialVoted: boolean;
}

export function VoteButton({
  postId,
  initialCount,
  initialVoted,
}: VoteButtonProps) {
  const [count, setCount] = useState(initialCount);
  const [voted, setVoted] = useState(initialVoted);
  const [loading, setLoading] = useState(false);

  async function handleVote(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;

    const voterId = getVoterId();
    const newVoted = !voted;
    const newCount = newVoted ? count + 1 : count - 1;

    setVoted(newVoted);
    setCount(newCount);
    setLoading(true);

    try {
      const res = await fetch(`/api/posts/${postId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voter_id: voterId }),
      });

      if (res.ok) {
        const data = await res.json();
        setVoted(data.voted);
        setCount(data.upvote_count);
      } else {
        setVoted(voted);
        setCount(count);
      }
    } catch {
      setVoted(voted);
      setCount(count);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleVote}
      disabled={loading}
      className={cn(
        "flex flex-col items-center gap-0.5 min-w-[42px] rounded-lg px-2 py-2 transition-all duration-150",
        voted
          ? "text-primary bg-primary/10"
          : "text-slate-400 hover:text-primary hover:bg-primary/5"
      )}
    >
      <ArrowUp
        className={cn(
          "h-4 w-4 transition-transform duration-150",
          voted && "scale-110"
        )}
        fill={voted ? "currentColor" : "none"}
      />
      <span className="text-sm font-bold">{count}</span>
    </button>
  );
}
