import Link from "next/link";
import { categories } from "@/lib/categories";

export function CategoriesPreview() {
  return (
    <section className="py-12 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          Browse by category
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Find AI use cases for the area that matters most to you.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}>
              <div
                className={`rounded-xl border p-4 text-center hover:shadow-md transition-all cursor-pointer ${cat.color}`}
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="font-medium text-sm">{cat.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
