import teamGroup from "@/assets/team-group.jpg";

const team = [
  { name: "Mahender Singh", role: "Director", years: "17+ Years" },
  { name: "Sanjay Kumar", role: "Project Coordinator", years: "12+ Years" },
  { name: "Mukesh Kumar", role: "Project Coordinator", years: "12+ Years" }, 
  { name: "Krishan Kumar", role: "Project Coordinator", years: "13+ Years" },
  { name: "Manoj Kumar", role: "Supervisor", years: "8 Years" },
  { name: "Raju", role: "Project Coordinator", years: "10+ Years" },
  { name: "Manjeet Singh", role: "Supervisor", years: "4 Years" },
  { name: "Mahesh Kumar", role: "Project Coordinator", years: "6+ Years" },
  { name: "Dinesh Kumar", role: "Office Management", years: "5 Years" },
];

const initials = (n: string) =>
  n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

const Team = () => (
  <section id="team" className="py-20 md:py-28 bg-secondary/40">
    <div className="container">
      <div className="max-w-2xl reveal">
        <span className="text-primary font-semibold uppercase tracking-wider text-sm">Team</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy">Experienced people behind the data</h2>
      </div>
      {/* <div className="reveal mt-10 rounded-2xl overflow-hidden shadow-elegant border border-border">
        <img
          src={teamGroup}
          alt="MR Engineering Solution team group photo at office"
          loading="lazy"
          className="w-full h-64 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
        />
      </div> */}
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((m, i) => (
          <div
            key={m.name}
            className="reveal bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all flex items-center gap-5"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center font-bold text-lg shrink-0">
              {initials(m.name)}
            </div>
            <div>
              <h3 className="font-bold text-brand-navy">{m.name}</h3>
              <p className="text-sm text-primary font-medium">{m.role}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.years} experience</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-muted-foreground reveal">
        And many more experienced, dynamic staff members.
      </p>
    </div>
  </section>
);

export default Team;