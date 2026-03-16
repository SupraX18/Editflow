import { useState } from "react";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Instagram, Youtube, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", projectType: "", budget: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", projectType: "", budget: "", message: "" });
  };

  return (
    <main className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionReveal>
              <h1 className="text-4xl sm:text-5xl font-bold">
                Let's <span className="gradient-text">Talk</span>
              </h1>
              <p className="mt-4 text-muted-foreground max-w-md">
                Have a project in mind? Fill out the form and we'll get back to you within 24 hours.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div>
                  <label className="block text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Sanku"
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="editflow@gmail.com"
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Project Type</label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select type</option>
                    <option value="reels">Reel Editing</option>
                    <option value="youtube">YouTube Editing</option>
                    <option value="ads">Promo & Ads</option>
                    <option value="motion">Motion Graphics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Budget</label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select budget</option>
                    <option value="starter">₹999 — Starter</option>
                    <option value="pro">₹2,499 — Pro</option>
                    <option value="premium">₹4,999 — Premium</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
                <Button variant="gradient" size="lg" type="submit" className="w-full">
                  Send Project
                </Button>
              </form>
            </SectionReveal>
          </div>

          <div className="lg:pt-20">
            <SectionReveal delay={0.2}>
              <div className="card-surface p-8 space-y-6">
                <h3 className="text-lg font-bold">Get in Touch</h3>
                <div className="space-y-4">
                  <a href="mailto:editflow@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Mail size={18} className="text-primary" /> editflow@gmail.com
                  </a>
                  <a href="tel:9863937524" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Phone size={18} className="text-primary" /> 9863937524 / 7005976263
                  </a>
                  <a href="https://www.instagram.com/editflow9?igsh=MTRnaTNkbzB2ODhuYg==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Instagram size={18} className="text-primary" /> @editflow9
                  </a>
                  <a href="https://youtube.com/playlist?list=PLogZHG_0jlazFKwXN6v4Qf-PUJhobYMvX&si=VVaN7geIjROVCtgo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Youtube size={18} className="text-primary" /> EditFlow YouTube
                  </a>
                </div>

                <div className="pt-6 border-t border-border">
                  <h4 className="text-sm font-bold mb-2">WhatsApp</h4>
                  <a
                    href="https://wa.me/919863937524"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
