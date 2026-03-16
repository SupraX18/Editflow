import SectionReveal from "@/components/SectionReveal";
import logo from "@/assets/editflow-logo.png";

const skills = ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics", "Color Grading", "Sound Design"];

const timeline = [
  { year: "2021", event: "EditFlow founded — started editing reels for local creators." },
  { year: "2022", event: "Expanded to YouTube and brand content. Crossed 200+ projects." },
  { year: "2023", event: "Built a team of editors. Served 50+ creators and brands." },
  { year: "2024", event: "1,200+ videos delivered. Trusted by creators across India." },
];

const AboutPage = () => (
  <main className="pt-24 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionReveal>
        <div className="flex items-center gap-4 mb-8">
          <img src={logo} alt="EditFlow" className="h-[150px] w-auto" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold">
          About <span className="gradient-text">EditFlow</span>
        </h1>
      </SectionReveal>

      <SectionReveal delay={0.1}>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl leading-relaxed">
          EditFlow is a creative video editing studio focused on transforming raw footage into cinematic content for creators and brands. We combine technical expertise with creative vision to deliver videos that captivate audiences.
        </p>
      </SectionReveal>

      {/* Skills */}
      <SectionReveal delay={0.2}>
        <h2 className="text-2xl font-bold mt-16 mb-6">
          Our <span className="gradient-text">Toolkit</span>
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="px-4 py-2 rounded-lg bg-card text-sm font-medium text-muted-foreground border border-border">
              {s}
            </span>
          ))}
        </div>
      </SectionReveal>

      {/* Timeline */}
      <SectionReveal delay={0.3}>
        <h2 className="text-2xl font-bold mt-16 mb-8">
          Our <span className="gradient-text">Journey</span>
        </h2>
        <div className="space-y-6">
          {timeline.map((t, i) => (
            <SectionReveal key={t.year} delay={i * 0.08}>
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary-foreground">{t.year}</span>
                </div>
                <div className="pt-3">
                  <p className="text-muted-foreground">{t.event}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </SectionReveal>
    </div>
  </main>
);

export default AboutPage;
