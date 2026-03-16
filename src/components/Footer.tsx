import { Link } from "react-router-dom";
import logo from "@/assets/editflow-logo.png";
import { Instagram, Youtube, Mail, Phone } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-background py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <img src={logo} alt="EditFlow" className="h-[150px] w-auto" />
          <p className="text-sm text-muted-foreground max-w-xs">
            Professional video editing for creators, brands, and businesses.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["Portfolio", "Services", "Pricing", "About", "Contact"].map((l) => (
              <Link key={l} to={`/${l.toLowerCase()}`} className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Services</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Reel Editing</p>
            <p>YouTube Editing</p>
            <p>Promo & Ads</p>
            <p>Motion Graphics</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/editflow9?igsh=MTRnaTNkbzB2ODhuYg==" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://youtube.com/playlist?list=PLogZHG_0jlazFKwXN6v4Qf-PUJhobYMvX&si=VVaN7geIjROVCtgo" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Youtube size={20} />
            </a>
            <a href="mailto:editflow@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
            <a href="tel:9863937524" className="text-muted-foreground hover:text-primary transition-colors">
              <Phone size={20} />
            </a>
          </div>
          <div className="mt-4 text-sm text-muted-foreground space-y-1">
            <p>editflow@gmail.com</p>
            <p>9863937524 / 7005976263</p>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} EditFlow. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
