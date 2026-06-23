import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/navbar-logo.png";
import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#clients", label: "Clients" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
  { href: "/Methodology", label:"Methodology"},
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/90 backdrop-blur shadow-card" : "bg-background/70 backdrop-blur-sm"
      )}
    >
      <nav className="container flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2">
<img src={logo} alt="MR Engg Solution logo" className="h-[70px] w-[120px] md:h-[100px] md:w-[180px] object-contain" style={{ position: "absolute" }}/>
          <span className="hidden sm:block font-bold text-brand-navy leading-tight" style={{ marginLeft: "150px",fontSize: "26px", }}>
             Engineering <br />
            <span className="font-bold text-brand-navy">Solutions </span>
          </span>
        </a>
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-elegant hover:scale-105 transition-transform"
        >
          Get a Quote
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-md text-brand-navy hover:bg-secondary"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height] duration-300 bg-background border-t border-border",
          open ? "max-h-[480px]" : "max-h-0"
        )}
      >
        <ul className="container py-4 flex flex-col gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 rounded-md text-foreground hover:bg-secondary hover:text-primary font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center items-center px-5 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold"
          >
            Get a Quote
          </a>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;