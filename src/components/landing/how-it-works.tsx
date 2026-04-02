import { Compass, BookOpen, Share2 } from "lucide-react";

const steps = [
  {
    icon: Compass,
    number: "1",
    title: "Browse by category",
    description:
      "Find AI use cases for writing, business, education, productivity, and more — organized so you can find what matters to you.",
  },
  {
    icon: BookOpen,
    number: "2",
    title: "Follow step-by-step",
    description:
      "Each use case is a practical guide with real prompts, screenshots, and tips you can copy and try immediately.",
  },
  {
    icon: Share2,
    number: "3",
    title: "Share what works for you",
    description:
      "Discovered a great AI trick? Share it with the community. Upvote the best tips so everyone benefits.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          How it works
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>
                <step.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
