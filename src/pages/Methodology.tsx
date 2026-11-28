import React from "react";
import { useNavigate } from "react-router-dom";
import odSurvey from "@/assets/field-od-survey.jpeg"
import truckTvc from "@/assets/field-truck-tvc.jpg";
import axelload from "@/assets/field-axelload1.png";
import parking from "@/assets/field-parking.jpeg"
import tmc from "@/assets/field-tmc.jpeg"
import carSurvey from "@/assets/field-car-survey.jpg";
import airport from "@/assets/field-airport.jpg";
import fwdVehicle from "@/assets/field-fwdmachine.png";
import tvcsurvey from "@/assets/field-tvc.jpeg"
import topo from "@/assets/field-topo.png"
import fwdbbd from "@/assets/field-bbd-survey.png"
import boarding from "@/assets/field-boarding.jpeg"
import speeddelay from "@/assets/field-speedanddelay.jpeg"
import roadinv from "@/assets/field-roadin.png"
import household from "@/assets/field-household.jpg"
import trailpit from "@/assets/field-trial_pit.png"
import ppt from "@/assets/field-ppt.png"
import atcc from "@/assets/field-atcc.webp"
import nsvsurvey from "@/assets/field-nsv-survey.webp"
import passenger from "@/assets/field-Passenger.jpeg"

