import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";
import { Film, Youtube, Megaphone, Sparkles, Upload, Paintbrush, MessageSquare, CheckCircle, Play, Quote } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { projects } from "@/data/projects";

const services = [
  { icon: Film, title: "Reel Editing", desc: "Short-form edits for Instagram and TikTok." },
  { icon: Youtube, title: "YouTube Editing", desc: "Long-form videos including vlogs and gaming." },
  { icon: Megaphone, title: "Promo & Ads", desc: "Professional promotional and brand videos." },
  { icon: Sparkles, title: "Motion Graphics", desc: "Animated text, effects, and transitions." },
];

const steps = [
  { icon: Upload, title: "Send Footage", desc: "Share your raw files with us." },
  { icon: Paintbrush, title: "Creative Editing", desc: "We craft your story." },
  { icon: MessageSquare, title: "Client Review", desc: "Share feedback, we refine." },
  { icon: CheckCircle, title: "Final Delivery", desc: "Get your polished video." },
];

const testimonials = [
  { text: "EditFlow turned my raw clips into cinematic reels. Absolutely blown away.", author: "Content Creator" },
  { text: "Fast turnaround, incredible quality. They understand exactly what I need.", author: "Brand Manager" },
  { text: "The motion graphics they added elevated my YouTube channel to the next level.", author: "YouTuber" },
];

const HomePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[150px] animate-glow-pulse" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]"
            >
              Turn Your Raw Footage Into{" "}
              <span className="gradient-text">Cinematic Stories</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-6 text-lg text-muted-foreground max-w-lg"
            >
              Professional video editing for creators, brands, and businesses who demand quality.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/portfolio">
                <Button variant="gradient" size="lg">View Portfolio</Button>
              </Link>
              <Link to="/contact">
                <Button variant="gradient-outline" size="lg">Hire EditFlow</Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-12 flex gap-8 text-sm"
            >
              {[["50+", "Creators Served"], ["1,200+", "Videos Delivered"], ["4.9★", "Client Rating"]].map(([num, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold gradient-text">{num}</p>
                  <p className="text-muted-foreground">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center">
              What We <span className="gradient-text">Do</span>
            </h2>
            <p className="text-muted-foreground text-center mt-4 max-w-md mx-auto">
              From short-form reels to cinematic brand films, we handle it all.
            </p>
          </SectionReveal>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.08}>
                <div className="card-surface p-6 h-full hover:scale-[1.02] transition-transform duration-200">
                  <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                    <s.icon size={24} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold">
                  Featured <span className="gradient-text">Work</span>
                </h2>
                <p className="text-muted-foreground mt-2">A selection of our recent projects.</p>
              </div>
              <Link to="/portfolio">
                <Button variant="gradient-outline" size="sm">View All</Button>
              </Link>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((p, i) => (
              <SectionReveal key={p.id} delay={i * 0.06}>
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
      </section>

      {/* Workflow */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center">
              How It <span className="gradient-text">Works</span>
            </h2>
          </SectionReveal>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4">
                    <s.icon size={28} className="text-primary-foreground" />
                  </div>
                  <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Step {i + 1}</p>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center">
              What Clients <span className="gradient-text">Say</span>
            </h2>
          </SectionReveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="card-surface p-6 h-full">
                  <Quote size={24} className="text-primary mb-4" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.text}</p>
                  <p className="mt-4 text-xs font-medium tracking-widest uppercase text-primary">— {t.author}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Ready to Make Your Content{" "}
              <span className="gradient-text">Stand Out?</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-lg mx-auto">
              Let's transform your raw footage into something extraordinary.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link to="/contact">
                <Button variant="gradient" size="lg">Hire EditFlow</Button>
              </Link>
              <Link to="/contact">
                <Button variant="gradient-outline" size="lg">Contact Us</Button>
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
