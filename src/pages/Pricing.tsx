import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    per: "per video",
    features: ["Basic editing & cuts", "Music & sound effects", "1 revision round", "48h delivery"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹2,499",
    per: "per video",
    features: ["Transitions & effects", "Motion graphics", "Color grading", "3 revision rounds", "24h delivery"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₹4,999",
    per: "per video",
    features: ["Cinematic edits", "Advanced VFX", "Custom animations", "Unlimited revisions", "Priority delivery"],
    highlighted: false,
  },
];

const PricingPage = () => (
  <main className="pt-24 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionReveal>
        <h1 className="text-4xl sm:text-5xl font-bold text-center">
          Simple <span className="gradient-text">Pricing</span>
        </h1>
        <p className="mt-4 text-muted-foreground text-center max-w-md mx-auto">
          Transparent pricing. No hidden fees. Pick the plan that fits your needs.
        </p>
      </SectionReveal>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {plans.map((p, i) => (
          <SectionReveal key={p.name} delay={i * 0.1}>
            <div
              className={`card-surface p-8 relative ${
                p.highlighted ? "ring-2 ring-primary glow-purple-sm" : ""
              }`}
            >
              {p.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 gradient-bg text-xs font-bold tracking-widest uppercase rounded-full text-primary-foreground">
                  Recommended
                </div>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold" style={{ fontFeatureSettings: "'tnum' on" }}>{p.price}</span>
                <span className="text-sm text-muted-foreground ml-2">{p.per}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check size={16} className="text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="block mt-8">
                <Button
                  variant={p.highlighted ? "gradient" : "gradient-outline"}
                  className="w-full"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </main>
);

export default PricingPage;
