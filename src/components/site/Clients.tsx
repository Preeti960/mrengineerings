import React from "react";

const clients = [
  "NCRTC Delhi",
  "CRISIL Limited",
  "Knight Frank",
  "IBI Group India",
  "Nippon Koei",
  "Reliance Center",
  "Create Infra Design",
  "HCC Infrastructure",
  "Adani Group",
  "FP Project Management",
  "DIMTS Delhi",
  "RS Consultancy",
  "Private Limited (Watrak Infrastructure Sekura, EPIC Concesiones S Private Limited)",
  "MTP-Madhya Pradesh State Tourism Development Corporation Limited",
  "Habog Consultants Private Limited",
  "RSRDC Rajasthan",
  "PWD Rajasthan",
  "Red Core Project Rajasthan",
  "IndInfravit",
];

const Clients = () => {
  return (
    <section id="clients" className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="max-w-2xl text-center mx-auto">
          <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            Clients
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-slate-800">
            Trusted by Industry Leaders
          </h2>

          <p className="mt-4 text-slate-500">
            We have successfully delivered traffic and transportation projects
            for government agencies and private organizations.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {clients.map((client, index) => (
            <div
              key={index}
              className="
                min-h-[110px]
                rounded-2xl

                bg-white
                border border-slate-200

                shadow-md

                flex items-center justify-center
                text-center

                p-4

                text-slate-800
                font-semibold
                text-sm sm:text-base

                leading-snug
                break-words

                hover:bg-blue-600
                hover:text-white
                hover:shadow-xl
                hover:-translate-y-1

                transition-all duration-300
              "
              style={{
                transitionDelay: `${index * 30}ms`,
              }}
            >
              {client}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Clients;