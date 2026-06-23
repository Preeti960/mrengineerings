import hero from "@/assets/hero-highway.jpg";
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => (
  <section id="home" className="relative min-h-[100svh] flex items-center pt-20 overflow-hidden">
    <img
      src={hero}
      alt="Modern highway with traffic survey operations"
      width={1920}
      height={1080}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 "/>
    <div className="container relative z-10 text-primary-foreground py-20">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 text-sm- font-medium mb-6 reveal text-slate-900 ">
          <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse " />
          Trusted by CRISIL, NCRTC, Knight Frank & more
        </span>
        <h1 className="reveal text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
          MR Engineering Solutions
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-semibold mt-4 text-white/90">
            Professional Traffic Survey & Infrastructure Data Solutions
          </span>
        </h1>
        <p className="reveal text-base sm:text-lg text-white/85 max-w-2xl mb-8">
          A multi-disciplinary engineering firm delivering accurate traffic, transportation and
          topographical survey data across India's highways and cities.
        </p>
        <div className="reveal flex flex-wrap gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-105 transition-transform"
          >
            Contact Us <ArrowRight size={18} />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/20 transition-colors"
          >
            <PlayCircle size={18} /> Our Services
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;