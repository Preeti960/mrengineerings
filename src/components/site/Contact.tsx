import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const r = schema.safeParse(form);

    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }

    const message = `*New Contact Form Submission*

Name: ${form.name}
Email: ${form.email}
Message:
${form.message}`;

    const whatsappNumber = "919928678216"; // Replace with your WhatsApp number

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    toast.success("Redirecting to WhatsApp...");

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container grid lg:grid-cols-2 gap-10">
        <div className="reveal">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Contact</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy">Let's discuss your project</h2>
          <p className="mt-4 text-muted-foreground max-w-md">
            Reach out for proposals, methodology details or rapid mobilisation across India.
          </p>
          <div className="mt-8 space-y-5">
            <a href="tel:+919928678216" className="flex items-start gap-4 group">
              <div className="w-11 h-11 rounded-xl bg-accent text-primary flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Phone</div>
                <div className="font-semibold text-brand-navy">+91 99286 78216 · +91 90792 08366</div>
              </div>
            </a>
            <a href="mailto:mr.engineer216@gmail.com" className="flex items-start gap-4 group">
              <div className="w-11 h-11 rounded-xl bg-accent text-primary flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="font-semibold text-brand-navy">mr.engineer216@gmail.com</div>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent text-primary flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Address</div>
                <div className="font-semibold text-brand-navy">
                 MR Engineering Solutions, Bhagina Rd, near Rakesh Sport's Complex, opp. Sant Nirankari Aasram, Somgiri Colony, Pilani, Rajasthan 333031
                </div>
              </div>
            </div>
          </div>
          {/* <div className="mt-8 rounded-2xl overflow-hidden border border-border shadow-card aspect-video">
            <iframe
              title="MR Engineering Solutions"
              src="https://maps.google.com/maps?q=28.3668519,75.6263994&z=17&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div> */}
       <div className="relative h-[450px]">
  <div className="absolute top-4 left-4 z-10 bg-white p-4 rounded-lg shadow-lg max-w-xs">
    <h3 className="font-bold text-lg">MR Engineering Solutions</h3>
    <p>Pilani, Rajasthan</p>
    <a
      href="https://www.google.com/maps/place/MR+Engineering+Solutions"
      target="_blank"
      rel="noreferrer"
      className="text-blue-600 font-medium"
    >
      Open in Google Maps
    </a>
  </div>

  <iframe
    title="MR Engineering Solutions"
    src="https://maps.google.com/maps?q=28.3668519,75.6263994&z=17&output=embed"
    className="w-full h-full rounded-xl"
    loading="lazy"
  />
</div>
</div>
        <form onSubmit={submit} className="reveal bg-card rounded-2xl p-8 border border-border shadow-card space-y-5 h-fit">
          <div>
            <label className="text-sm font-medium text-brand-navy">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              maxLength={100}
              className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-navy">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              maxLength={255}
              className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-navy">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={1000}
              rows={5}
              className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Tell us about your project..."
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-[1.02] transition-transform"
          >
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;