import { Hero } from "@/components/landing/hero";
import { ProblemSection } from "@/components/landing/problem-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturedPosts } from "@/components/landing/featured-posts";
import { CategoriesPreview } from "@/components/landing/categories-preview";
import { WaitlistForm } from "@/components/landing/waitlist-form";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <CategoriesPreview />
      <FeaturedPosts />
      <WaitlistForm />
    </>
  );
}
