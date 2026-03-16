import { useState } from "react";
import { Play } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { projects, categories, type Category } from "@/data/projects";

const PortfolioPage = () => {
  const [filter, setFilter] = useState<Category | "All">("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Our <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="mt-4 text-muted-foreground max-w-lg">
            Browse our latest work across reels, YouTube, ads, and brand content.
          </p>
        </SectionReveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c as Category | "All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                filter === c
                  ? "gradient-bg text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <SectionReveal key={p.id} delay={i * 0.05}>
              <div className="group card-surface overflow-hidden cursor-pointer">
                <div className="relative aspect-video overflow-hidden rounded-t-xl">
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <Play size={40} className="text-primary" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium tracking-widest uppercase text-primary">{p.category}</p>
                  <h3 className="text-sm font-bold mt-1">{p.title}</h3>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </main>
  );
};

export default PortfolioPage;
