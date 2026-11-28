import { CheckCircle2 } from "lucide-react";
import Counter from "./Counter";
import fwdVehicle from "@/assets/field-fwdmachine.png";

const points = [
  "17+ years of multi-disciplinary survey expertise",
  "Pan-India delivery on NH and state highway projects",
  "Experienced supervisors and certified data operators",
  "Quality-first methodology aligned with client SOPs",
];

const About = () => (
  <section id="about" className="py-20 md:py-28 bg-secondary/40">
    <div className="container grid lg:grid-cols-2 gap-12 items-center">
      <div className="reveal">
        <span className="text-primary font-semibold uppercase tracking-wider text-sm">About Us</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy">
          Engineering data you can build decisions on
        </h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          MR Engineering Solution is a professionally managed multi-disciplinary firm undertaking Urban
          and Rural Infrastructure Development, Traffic & Transportation Studies, and Socio-Economic
          Studies. Our team brings deep expertise across feasibility studies, detailed engineering,
          techno-economic analysis and on-ground survey operations.
        </p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-foreground/90">
              <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={20} />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="reveal space-y-6">
        <div className="rounded-2xl overflow-hidden shadow-elegant border border-border">
          <img
            src={fwdVehicle}
            alt="MR Engineering Solution KUAB FWD survey vehicle on highway"
            loading="lazy"
            className="w-full h-64 sm:h-80 object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
          <Counter end={17} label="Years Experience" />
        </div>
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
          <Counter end={250} label="Projects Delivered" />
        </div>
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
          <Counter end={50} label="Expert Staff" />
        </div>
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
          <Counter end={25} label="Clients Served" />
        </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;