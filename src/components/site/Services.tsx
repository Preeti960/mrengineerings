
import { useState } from "react";
import {
  Activity,
  Route,
  Video,
  Truck,
  Users,
  ParkingSquare,
  BarChart3,
  Map,
  Mountain,
} from "lucide-react";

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
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: Activity,//done
    title: "Traffic Volume Count (TVC)",
    desc: "Classified mid-block & screen-line counts for 16/24 hours.",
    details: "Traffic volume count surveys will be conducted at mid block / screen line survey locations for 16/24 hours. The data has to be analyzed to estimate intensity of traffic, hourly variation, composition, and peak hour characteristics. The survey locations and formats will be finalized with clients.",
    image: tvcsurvey,
  },
  {
    icon: Route,//done
    title: "Origin-Destination Survey",
    desc: "Outer cordon, mid-block & terminal OD studies.\n" +
      "Bus Stop/Bus Terminal/Auto Stop/Railway Station/Airport",
    details: "The Origin Destination survey will be carried out at road side of the outer cordon points and mid block points for 16/24 hours. The Origin Destination survey will be carried out at Bus Stop/ Bus Terminal/ Auto Stops/Railway Station and Airport for 16/24 hours. These studies are essential for transportation planning and traffic forecasting.",
    image: odSurvey,
  },

  {
    icon: Truck,//done
    title: "Axle Load Survey",
    desc: "Vehicle weight and axle configuration surveys for pavement design.",
    details:
      "Axle Load Surveys are conducted using weighbridges or portable weighing systems to measure vehicle weights, axle loads, axle configurations, and freight movement patterns. The collected data is used for pavement design, road maintenance planning, freight transport analysis, and evaluating the impact of heavy vehicles on road infrastructure.",
    image: axelload,
  },
  {
    icon: Users,//done
    title: "Pedestrian Survey",
    desc: "Footfall and boarding/alighting at terminals.",
    details:
      "Pedestrian count survey will be carried out at locations for a period of 12 hrs. to estimate the intensity of pedestrian traffic along and across the corridor.",
    image: airport,
  },
  {
    icon: ParkingSquare,//done
    title: "Parking Survey",
    desc: "Parking surveys for demand analysis, duration, and occupancy assessment.",
    details:
      "On-street and Off-street Parking Survey would be carried using registration number method at locations for 12 hrs including parking areas, work centers, business centers,shopping complexes and tourist places to collect the details about parking accumulation,parking duration and parking index.",
    image: parking,
  },
  {
    icon: BarChart3,//done
    title: "Turning Movement Count Survey",
    desc: "Junction and roundabout turning movement counts for traffic flow analysis.",
    details:
      "Turning movement will be conducted at Junctions / roundabout continuously for 16/24 hrs. The data has to be analysed to estimate intensity of traffic, hourly variation, composition, Turning movement and peak hour characteristics. The survey locations and formats will be finalised with clients.",
    image: tmc,
  },
  {
    icon: Map,
    title: "Topographical & DGPS Survey",
    desc: "Total station, DGPS and drone-based mapping.",
    details:
      "Topographical and DGPS Surveys provide highly accurate terrain mapping, elevation models, contour generation, and geospatial data collection using Total Station, DGPS equipment, and drone technology.",
    image: topo,
  },
  {
    icon: Mountain,//done
    title: "BBD / Roughness",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: fwdbbd,
  },
  {
    icon: Mountain,//done
    title: "Falling Weight Deflection",
    desc: "I use Falling Weight Deflector (FWD) testing to evaluate road strength for overlay design and to check for pavement overloading.",
    details:
      "Versatile Infrastructure Testing: Conducted structural capacity tests across highways, local roads, airport pavements, and railway tracks.\n" +
      "Dynamic Wheel Load Simulation: Operated mobile FWD units that drop heavy weights to accurately simulate rolling vehicle wheels.\n" +
      "Precision Specifications: Applied 50 kN loads using 300 mm road plates and 450 mm airport plates to capture accurate structural data.",
    image: fwdVehicle,
  },
  {
    icon: Mountain,
    title: "Boarding",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: boarding,
  },
  {
    icon: Mountain,
    title: "Speed & Delay",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: speeddelay,
  },
  {
    icon: Mountain,
    title: "Road Network Inventory",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: roadinv,
  },
  {
    icon: Mountain,
    title: "Household",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: household,
  },
  {
    icon: Mountain,
    title: "NSV Survey",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: nsvsurvey,
  },
  {
    icon: Mountain,
    title: "Trial Pit",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: trailpit,
  },
  {
    icon: Mountain,
    title: "ATCC",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: atcc,
  },
  {
    icon: Mountain,
    title: "Petrol Pump Data",
    desc: "Pavement deflection and condition assessment.",
    details:
      "Purpose:The Benkelman Beam Method is used to check the strength of existing flexible roads and design new asphalt layers to fix weak sections\n" +
      "Testing: It works by placing a heavy truck over a specific point and using a probe to measure how much the road deflects under the weight.\n" +
      "Results: Following IRC-81 guidelines, the measurements are adjusted for temperature and moisture to calculate the exact pavement thickness needed for repairs.",
    image: ppt,
  },
];

const Services = () => {
  const [openCard, setOpenCard] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container p-3 sm:p-3 md:p-4 lg:p-6">
        <div className="max-w-2xl reveal">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            Services
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy">
            End-to-end survey & engineering services
          </h2>

          <p className="mt-4 text-muted-foreground">
            From traffic studies to pavement evaluation — one partner across the
            project lifecycle.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(
            ({ icon: Icon, title, desc, details, image }, i) => (
              <div
                key={title}
                className="reveal group bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-300"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute  from-brand-navy/70 to-transparent" />

                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-elegant">
                    <Icon size={20} />
                  </div>
                </div>

                <div className="p-2 sm:p-3 md:p-4 lg:p-6">
                  <h3 className="text-lg font-bold text-brand-navy mb-2">
                    {title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>

                  <button
                    onClick={() => {
                      navigate("/methodology");
                      window.scrollTo(0, 0);
                    }}
                    className="mt-4 px-3 py-1.5 bg-slate-600 text-white text-sm rounded-lg hover:bg-slate-700 transition duration-300"
                  >
                    Read More
                  </button>

                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
