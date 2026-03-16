import SectionReveal from "@/components/SectionReveal";
import { Film, Youtube, Megaphone, Sparkles } from "lucide-react";

const servicesData = [
  {
    icon: Film,
    title: "Reel Editing",
    desc: "Quick, punchy edits for Instagram Reels and TikTok. Trending transitions, sound syncing, captions, and color grading to make your short-form content pop.",
    features: ["Trending transitions", "Sound sync & beat matching", "Caption overlays", "Color grading"],
  },
  {
    icon: Youtube,
    title: "YouTube Editing",
    desc: "Professional long-form editing for vlogs, tutorials, gaming, and more. Complete with intros, outros, B-roll integration, and audience retention techniques.",
    features: ["Custom intros & outros", "B-roll integration", "Jump cut optimization", "Thumbnail-ready exports"],
  },
  {
    icon: Megaphone,
    title: "Promo & Ads",
    desc: "High-impact promotional videos for brands and businesses. Designed to convert viewers into customers with cinematic quality and strategic storytelling.",
    features: ["Brand-aligned editing", "CTA optimization", "Multi-platform exports", "Script-to-screen execution"],
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    desc: "Dynamic animated text, lower thirds, logo reveals, and visual effects that elevate your content from amateur to professional studio quality.",
    features: ["Animated typography", "Logo animations", "Lower thirds & overlays", "Visual effects & compositing"],
  },
];

const ServicesPage = () => (
  <main className="pt-24 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionReveal>
        <h1 className="text-4xl sm:text-5xl font-bold">
          Our <span className="gradient-text">Services</span>
        </h1>
        <p className="mt-4 text-muted-foreground max-w-lg">
          Everything you need to transform raw footage into cinematic content.
        </p>
      </SectionReveal>

      <div className="mt-16 space-y-12">
        {servicesData.map((s, i) => (
          <SectionReveal key={s.title} delay={i * 0.08}>
            <div className="card-surface p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                  <s.icon size={28} className="text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {s.features.map((f) => (
                  <div key={f} className="bg-background rounded-lg px-4 py-3 text-sm text-muted-foreground border border-border">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </main>
);

export default ServicesPage;
