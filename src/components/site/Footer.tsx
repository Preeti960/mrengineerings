import { Facebook, Linkedin, Instagram, Twitter } from "lucide-react";
import logo from "@/assets/mr-logo.png";

const Footer = () => (
  <footer className="bg-brand-navy text-white/80">
    <div className="container py-14 grid md:grid-cols-4 gap-10">
      <div className="md:col-span-2">
        <img src={logo} alt="MR Engg Solution" className="h-14 bg-white rounded-lg p-2" />
        <p className="mt-4 text-sm max-w-md">
          MR Engineering Solutions — multi-disciplinary traffic, transportation and infrastructure
          survey services across India.
        </p>
        <div className="mt-5 flex gap-3">
          {[Facebook, Linkedin, Instagram, Twitter].map((Ic, i) => (
            <a key={i} href="#" aria-label="social" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors">
              <Ic size={18} />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          {["About", "Services", "Projects", "Team", "Contact"].map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors">{l}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Contact</h4>
        <ul className="space-y-2 text-sm">
          <li>+91 99286 78216</li>
          <li>mr.engineer216@gmail.com</li>
          <li>Jhunjhunu, Rajasthan</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container py-5 text-xs text-white/60 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} MR Engineering Solutions. All rights reserved.</span>
        <span>Designed for performance & accessibility.</span>
      </div>
    </div>
  </footer>
);

export default Footer;