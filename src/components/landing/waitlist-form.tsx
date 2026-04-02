"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Check, Loader2 } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="waitlist" className="py-20 px-6">
      <div className="max-w-xl mx-auto text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Mail className="h-7 w-7 text-primary" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Get early access
        </h2>
        <p className="text-muted-foreground mb-8">
          Be the first to share your AI use cases and discover what works for
          others. We&apos;ll let you know when we launch.
        </p>

        {status === "success" ? (
          <div className="flex items-center justify-center gap-2 text-green-600 bg-green-50 rounded-lg p-4">
            <Check className="h-5 w-5" />
            <span className="font-medium">
              You&apos;re on the list! We&apos;ll be in touch.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 text-base"
              disabled={status === "loading"}
            />
            <Button
              type="submit"
              size="lg"
              className="h-12 px-8 text-base shrink-0"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Joining...
                </>
              ) : (
                "Join Waitlist"
              )}
            </Button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
        )}
      </div>
    </section>
  );
}
