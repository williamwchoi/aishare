import { Brain, Search, MessagesSquare } from "lucide-react";

const problems = [
  {
    icon: Brain,
    title: "Overwhelmed by AI news",
    description:
      "New tools launch every day. You don't know what's worth trying and what's just hype.",
  },
  {
    icon: Search,
    title: "Don't know where to start",
    description:
      "You've heard AI can help, but you're not sure how to apply it to your actual work or life.",
  },
  {
    icon: MessagesSquare,
    title: "Tips are scattered everywhere",
    description:
      "Useful advice is buried across Reddit, YouTube, Discord, and newsletters. Good luck finding it.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
          Sound familiar?
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          You&apos;re not alone. Most people feel this way about AI.
        </p>
        <div className="grid sm:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="text-center p-6 rounded-xl border bg-card"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <p.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