const Methodology = () => {
  const navigate = useNavigate();

  const surveys = [
    {
      title: "Classified Traffic Volume Count",
      location: "Mid Block / Screen line Location",
      duration: "16/24 hours",
      description: "Traffic Volume Count (TVC) is a systematic traffic survey conducted at selected mid-block and screen-line locations to determine the volume, composition, and characteristics of vehicular traffic. The survey is generally conducted for 16 or 24 hours to capture daily traffic patterns and peak-hour movements.",
      image: tvcsurvey,
      alt: "A person with a clipboard and counting device stands at the side of a multi-lane highway, logging vehicles as they pass during the daytime."
    },
    {
      title: "Classified Turning Movement Count Survey",
      location: "Junctions / roundabout",
      duration: "Continuously for 16/24 hrs",
      description: "Estimate intensity of traffic, hourly variation, composition, Turning moment and peak hour characteristics. Survey locations and formats finalized with clients.",
      image: tmc,
      alt: "An overhead view of a busy city four-way intersection with cars, trucks, and buses navigating the turns, with pedestrians on crosswalks."
    },
    {
      title: "Passenger Occupancy Survey",
      location: "Along with classified traffic volume count at mid blocks locations",
      duration: "Continuously for 16/24 hours",
      description: "Main aim of the survey is to find out the passenger volume entering and leaving in the study area.",
      image: passenger,
      alt: "Inside a public city bus, several passengers are seated, viewed from the front, as the bus travels on a road."
    },
    {
      title: "Boarding/Alighting Survey",
      location: "Counted at IPT Terminals, major railway stations, major bus terminals, proxy bus terminals and airport terminals.",
      description: "Counts passengers entering and leaving the stations/terminals.",
      image: boarding,
      alt: "A crowd of people carrying bags and luggage are boarding a passenger train from a platform at a large station."
    },
    {
      title: "Origin- Destination Survey",
      location: "Road side of outer cordon points, mid block points, Bus Stop/Bus Terminal/Auto Stop/Railway Station/Airport",
      duration: "16/24 hours",
      description: "Survey carried out at various specified locations.",
      image: odSurvey,
      alt: "A view looking down a long, winding asphalt road disappearing into distant mountains, with a directional road sign in the foreground."
    },
    {
      title: "Parking Survey",
      location: "On-street and Off-street, work centers, business centers, shopping complexes, and tourist places",
      duration: "12 hrs (registration number method)",
      description: "Collect details about parking accumulation, parking duration and parking index.",
      image: parking,
      alt: "A wide-angle, high-level view of a large multi-story parking garage full of parked cars, with cars entering and exiting."
    },
    {
      title: "Speed & Delay Surveys",
      location: "All major roads within the study area",
      description: "Determine travel time on various selected road networks. Conducted for both directions movement during peak and off peak periods on a typical fair weather day using the Test car method.",
      image: speeddelay,
      alt: "A technician sits in the passenger seat of a modern car, looking at a laptop and specialized GPS tracking equipment mounted on the dashboard while driving."
    },
    {
      title: "Road Network Inventory Surveys",
      location: "Inventory of all major roads within the study area",
      description: "Obtain existing road network characteristics, including cross-sectional details, right of way, carriageway widths, length of sections, predominant land use, type of street lighting, road signs and markings, surface conditions etc. Node and link form.",
      image: roadinv,
      alt: "A digital map interface showing a colored network of roads and streets within a city block, overlayed on a satellite view."
    },
    {
      title: "Pedestrian Counts",
      duration: "12 hrs",
      description: "Estimate the intensity of pedestrian traffic along and across the corridor.",
      image: airport,
      alt: "A ground-level view of hundreds of people walking across a wide city street at a designated crossing with white stripes, at night."
    },
    {
      title: "Household Travel Surveys",
      description: "intended to yield data on travel pattern and socio-economic characteristics influencing trip making behavior. Origin-destination of resident population, mode wise details, journey time, frequency, fare paid, vehicle ownership, and resident opinion on different modes and fare sensitivity.",
      image: household,
      alt: "A man and woman sit at a table in a home, looking at maps and travel logs while an interviewer with a clipboard asks them questions."
    },
    {
      title: "BBD SURVEY (Benkelman Beam Deflection)",
      description: "Evaluation of Structural Capacity of Existing Flexible Pavements and for Estimation and Design of Overlays. Rebound deflection determination under static load on the rear axle of the standard truck. IRC-81 is used.",
      image: fwdbbd,
      alt: "A heavy-duty three-axle dump truck stands on an asphalt pavement. Underneath, a long metal 'Benkelman Beam' device with gauges is positioned to measure pavement response."
    },
    {
      title: "FALLING WEIGHT DEFLECTION",
      description: "Test used to evaluate the physical properties of pavement. Primarily used to estimate pavement structural capacity for overlay design and determination if a pavement is being overloaded. TMA protection often used. Drops a heavy weight through a circular load plate.",
      image: fwdVehicle,
      alt: "A heavy-duty three-axle dump truck stands on an asphalt pavement. Underneath, a long metal 'Benkelman Beam' device with gauges is positioned to measure pavement response."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative">

      {/* Back Button - Mobile Only */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 z-50 md:hidden
             flex items-center gap-2
             px-4 py-2
             rounded-full
             bg-gray-500/80 backdrop-blur-md
             border border-white/40
             shadow-xl
             text-white font-medium
             hover:scale-105 hover:shadow-2xl
             transition-all duration-300"
      >
        <span className="text-lg">←</span>
        <span>Back</span>
      </button>

      <div className="container px-6 mx-auto">
        <h1 className="text-4xl font-bold text-center text-slate-900 mb-6">
          Brief Description & Methodology of Surveys
        </h1>

        <p className="text-center text-slate-700 max-w-3xl mx-auto mb-16 text-lg">
          MR Engineering Solutions employs a rigid, data-driven methodology to ensure the accuracy and reliability of every traffic and transportation survey. We combine on-field expertise with advanced data capture and analysis tools.
        </p>

        <div className="grid grid-cols-1 gap-8">
          {surveys.map((survey, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-1/3 h-64 relative overflow-hidden">
                  <img
                    src={survey.image}
                    alt={survey.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="lg:w-2/3 p-6 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {survey.title}
                  </h3>

                  {survey.location && (
                    <p className="text-slate-700 mb-2">
                      <span className="font-semibold">📍 Location:</span>{" "}
                      {survey.location}
                    </p>
                  )}

                  {survey.duration && (
                    <p className="text-slate-700 mb-3">
                      <span className="font-semibold">⏱ Duration:</span>{" "}
                      {survey.duration}
                    </p>
                  )}

                  <p className="text-slate-600 leading-relaxed">
                    {survey.description}
                  </p>

                  {survey.title === "Road Network Inventory Surveys" && (
                    <ul className="mt-4 text-slate-600 list-disc list-inside space-y-1">
                      <li>Cross-sectional details</li>
                      <li>Right of Way & Carriageway Widths</li>
                      <li>Type of Street Lighting</li>
                      <li>Signs and Markings</li>
                      <li>Surface Conditions</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;