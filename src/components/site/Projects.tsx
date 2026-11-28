
import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";

const projectData = {
  2026: [

    //EPIC Concesiones 5 Private Limited
    {
      client: "EPIC Concesiones 5 Private Limited",//location pending
      location: "Tolling, Operation, Maintenance & Transfer of Four Lane with paved shoulder of MuzaffarpurDarbhanga - Asanpur section from Km 0+000 to Km 145+646 of NH-27 in the state of Bihar.” (TOT Bundle 20\n" + "2. Four/Six Lane with paved shoulder Asanpur-Forbesganj-Purnea section from Km 145+646 to Km 285+007 of NH-27 in the state of Bihar (TOT Bundle 21)",
      type: "TVC + OD Survey",
      date: "Feb 2026",
      briflywork: "6 Location TVC\n" +
        "4 Location TMC for 3 Days\n" +
        "6 Loaction OD for 2 Days\n" +
        "6 Location RP For 24 Hrs\n" +
        "Truck User Survey"
    },
    {
      client: "EPIC Concesiones 5 Private Limited",
      location: "Four/Six Lane with paved shoulder Asanpur-Forbesganj-Purnea section from km145+646 to km 285+007 of NH-27 in the state of Bihar.",
      type: "TVC + OD Survey",
      date: "August 2026",
      briflywork: "3 Location TVC 7*24hrs\n" +
        "1 Loaction OD for 2*24hrs"
    },
    //EPIC Concesiones 4 Private Limited
      {
      client: "EPIC Concesiones 4 Private Limited",
      location: "Traffic Survey",
      type: "TVC + OD Survey",
      date: "October 2026",
      briflywork: "4 Location TVC 3*24hrs\n" +
        "4 Loaction OD for 2*48hrs"
    },

    //GMD Consultants
    {
      client: "GMD Consultants",
      location: "Traffic Surveys TOT-20,21,22 Muzaffarpur-Darbhanga-Raniganj section of NH-27 and NH-12",
      type: "TVC + OD Survey",
      date: "September 2026",
      briflywork: "1 Location TVC 7*24hrs\n" +
        "1 Loaction OD for 1*24hrs"
    },

    //Nippon Koei India PVT,Ltd
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic Surveys Ahmedabad City in the state of Gujarat",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "5 Location TMC 24 Hrs\n" +
        "7 Location TVC 2*24 Hrs\n" +
        "5 Location Parking Volume and Duration Survey 24 Hrs\n" +
        "2 Location Curb Side dwelling time survey for vehicles and flight 24 Hrs"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic Survey Mumbai Airport in the state of maharashtra.",
      type: "OD +TVC+TMC+ OD at PT+Boarding+Parking +Airport OD + Passenger Count+Curb",
      date: "Mar 2026",
      briflywork: "5 Location TVC By Videography method  24 Hrs\n" +
        "11 Location TMC Survey By Videography Method\n" +
        "2 Location OD Survey\n" +
        "4 Location OD Survey at Public Transport\n" +
        "3 Location Boarding Alighting at Metro Stations\n" +
        "4 Location OD Survey at Intermediate Public Transport\n" +
        "4 Location on Street Parking Survey\n" +
        "4 Location Airport Passenger OD Survey\n" +
        "4 Location Curb Side dwelling time survey for vehicles and flight time"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Work carrying out Traffic and Transportation Survey at Mangalore International Airport City in the State of Kerala.",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "5 Location TMC 24 Hrs\n" +
        "2 Location TVC 24 Hrs\n" +
        "3 Location OD for 16 Hrs\n" +
        "2 Location Passenger OD for 16 Hrs\n" +
        "2 Location Airport Passenger Arrival Departure Count for 16 Hrs\n" +
        "2 Location Curb Side dwelling time survey for 16 Hrs\n" +
        "1 Location Parking Survey Lot for 16 Hrs"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic Survey at Jaipur Airport City in the State of Rajasthan.",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "10 Location TMC 24 Hrs\n" +
        "1 Location TVC 24 Hrs\n" +
        "2 Location Curb Side dwelling time survey\n" +
        "4 Location Passenger OD Survey\n" +
        "4 Location Passenger count at Entry/Exit Gates videography\n" +
        "4 Location Parking Volume and Duration Survey\n" +
        "1 Location Freight Count\n" +
        "2 Location Vehicle Entry/Exit Count By Videography"
    },

    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic Survey at Trivandrum Airport in the State of Kerala.",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "2 Location TVC 24 Hrs\n" +
        "8 Location TMC 24 Hrs\n" +
        "4 Location Airport Passenger OD Survey\n" +
        "4 Location Passenger count at Entry/Exit Gates\n" +
        "4 Location Curb Side dwelling time survey for vehicles and flight time"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic and Transport Survey at Thiruvananthapuram International Airport in the State of Kerala.",
      type: "TVC +TMC +OD+ Count +Parking Survey+ Curbside Dwell Time Survey",
      date: "May 2026",
      briflywork: "2 Location TVC by Videography method 24 Hrs\n" +
        "8 Location TMC by Videography method 24 Hrs\n" +
        "4 Location Airport Passenger OD Survey\n" +
        "4 Location Passenger count at Entry/Exit Gates\n" +
        "6 Location Parking Survey\n" +
        "4 Location Curb Side dwelling time survey for vehicles and flight time"
    },

    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic and Transport Survey at Mangalore International Airport in the State of Karnataka.",
      type: "TVC +TMC +OD+ Count +Parking Survey+ Curbside Dwell Time Survey",
      date: "June 2026",
      briflywork: "2 Location TVC by Videography method 24 Hrs\n" +
        "5 Location TMC by Videography method 24 Hrs\n" +
        "3 Location Vehicle OD Survey\n" +
        "2 Location Airport Passenger OD Survey\n" +
        "2 Location Passenger count at Entry/Exit Gates\n" +
        "4 Location Parking Survey\n" +
        "2 Location Curb Side dwelling time survey for vehicles and flight time"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic Survey at Bandnawar-Petlawad-Thandla-Timarwani Section of NH-752D in the State of Madhya Pradesh.",
      type: "TVC + Axle load+OD",
      date: "June 2026",
      briflywork: "2 Location TVC 7*24Hrs\n" +
        "1 Location OD Survey 24hrs\n" +
        "1 Location Axle load Survey 24hrs\n"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//done
      location: "Traffic and Transportaion Survey at Lucnknow city.",
      type: "TVC + Axle load+OD",
      date: "November 2026",
      briflywork: "2 Location TVC 1*24Hrs\n" +
        "2 Location TMC 1*24Hrs\n" +
        "4 Location OD Survey 16hrs\n" +
        "4 Location Parking Survey off street Parking 24hrs\n"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Various Road for Vadodra District In the State of Gujarat",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "17 Location TVC\n" +
        "2 Location TMC Survey"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "TMC Survey for Gandhinagar Sargasan X Road in the state of Gujarat.",
      type: "TMC",
      date: "April 2026",
      briflywork: "1 Location TMC Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "CVC Survey of Morbi District in the state of Gujarat.",
      type: "CVC",
      date: "April 2026",
      briflywork: "1 Location Classified Volume Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "CVC Survey of various Road for Vadodara District in the state of Gujarat.",
      type: "CVC",
      date: "April 2026",
      briflywork: "17 Location Classified Volume Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "TMC Survey for Karjan T junction in the state of Gujarat.",
      type: "TMC",
      date: "June 2026",
      briflywork: "1 Location TMC Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Traffic Survey for Bhavanagar DPR Project in the state of Gujarat.",
      type: "CVC+Axle Load",
      date: "July 2026",
      briflywork: "1 Location Classified Volume Survey 3*24hrs\n" +
        "1 Location Axle Load Survey 24hrs"
    },

    {
      client: "Create Infra Disegan ",//done
      location: "Traffic Survey for Bhavanagar DPR Project in the state of Gujarat.",
      type: "Axle Load",
      date: "July 2026",
      briflywork: "1 Location Axle Load Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Traffic Survey for Amreli to Savarkundla Road in the state of Gujarat.",
      type: "Axle Load+ CVC",
      date: "August 2026",
      briflywork: "1 Location Classified Volume Count Survey 7*24hrs\n" +
        "1 Location Axle Load Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Traffic Survey for NH-53 Abhava-Kjajod Section-Hazira Location in the state of Gujarat.",
      type: "Axle Load+ CVC",
      date: "August 2026",
      briflywork: "1 Location Classified Volume Count Survey 7*24hrs\n" +
        "1 Location Axle Load Survey 24hrs"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Falling Weight Deflectometer Survey for Tuva Vejalpur Road in the state of Gujarat.",
      type: "FWD",
      date: "October 2026",
      briflywork: "Falling Weight Deflectometer Survey at Tuva Vejalpur Road."
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Traffic Survey for Vadiya Bagasara Road in the state of Gujarat.",
      type: "FWD",
      date: "October 2026",
      briflywork: "2 Location Classified Volume Count Survey 3*24hrs\n"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Falling Weight Deflectometer Survey for Danta Palanpur Road in the state of Gujarat.",
      type: "FWD",
      date: "October 2026",
      briflywork: "Falling Weight Deflectometer Survey at Danta Palanpur Road."
    },



    //FP Project Management Traffic
    {
      client: "FP Project Management Traffic ",//done
      location: "NH-85 Meerut - Muzaffarnagar Section of NH-58 ( New- 344) in the State of Uttar Pradesh",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "2 Location TVC Survey for 3 Days\n" +
        "2 Location OD Survey for 24 Hrs"
    },
    {
      client: "FP Project Management Traffic ",//done
      location: "NH-85 Meerut - Muzaffarnagar Section of NH-58 ( New- 344) in the State of Uttar Pradesh",
      type: "Traffic Survey",
      date: "May 2026",
      briflywork: "2 Location TVC Survey for 3 Days\n" +
        "2 Location OD Survey for 24 Hrs"
    },
    {
      client: "FP Project Management Traffic ",//done
      location: "Traffic Survey for Meerut Inner Ring Road in the State of Uttar Pradesh",
      type: "TVC+ TMC +Mid Block+ OD+ Axle Load",
      date: "June 2026",
      briflywork: "1 Location TVC Survey for 7*24hrs\n" +
        "2 Location TVC Survey for 3*24hrs\n" +
        "1 Location TMC Survey for 1*24hrs\n" +
        "1 Location Mid Block Survey for 24 Hrs\n" +
        "3 Location OD Survey for 24 Hrs\n" +
        "1 Location Axle Load Survey for 24 Hrs"
    },
    {
      client: "FP Project Management Traffic ",//done
      location: "Traffic Survey on Deoli to Kota (NH-52) and Kota to Baran in the State of Rajasthan.",
      type: "TVC+ OD+ Axle Load",
      date: "July 2026",
      briflywork: "3 Location TVC Survey for 7*24hrs\n" +
        "3 Location OD Survey for 3*24Hrs\n" +
        "3 Location Axle Load Survey for 24 Hrs" +
        "3 Location Local District Registration Plate Count for 1*24hrs\n"
    },
    {
      client: "FP Project Management Traffic ",//done
      location: "Traffic Survey on Ranchi to Rargaon (NH-43) and Ranchi to Mahulia in the State of Jharkhand.",
      type: "TVC +OD +Axle",
      date: "July 2026",
      briflywork: "3 Location TVC Survey for 7*24hrs\n" +
        "3 Location OD Survey for 3*24Hrs\n" +
        "3 Location Axle Load Survey for 3*24 Hrs" +
        "3 Location Local District Registration Plate Count for 1*24hrs\n"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for- Ridership assessment for metro line 14 in Mumbai in the state of maharashtra",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "21 Location TVC weekday & weekend By Videography Method 2x24\n" +
        "10 Location TMC weekday & weekend By Videography Method 2x24\n" +
        "10 Location OD Surveys 1x24\n" +
        "14 Location Road Stated preference Survey\n" +
        "20 Location Train Station,Bus Depots,Occupancy"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for- Tharad to Ahmedabad road section in the state of Gujarat",
      type: "Traffic Survey",
      date: "Mar 2026",
      briflywork: "5 Location TVC 7 Days\n" +
        "5 Location TVC 3 Days\n" +
        "10 Location OD Surveys\n" +
        "1 Location Axle Load Survey"
    },
    {
      client: "CRISIL Limited ",//done
      location: "OD Survey at SVBTL in the state of West Bengal.",
      type: "OD",
      date: "June 2026",
      briflywork: "1 Location OD Surveys 24hrs\n"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for NH-30 and NH-135 Rewa-Hanuman in the state of Madhya Pradesh.",
      type: "OD",
      date: "June 2026",
      briflywork: "2 Location OD Surveys 24hrs\n"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for-Tharad to Ahmedabad Greenfild Expressway road section in the state of Gujarat.",
      type: "TVC+ OD+ LDC+ Axle Load",
      date: "July 2026",
      briflywork: "6 Location TVC Survey By Videography Method 3*24hrs\n" +
        "4 Location TVC Survey By Videography Method 7*24hrs\n" +
        "6 Location OD Surveys 1*24hrs\n" +
        "4 Location OD Surveys 2*24hrs\n" +
        "2 Location LDC Survey 1*24hrs\n" +
        "1 Location Axle Load Survey"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Recount TVC Survey in the state of Maharashtra.",
      type: "Traffic Survey",
      date: "Sepetmber 2026",
      briflywork: "4 Location Recount TVC Survey 3*24hrs\n"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for-Tharad to Ahmedabad Greenfild Expressway road section in the state of Gujarat.",
      type: "TVC+TMC+ OD+ Road Stated preference+ Bus Depots+Occupancy",
      date: "Sepetmber 2026",
      briflywork: "21 Location TVC Survey By Videography Method 2*24hrs\n" +
        "9 Location TMC Survey By Videography Method 2*24hrs\n" +
        "10 Location OD Surveys 1*24hrs\n" +
        "13 Location at Road Stated preference Survey\n" +
        "12 Location at Train Station\n" +
        "5 Location at Bus Depots\n" +
        "4 Location at Occupancy"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey for-Pakur to Godda in the state of Jharkhand.",
      type: "TVC+ OD+TMC+ Axle Load",
      date: "October 2026",
      briflywork: "1 Location TVC Survey By Videography Method 3*24hrs\n" +
        "1 Location TVC Survey By Videography Method 1*24hrs\n" +
        "2 Location OD Surveys 1*24hrs\n" +
        "1 Location Axle Load Survey 1*24hrs\n" +
        "1 Location TMC Survey"
    },

    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Traffic Survey on highway sections of Barwa Adda Expressway and Moradabad Bareilly Expressway sections in state of West Bengal and Uttar Pradesh.",
      type: "OD + Video Count + LDC +TMC +RP +Truck User",
      date: "Mar 2026",
      briflywork: "4 Location Video Count at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 7 Day\n" +
        "4 Location OD Survey at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 48 Hrs\n" +
        "4 Location LDC Survey at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 24 Hrs\n" +
        "2 Location TMC Survey\n" +
        "1 Location RP Survey 24 Hrs\n" +
        "200 Truck User Survey on MBEL Asset"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Traffic Survey on highway sections of Barwa Adda Expressway and Moradabad Bareilly Expressway sections in state of West Bengal and Uttar Pradesh.",
      type: "OD + Video Count + LDC +TMC +RP +Truck User",
      date: "May 2026",
      briflywork: "4 Location Video Count at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 7 Day\n" +
        "4 Location OD Survey at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 48 Hrs\n" +
        "4 Location LDC Survey at Beliyad TP,Banskopa TP,Theriyakhetal TP and Niyamatpur 24 Hrs\n" +
        "2 Location TMC Survey\n" +
        "1 Location RP Survey 24 Hrs\n" +
        "200 Truck User Survey on MBEL Asset"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Traffic Survey on highway sections of Kanpur Kabrai section (NH-34) in state of Uttar Pradesh.",
      type: "OD + Video Count + LDC +TMC +RP +Truck User",
      date: "July 2026",
      briflywork: "2 Location Video Count 7*24hrs\n"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Traffic Survey on highway sections of Kanpur Kabrai section (NH-34) in state of Uttar Pradesh.",
      type: "OD + Video Count + LDC +TMC +RP +Truck User",
      date: "September 2026",
      briflywork: "3 Location Video Count 3*24hrs\n" +
        "3 Location TVC 24hrs\n" +
        "3 Location Registration plate survey 24hrs"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Traffic Survey on highway sections of Bhaihata Chariali to Tezpur and Guwahati to Tezpur in state of Assam.",
      type: "OD + LDC +TVC +Fuel Sales Data ",
      date: "Sepetmber 2026",
      briflywork: "At Mid-Block\n" +
        "2 Location TVC 7*24hrs\n" +
        "2 Location OD Survey 48 Hrs\n" +
        "2 Location LDC Survey 24 Hrs\n" +
        "1 Location Axle laod\n" +
        "\n" +
        "At Toll Plaza\n" +
        "2 Location TVC 3*24hrs\n" +
        "2 Location TVC 1*24hrs\n" +
        "2 Location OD Survey 24 Hrs\n" +
        "1 Location LDC Survey 24 Hrs\n" +
        "1 Location Fuel Sales Data Collection\n"
    },

    //SECKURA
    {
      client: "Seckura",
      location: "Trolling,Operation,Maintenance $ Transfer of Four lane with paved shoulder of Muzaffarpur-Darbhanga-Asanpur section from km 0+000 to km 145+646 of NH-27 in the state of Bihar.",
      type: "TVC + TMC",
      date: "April 2026",
      briflywork: "4 Location TVC Survey by Videography method 14*24hrs \n" +
        "2 Location TMC Survey 3 Day"
    },
    {
      client: "Seckura",
      location: "Four/Six lane with paved shoulder of Asanpur-Forbesganj-Purnea section from km 145+646 to km 285+007 of NH-27 in the state of Bihar.",
      type: "TVC + TMC",
      date: "April 2026",
      briflywork: "4 Location TVC Survey by Videography method 14*24hrs \n" +
        "2 Location TMC Survey 3*24hrs"
    },



    //Translink Infrastructure Consultants Pvt Ltd
    {
      client: "Translink Infrastructure Consultants Pvt Ltd",
      location: "Traffic Volume Count of Survey at variuous locations in the in the state of Bihar and West Bengal.",
      type: "TVC",
      date: "July 2026",
      briflywork: "2 Location TVC Survey 7*24hrs"

    },

    //Gujarat State Road Development Corporation Limited
    {
      client: "Gujarat State Road Development Corporation Limited",
      location: "Traffic Survey on SH-42 Bhuj-Bhachau Road and Bhuj-Nakhatrana Road in the state of Bihar and West Bengal.",
      type: "Axle Load+ TVC",
      date: "July 2026",
      briflywork: "2 Location TVC Survey using Videography 3*24hrs\n" +
        "2 Location Axle Load 1*24hrs"
    },
    {
      client: "Gujarat State Road Development Corporation Limited",
      location: "Turning Movement Count Survey on Bhuj-Nakhatrana Road in the state of Gujarat.",
      type: "TMC",
      date: "August 2026",
      briflywork: "1 Location TMC Survey"
    },
    {
      client: "Gujarat State Road Development Corporation Limited",
      location: "Traffic and Axle Load Survey for Verification of Design Traffic Loading.",
      type: "Axle Load+Traffic Survey",
      date: "November 2026",
      briflywork: "Traffic and Axle Load Survey"
    },

    //NCRTC
    {
      client: "NCRTC",
      location: "Traffic Survey for extensionof Delhi-Meerut RRTS Corridor from Modipuram in Meerut to Laxman Jhula in Rishikesh.",
      type: "Axle Load+ TVC",
      date: "August 2026",
      briflywork: "56 Location OD Survey 24hrs\n" +
        "16 Location TVC Survey 24hrs\n" +
        "9 Location TVC Survey 3*24hrs\n" +
        "4 Location TVC Survey 7*24hrs\n" +
        "4 Location Boarding/Alighting volume count Survey IPT 24hrs\n" +
        "9 Location Boarding/Alighting volume count Survey at Railway Stations 3*24hrs\n" +
        "12 Location Boarding/Alighting volume count Survey at Bus Stops 3*24hrs\n" +
        "2 Location Boarding/Alighting volume count Survey at Metro Stations 3*24hrs\n"
    },
  ],

  2025: [
    {
      client: "FP Project Management ",//done
      location: "Traffic surveys on Paswan Chowk to Mushrigharari section of NH-322, Bihar.",
      type: "OD + TVC + Axle Load + Pedestrian Survey",
      date: "Jan 2025",
      briflywork: "7 days (24 hours) Classified Traffic Volume Count using videography\n" +
        "3 days (24 hours) Classified Traffic Volume Count using videography\n" +
        "1 day (24 hours) O-D survey\n" +
        "1 day (24 hours) Turning Volume Count\n" +
        "1 day (24 hours) Axle Load Survey\n" +
        "6 Pedestrian Count",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Barteilly- Sitapur Section ( Faridpur Toll Plaza) in the state of Uttar Pradesh",
      type: "7-Day Video TVC + OD",
      date: "Jan 2025",
      briflywork: "7 days (24 hours) Classified Traffic Volume Count using videography\n" +
        "1 day (24 hours) O-D survey"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "NH-27 Patgaon Toll Plaza ,Dahalapara Toll Plaza, Galiya Toll Paza in the state of Assam",
      type: "OD + TVC ",
      date: "Jan 2025",
      briflywork: "3 Location 3 days (24 hours) Classified Traffic Volume Count using videography\n" +
        "3 Location 1 day (24 hours) O-D survey",
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-49 Kharagpur – Chichra Section in the state of West Bengal",
      type: "OD + TVC + TMC",
      date: "Jan 2025",
      briflywork: "1 - Location 7 Day Video Count TVC 24x7 Day\n" +
        "1 - Location OD Survey 48 hrs\n" +
        "2 - Location TMC Survey 24hrs",
    },
    {
      client: "CRISIL Limited",
      location: "NH-49 Kharagpur – Chichra Section in the state of West Bengal",
      type: "OD + TVC + TMC + RP",
      date: "Jan 2025",
    },
    {
      client: "FP Project Management ",//done
      location: "NH-48 Pune- Satara Section in the state of Maharashtra",
      type: "OD + TVC",
      date: "Jan 2025",
      briflywork: "2 - Location 7 Day Video Count TVC 24x7 Day\n" +
        "2 - Location OD Survey 24 hrs",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "NH-16 SJEPL Section in the state of Odisha",
      type: "OD + TVC ",
      date: "Jan 2025",
      briflywork: "1- Location 7 Day Video Count TVC 24x7 Day\n" +
        "1 - Location OD Survey 24 hrs",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Nh-27 Kochugaon – patacharkuchi Section in the state of Assam",
      type: "OD + TVC ",
      date: "Jan 2025",
      briflywork: "3- Location 7 Day Video Count TVC 24x7 Day\n" +
        "3 -Location OD Survey 24 hrs",
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-44 Lakhnadone – Khawasa Setion in the state of Madhya Pradesh",
      type: "OD + TVC",
      date: "Jan 2025",
      briflywork: "2- Location 7 Day Video Count TVC 24x7 Day\n" +
        "2 -Location OD Survey 48 hrs"

    },
    {
      client: "CRISIL Limited",//done
      location: "NH-30 Rewa- katani- Jabalpur- Lakhnadone Section in the state of Madhya Pradesh",
      type: "OD + TVC",
      date: "Jan 2025",
      briflywork: "4- Location 7 Day Video Count TVC 24x7 Day\n" +
        "4 -Location OD Survey 48 hrs"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-49 Kharagpur – Chichra Section",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "1 - Location 7 Day Video Count TVC 24x7 Day\n" +
        "1 - Location OD Survey 48 hrs\n" +
        "2 - Location TMC Survey 24hrs"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-27 Shivpuri – Jhanshi Section",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "1 - Location 7 Day Video Count TVC 24x7 Day\n" +
        "1 - Location OD Survey 24 hrs "
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-65 Solapur-Hyd Section in the state of Maharashtra",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "4- Location 7 Day Video Count TVC 24x7 Day\n" +
        "4-Location OD Survey 48 hrs\n" +
        "4- Location Rp Survey 24 hrs"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-544 Thrissur Expressway",
      type: "OD + TVC + LDC + TMC",
      date: "Jan 2025",
      briflywork: "1- Location 7 Day Video Count TVC 24x7 Day\n" +
        "1-Location OD Survey 48 hrs\n" +
        "1- Location RP Survey 24 hrs"
    },
    {
      client: "RELIANCE CENTERELECTRICITY LIMITED",//done
      location: "NH-44 DS TOLL ROAD LTD Section in the state of Madhya Pradesh",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "1- Location 7 Day Video Count TVC 24x7 Day\n" +
        "1-Location OD Survey 48 hrs\n" +
        " 1- Location Rp Survey 24 hrs"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-48 Nice Road Bengaluru- Mysore Section in the state of Karnataka",
      type: "OD + TVC + LDC + TMC",
      date: "Jan 2025",
      briflywork: " 4 Loc.TVC 7Day Video Count 24x7Hrs\n" +
        "4-Location OD 2Day Survey 48 hrs\n" +
        "4 Location TVC 3Day Video Count 24x3Hrs\n" +
        "4-Location LDC Survey 24 hrs\n" +
        "2-Location 3Days TMC Survey 24 hrs"
    },
    {
      client: "CRISIL Limited",//done
      location: "SH-25 Rajkot- Jamnagar- Vaidner Section",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: " 3 Location TVC 7Day Video Count 24x7Hrs\n" +
        "3-Location OD 2Day Survey 48 hrs\n" +
        "3- Location LDC Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "Sh-07 Ahamdabad – Maliya Section",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "4 Location TVC 7Day Video Count 24x7Hrs\n" +
        "4-Location OD 2Day Survey 48 hrs\n" +
        "4- Location LDC Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-41 Samakhiali- Gandhidham Section",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: " 1 Location TVC 7Day Video Count 24x7Hrs\n" +
        "1-Location OD 2Day Survey 48 hrs\n" +
        "1- Location LDC Survey"
    },
    {
      client: "Nippon koei India Pvt.LTD",//done
      location: "Traffic Surveys for conduct transport surveys at Mira Bhayandar and Thane area In the Mumbai",
      type: "TVC + Entry Exit Survey + Passenger Opinion Survey",
      date: "Jan 2025",
      briflywork: "3 location Passenger Opinion Survey\n" +
        "3 location Entry and Exit Survey\n" +
        "13 location Boarding & Alightning Survey and TVC Count of Bus& Auto"
    },
    {
      client: "Nippon koei India Pvt.LTD",//done
      location: "Traffic Surveys ;-Lucknow City in the state of utter Pradesh",
      type: "TVC + Entry Exit Survey + Passenger Opinion Survey",
      date: "Jan 2025",
      briflywork: "6 Location 3 Days TVC By Videography method 3x24\n" +
        "5 Location 1 Days TMC By Videography method 1x24\n" +
        "4 Location 1 Days OD Survey 1x24\n" +
        "5 Location Pedestrian Survey\n" +
        "4 Location Parking Survey off street Parking"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-67 NELLORE – Badvel Section in the state of Tamil nadu",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "2 location 21Days Traffic Volume Count By Videography Method-21X24Hrs\n" +
        "2 location 3Days Traffic Volume Count By Videography Method-3x24Hrs\n" +
        "3 location OD Survey-2 Day 48Hrs.\n" +
        "2 Location LDC Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-16 Puintola -Sunakhala, Sunakhala–Bhubaneswar and Bhadrak – Balasore in state of Odisha",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "3 location 7Days Traffic Volume Count By Videography Method-7x24Hrs\n" +
        "3 location OD Survey-2 Day 48Hrs\n" +
        "3 Location LDC/RP Survey."
    },
    {
      client: "CRISIL Limited",//done
      location: "Baharampore-Farakka (NH-12), Lebad-Jaora (SH 31)Section in the state of west bangal,karanataka Madhya Pardesh",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "4 Location 1Days OD Survey\n" +
        "4 Location 1Days RP Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "TVC/OD Survey for Kotputli-Chittorgarh-Udaipur, Sirohi-Udaipur-Chittorgarh-Kota, Udaipur- Pali/AjmerNagaur, Jhunjhunu/Sikar Jaipur-Jhalawar, Sirohi-Jodhpur-Nagaur, Banswara-Chittorgarh, Ajmer/Beawar-PaliJodhpur, Alwar-Kota in Rajasthan.",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },
    {
      client: "NCRTC Delhi",//done
      location: "Noida – Faridhabad –Gurugram Nemo Bharat Corrider",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "12 loc. TVC 1Days\n" +
        "3 LocationTvc 7Days\n" +
        "15 Location OD Survey 24Hrs\n" +
        "20 Locaction Boarding / Alighting Survey and PT/IPT stand /Bus terminls/E- Rickshaw stand/each\n" +
        "20 Loc OD Survey 24Hrs PT/IPT Stand",
    },
    {
      client: "CREATE INFRA DESIGN",//done
      location: "Falling weight Deflectometer Survey of various roads (Near Visakhapatnam) in the state of Odisha",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "Development of six lane kaliagura – Baunsagara Section NH -130-CD ROAD FROM KM 249+000 TO KM 293+000 UNDER Raipur-Visakhapatnam OD-5. 2. Development of six lane Baunsagara - Baraja Section NH -130-CD ROAD FROM KM 293+000 TO KM 338+500 UNDER Raipur-Visakhapatnam OD-6 Raipur-Visakhapatnam OD-6.",
    },
    {
      client: "CREATE INFRA DESIGN",//done
      location: "  Falling weight Deflectometer Survey of various roads (Near Halol City) in the state of Gujarat.",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "Road Name List:-\n" +
        "1. BODELI TO HALOL ROAD.\n" +
        "2. PAVAGADH HILL ROAD.\n" +
        "3. KALOL TO PANDU THASARA ROAD",
    },
    {
      client: "CREATE INFRA DESIGN",//done
      location: "  Sh-07 Ahamdabad – Maliya Section",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork:
        " 4 Location TVC 7Day Video Count 24x7Hrs \n" +
        "4-Location OD 2Day Survey 24 hrs."
    },
    {
      client: "CREATE INFRA DESIGN",//done
      location: "(Sekura) Watrak Infrastructure Private Limited;-",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "Conducting Registration number plate survey at 5 projects mentioned\n" +
        " 1.SGTL \n" +
        "2.AMTL\n" +
        "3.DTL\n" +
        "4.RVTL\n" +
        "5.SRTL"
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic survey for- NH-09 Hisar- Salasar churu and kasipur -sitargang Section in the state of rajasthan ans Uttarakhand ",
      type: "OD + TVC",
      date: "Jan 2025",
      briflywork: "4 Location TVC Survey for 7 Days\n" +
        "4 Location OD Survey for 48 Hrs"
    },
    {
      client: "CRISIL Limited",//Location Pending
      location: "NH-16 Puintola-Sunakhala, Sunakhala- Bhubaneswar and bhadrak , Balasore Section in the state of odisha",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },
    {
      client: "CRISIL Limited",//Location Pending
      location: "Traffic Survey for- Baharampore - Farakka (NH-12), Lebad -Jaora (SH- 31) Section in the state of West Bangal, Madhya Pardesh.",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },
    {
      client: "CRISIL Limited",//Location Pending
      location: "NH- 16 TOT-18 Bhadrak-panikhili Section in the state of odisha",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },
    {
      client: "CRISIL Limited",//Location Pending
      location: "Pedestrian Survey at multi modal interchange hub at ananad vihar metrio station",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },

    {
      client: "CREATE INFRA DESIGN",
      location: "Jetpur ,Ahemdabad in the state of Gujrat",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "TMC & OD Survey for jetpur city in the state of Gujrat.\n" +
        " FWD and tvc and Axle Load Survey in the state of Gujrat. \n" +
        "TVC & Road Side Interview Survay For In the Ahemdabad City \n" +
        "TVC and Axle Load Survey in the state of Gujrat\n" +
        "FWD Sanand & Karjan District in Gujrat"
    },
    {
      client: "CRISIL Limited",//Location Pending
      location: "NH-27 TOT-20.21.22 Muzffarpur- Ariaria, Basoni- Dhalkhola ",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "15 Location TVC Survey\n" +
        "15 Location OD Survey"
    },
    {
      client: "NCRTC Delhi",//Loaction Pending
      location: "Survey For Collection of passenger/ Commuter data for Delhi-Meerut -Nemo Bhart Corridor",
      type: "OD + TVC + LDC",
      date: "Jan 2025",
      briflywork: "12 loc. TVC 1Days\n" +
        "3 LocationTvc 7Days\n" +
        "15 Location OD Survey 24Hrs\n" +
        "20 Locaction Boarding / Alighting Survey and PT/IPT stand /Bus terminls/E- Rickshaw stand/each\n" +
        "20 Loc OD Survey 24Hrs PT/IPT Stand",
    },
    {
      client: "FP Project Management ",//done
      location: "NH-31 Khagaria – Purrnia Section in the state of Bihar",
      type: "OD + TVC + Axle Load + RP",
      date: "Jan 2025",
      briflywork: "2 Location TVC \n" +
        "2 Location OD Survey\n" +
        "2 Location RP Survey\n" +
        " 2 Location Axle Load Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-52 Biaora- Dewash , Indore – Khalghat Section in the state of Madhya Pradesh",
      type: "OD + TVC ",
      date: "Jan 2025",
      briflywork: "4 Location TVC Survey\n" +
        "4 Location OD Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-44 Nagpur bypass in the state of maharastra ",
      type: "OD + TVC",
      date: "Jan 2025",
      briflywork: "4 Location TVC Survey\n" +
        "4 Location OD Survey"
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "NH-34 Kanpur – Khabari Saction In the state of Utter Pradesh",
      type: "OD + TVC+RP+ Axle Load ",
      date: "Jan 2025",
      briflywork: "3 Location TVC\n" +
        "3 Location OD Survey\n" +
        "3 Location RP Survey\n" +
        "1 Location Axle Load Survey"
    },
    {
      client: "FP Project Management Traffic",//done
      location: "NH-27 Chittorgarh – Kota Section In the State of Rajasthan",
      type: "OD + TVC+RP ",
      date: "Jan 2025",
      briflywork: "3 Location TVC\n" +
        "3 Location OD Survey\n" +
        "3 Location RP Survey"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-27 Purnia- Dalkhola Kiahanganj Section TOT-22 in the state of Bihar ",
      type: "OD + TVC +RP",
      date: "Jan 2025",
      briflywork: "2 Location TVC Survey\n" +
        "2 Location OD Survey\n" +
        "2 Location RP Survey"
    },
    {
      client: "CRISIL Limited",//location pending
      location: "Ropeway Survey -Patnitop Aera in the state jammu and Kashmir ",
      type: "OD + TVC+TMC + Parking + HES + SPS",
      date: "Jan 2025",
      briflywork: "TVC ,TMC, PARKING, Hotel Establishment Survey,Stated Preference Survey"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//location pending
      location: "RDER FOR CARRYING OUT TRAFFIC AND TRANSPORTATION SURVEY AT AHMEDABAD Airport CITY IN THE STATE OF GUJARAT.",
      type: "OD + TVC+TMC + Parking + HES + SPS",
      date: "Jan 2025",
      briflywork: "TVC ,TMC, PARKING, Hotel Establishment Survey,Stated Preference Survey"
    },
    {
      client: "Create Infra Disegan ",//done
      location: "Road Site Interview Survey for various Location in the Ahmedabad City",
      type: "OD + TVC+TMC + Parking + HES + SPS",
      date: "Jan 2025",
      briflywork: "11 Location TVC\n" +
        "11 Location RSI"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//Location Pending
      location: "Work Order for Carrying out traffic and transportation survey at Mumbai International Airport city in the state of Maharastra",
      type: "OD + TVC+TMC + Parking + HES + SPS",
      date: "Jan 2025",
      briflywork: "11 Location TVC\n" +
        "11 Location RSI"
    },
    {
      client: "Nippon Koei India PVT,Ltd",//Location Pending
      location: "Work Order for Carrying out traffic and transportation survey at Jaipur International Airport city in the state of Rajasthan",
      type: "OD + TVC+TMC + Parking + HES + SPS",
      date: "Jan 2025",
      briflywork: "11 Location TVC\n" +
        "11 Location RSI"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-27 TOT-01 Samakhali – Bamanbore Section In the state of Gujarat",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "2 Location TVC Survey\n" +
        "2 Location OD Survey\n" +
        "2 Location RP Survey"
    },
    {
      client: "Arcadis IBI GROUP ( NHIT Project)",//done
      location: "Chirchira – Kharagpur and Kochugaon-patacharkuchi Section in the state of west bengal and Assam",
      type: "OD + TVC + RP",
      date: "Jan 2025",
      briflywork: "4 Location TVC Survey\n" +
        "4 Location OD Survey\n" +
        "4 Location RP Survey"
    },

  ],

  2024: [
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "traffic surveys on Jodhpur – Pali highway in the state of Rajasthan",
      type: "TVC + OD",
      date: "Jan 2024",
      briflywork: "4-Location 1 Day TVC Survey on alternate roads\n" +
        "4-Location 1 Day OD Survey on alternate roads\n" +
        "2-Location 1 Day TVC Survey on Project road\n",
    },
    {
      client: "CRISIL Limited ",//done
      location: "TOT Lalitpur-Lakhnadone section of NH-30 in Madhya Pradesh",
      type: "OD + LDC+TVC",
      date: "Jan 2024",
      briflywork: "4– Location 7 Day Video Count TVC 24x7\n" +
        "4– Location 1 Day OD Survey 24 Hrs\n" +
        "2– Location LDC Survey 24 Hrs\n",
    },
    {
      client: "CRISIL Limited",//done
      location: "TOT Traffic Surveys for KOTA bypass & Gawalior section of NH-44 in state of Rajasthan & Madhya Pradesh",
      type: "OD + TVC",
      date: "Jan 2024",
      briflywork: "2-Location 7 Day TVC Survey for 24X7\n" +
        "2-Location 1 day OD Survey,24 hours",
    },
    {
      client: "CRISIL Limited",//done
      location: "Virar Alibaug multi modal corridor, Maharashtra",
      type: "OD + TVC",
      date: "Jan 2024",
      briflywork: "6-Location 3 Day TVC Survey for 24X3 Days\n" +
        "6-Location 1 Day OD Survey for 24 Hrs and Fuel Data Collection"
    },
    {
      client: "CRISIL Limited ",//done
      location: "Traffic Survey the NH-44 Agra-Gwalior section in state of UP/MP",
      type: "TVC + OD +LDC",
      date: "Feb 2024",
      breiflywork: "2-Location 7 Day TVC Survey for 24X7\n" +
        "2-Location 2 day OD Survey,48 hours\n" +
        "2-Location LDC Survey for 24 Hrs\n" +
        "2-Location 1 day TVC Survey,24 hours"
    },
    {
      client: " CRISIL Limited",//done
      location: "Traffic Survey the NH-27 Shivpuri-Jhansi section in state of MP",
      type: "OD+TVC",
      date: "Feb 2024",
      breiflywork: "1-Location 7 Day TVC Survey for 24X7\n" +
        "1-Location 2 day OD Survey,48 hours\n",
    },
    {
      client: "Knight Frank",//done
      location: "Traffic Survey the NH-60 Baleshwar- kharagpur section in state of the odisha / west Bengal",
      type: "OD+TVC+LDC",
      date: "Mar 2024",
      briflywork: "2-Location 7 Day TVC Survey for 24X7\n" +
        " 2 - Location 2 Day O-D Survey 48hrs\n" +
        "2-Location LDC Survey for 24 Hrs\n" +
        "2 - 3 Day Video Count TVC 24x3 Days"

    },
    {
      client: "Knight Frank",//done
      location: "TOT Bundle 14 and Tilebani to Binjhebahal state of Odisha",
      type: "OD+TVC+LDC",
      date: "Mar 2024",
      briflywork: "1-Location 7 Day TVC Survey for 24X7\n" +
        "1-Location 1 day OD Survey,24 hours\n" +
        "1-Location LDC Survey for 24 Hrs\n",
    },
    {
      client: "CRISIL Limited",//done
      location: "Indore Bypass Traffic Survey in state of the MP",
      type: "Tvc",
      date: "Apr 2024",
      breiflywork: "7– Location 3 Day Video Count TVC 24x3 Days"
    },
    {
      client: "FP Project Management",//done
      location: " TOT -15 NH-785 PUDURE TOLL PLAZA IN Tamil nadu",
      type: "OD+TVC+LDC",
      date: "May 2024",
      brieflywork: "1-Location 7 Day TVC Survey for 24X7\n" +
        "1-Location 2 Day O-D Survey 48hrs\n" +
        "1-Location LDC Survey",
    },
    {
      client: "PWD Rajasthan",//done
      location: "SH-20 Siker- Salasar Road in Rajasthan",
      type: "TVC",
      date: "June 2024",
      briflywork: "2-Location 7 Day TVC Survey for 24X7"
    },
    {
      client: "CRISIL Limited ",//done
      location: "NH-52 Baiora-indore-Khalghat Sections OC Toll Plaza in Madhya Pradesh",
      type: "OD + TVC",
      date: "July 2024",
      briflywork: "4– Location 7 Day Video Count TVC 24x7 Days.\n" +
        "4 - Location 2 Day O-D Survey 48hrs\n" +
        "1 – Location 7 Day Video Count TVC 24x7\n" +
        "3 – Location 1 Day TMC Survey 24hrs\n" +
        "1 - Location OD Survey 24 Hrs\n" +
        "1 - Location LDC Survey 24hrs\n" +
        "1- Location Day Video Count TVC 24x3Days"
    },
    {
      client: "CRISIL Limited",//done
      location: "NH-41 Mundra- Gandhidham section in state of Gujarat",
      type: "OD + TVC+TMC",
      date: "July 2024",
      briflywork: "1 – Location 7 Day Video Count TVC 24x7\n" +
        "Day.3 – Location 1 Day TMC Survey 24hrs\n" +
        "1 - Location OD Survey 24hrs\n" +
        "1 - Location LDC Survey 24hrs\n" +
        "1- Location Day Video Count TVC 24x3Days",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "NH-30 Bareilly- Sitapur Section in the state of Uttar Pradesh",
      type: "OD + TVC",
      date: "Aug 2024",
      briflywork: "2 – Location 7 Day Video Count TVC 24x7 Days\n" +
        "3 - Location OD Survey 24hrs\n" +
        "2 - Location LDC Survey 24hrs\n" +
        "1- Location 3 Day Video Count TVC 24x3Days"
    },
    {
      client: "FP Project Management",//done
      location: "TOT-17 NH-730 Lucknow- Sultanpur Sections , Uttar Pradesh",
      type: "OD + TVC + LDC + Axle Load",
      date: "Aug 2024",
      briflywork: "2 – Location 7 Day Video Count TVC 24x7 Day\n" +
        "2 - Location OD Survey 72hrs\n" +
        "2 - Location LDC Survey 24hrs\n" +
        "2 – Axle lode Survey 3 days (72 hrs)",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "TOT-18 Chandikhole-Keonjhar Setions – Bhadrak NH-16 in the state of Odisha",
      type: "OD + TVC + LDC",
      date: "Sept 2024",
      briflywork: "2 - Location 7 Day Video Count TVC 24x7 Day\n" +
        "3 - Location OD Survey 48 hrs\n" +
        "2 - Location LDC Survey 24hrs\n" +
        "1 - Location 3 Day Video Count TVC 24x3 Day",
    },
    {
      client: "FP Project Management",//done
      location: "NH-30 Bareilly- Sitapur and Muzffarnagar – Haridwar Section in the state of Uttar Pradesh and Uttarakhand",
      type: "OD + TVC + LDC + Axle Load",
      date: "Aug 2024",
      briflywork: "4 - Location 7 Day Video Count TVC 24x7 Days\n" +
        "4 - Location OD Survey 72 hrs (24 x3) Days\n" +
        "4 - Location LDC Survey 24hrs\n" +
        "4 - Location Axle Lode Survey 24x3 Days",
    },
    {
      client: "FP Project Management",//done
      location: " Muzaffarnagar- Haridwar Section of NH-344 in state of Uttarakhand and Bareilly- Sitapur Section of NH-30 (Old NH-24) Section in state of Uttar Pradesh",
      type: "OD + TVC + LDC + Axle Load",
      date: "Sept 2024",
      briflywork: "4location Classified Traffic Volume Count Survey\n" +
        "4 Axle Load Survey\n" +
        "4 OD Surveys\n" +
        "4 Local District Reg, Plate Count",
    },
    {
      client: "SIMHAPURI EXPRESSWAY LIMITED",//done
      location: "Indifaravet - Nellore Section of NH-16 in the state of Andhra Pradesh",
      type: "TVC",
      date: "Sept 2024",
      briflywork: "3 Location 7 Day Manual Count TVC 24x7 Day\n" +
        "3 Location 7 Day Video Count TVC 24x7 Day\n" +
        "3 Location 7 Day Video Count TVC 24x7 Day",
    },
  ],

  2023: [
    {
      client: "FP Project Management",  //done
      location: "Traffic survey at Rajkot-Vadinar Section of SH-25/NH151A in the state of Gujarat",
      type: "TVC",
      // date: "Aug 2023",
      briflywork: "3-Location TVC Survey for 7 days\n" +
        "3-Location 1 day OD Survey,24 hours",
    },
    {
      client: "FP Project Management",//done
      location: "Traffic survey for Indore To Gujrat Border NH-47, Madhya Pradesh",
      type: "TVC + OD",
      // date: "Aug 2023",
      briflywork: "2-Location 7 Day TVC Survey for 24X7\n" +
        "2-Location 3 Day TVC Survey for 24X3\n" +
        "1-Location 1 day TVC Survey for 24 Hrs\n" +
        "2-Location OD Survey for 48 Hrs\n" +
        "2-Location OD Survey for 24 Hrs",
    },
    {
      client: "FP Project Management",//done
      location: "(Palanpur - Radhanpur- Samkhiyali section of NH-27) in the state of Gujarat",
      type: "OD + TMC + TVC + LDC",
      briflywork: "2-Location 7 Day TVC Survey for 24X7 Days\n" +
        "2-Location 1 Day TMC Survey for 24 Hrs\n" +
        "2-Location OD Survey for 48 Hrs\n" +
        "1-Location OD Survey for 24 Hrs\n" +
        "2-Location LDC Survey for 24 Hrs\n" +
        "3-Location TVC 24X3 Days",
    },
    {
      client: "FP Project Management",//done
      location: "(Allahabad Bypass section on NH-19) in the state of Uttar Pradesh",
      type: "OD + TVC",
      briflywork: "6-Location 7 Day TVC Survey for 24X7\n" +
        "6-Location 1 Day OD Survey for 24 Hrs\n",
    },
    {
      client: "Habog Consultants Private Limited",//done
      location: "Traffic survey for Dehradun Smart City in the state of Uttarakhand",
      type: "TVC + OD + TMC + Axle Load",
      // date: "Aug 2023",
      briflywork:
        "4-Location Mid-Block Count-16 Hrs\n" +
        "14-Location TMC Survey,24 Hours\n" +
        "5-Location Road Side Interview (OD Survey 24 Hrs)\n" +
        "3-Location Axle Load Survey 1 Day 24 Hrs\n" +
        "3-Location Mid-Block Count-16 Hrs,Mussoori",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic survey for SH-1, Hayderbad- Karimnagar -Ramagundam in the state of Telangana",
      type: "TVC + OD + TMC + RP",
      // date: "Aug 2023",
      briflywork: "3-Location TVC (Traffic Volume Count) Survey for 7 days\n" +
        "3-Location 2 day OD Survey,48 hours\n" +
        "3-Location 1 day RP Survey,24 hours\n" +
        "7-Location 1 day TMC Survey,24 hours",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic survey for SH-37, Bareilly-Nainital in the state of Uttar Pradesh",
      type: "OD+TVC",
      briflywork: "2-Location TVC Survey for 7 days\n" +
        "2-Location 2 day OD Survey,48 hours",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic Survey for Solapur Bijapur Highway NH-52, Maharashtra",
      type: "TVC + OD",
      // date: "Aug 2023",
      briflywork: "4-Location OD Survey for 24 Hrs\n" +
        "2-Location 3 day TVC Survey,72 hours",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic survey Patna –Bhaktiyarpur stretch in Bihar",
      type: "TVC + OD + TMC",
      briflywork: "1-Location 7 Day TVC 24X7\n" +
        "1-Location 1 Day TMC 24 Hrs\n" +
        "1-Location OD Survey 48 Hrs\n" +
        "1-Location OD Survey 24 Hrs\n" +
        "1-Location LDC Survey 24 Hrs and Fule Data Collection",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic survey Rewa – Katni – Jabalpur – Lakhnadoon NH-30 in Madhya Pradesh",
      type: "TVC",
      briflywork: "4-Location 3 Day TVC Survey for 24X3",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic Surveys for OD, CH, MH, Karnataka) 4 Toll Paza",
      type: "OD",
      briflywork: "4-Location OD Survey for 48 Hrs",
    },
    {
      client: "CRISIL Limited",//done
      location: "Traffic Surveys for REWA - Hanumana section of NH-135 in state of Madhya Pradesh",
      type: "OD + TVC",
      briflywork: "2-Location 7 Day TVC Survey for 24X7\n" +
        "2-Location 1 day OD Survey,24 hours",
    },


    {
      client: "Knight Frank",//done
      location: "Traffic survey for Multi Modal Logistic Park near Nagpur in the state of Maharashtra.",
      type: "TVC + OD",
      briflywork: "5-Location TVC Survey for 3 days\n" +
        "5-Location 1 day OD Survey,24 hours",
    },
    {
      client: "Knight Frank",//done
      location: "Traffic survey for Yamuna Expressway, Uttar Pradesh",
      type: "TVC + OD",
      // date: "Aug 2023",
      briflywork: "3-Location 7 Day TVC Survey for 24X7\n" +
        "2-Location 1 Day TVC Survey for 24 Hrs\n" +
        "3-Location OD Survey 24 Hrs",
    },
    {
      client: "Knight Frank",//done
      location: "Traffic Survey for Western M.P. Toll Road Traffic Study",
      type: "OD + TMC + TVC + LDC",
      briflywork: "2-Location 7 Day TVC Survey for 24X7 Days\n" +
        "2-Location 1 Day TMC Survey for 24 Hrs\n" +
        "1-Location OD Survey for 24 Hrs\n" +
        "2-Location LDC Survey for 24 Hrs\n" +
        "3-Location TVC 24X3 Days",
    },
    {
      client: "National Capital Region Transport Corporation Limited (NCRTC)",//done
      location: "Traffic Survey for Feasibility Study for connectivity to Noida International Airport (NIA) at Jewar",
      type: "TVC + OD",
      briflywork: "8-Location 1 Day TVC 24 hrs\n" +
        "8-Location OD Survey 24 hrs\n" +
        "15-Location IP-IPT Survey,Auto Stand ,Metro Station and Bus Stand OD Survey for 500 Sample SP(Stated Preference) Survey",
    },
    {
      client: "Arcadis IBI GROUP INDIA PRIVATE LIMITED",//done
      location: "Belgaum– Dharwad in the state of Karnataka",
      type: "OD + TMC",
      briflywork: "7 Day TVC Survey\n" +
        "24 hrs OD Survey",
    },
    {
      client: "HCC Infrastructure", //done
      location: "NH 53 Chandikhoi–Paradip in the state of Odisha",
      type: "2-Location AXL Load Survey 48 hours",
      briflywork: "2-Location AXL Load Survey 48 hours",
    },
    {
      client: "MTP-Madhya Pradesh State Tourism Development Corporation Limited",//done
      location: "Traffic Survey for Hotel L",
      type: "2-Location AXL Load Survey 48 hours",
      briflywork: "1-Location TVC Survey for 3 days\n" +
        "2-Location 2 day TMC Survey,48 hours"
    },
    {
      client: "DIMTS-Delhi Integrated Multi-Modal Transit System Limited",//done
      location: "Traffic Survey for Carrying out Traffic and Travel Survey In Panchkula City in the state of Haryana",
      type: "OD",
      briflywork: "7-Location OD Survey at Activity Centers for 1 day\n" +
        "4-Location OD Survey at Work Palces for 16 Hrs\n" +
        "2-Location Passenger OD Survey at Bus/Railway Terminal for 24 Hrs\n" +
        "5-Location Auto Stand OD Survey for 24 Hrs\n" +
        "5-Location Onboard Passenger Count on select Bus Routes\n" +
        "6-Location OD Survey On Road for 24 HRS",
    },

  ],


};

const Projects = () => {
  const [activeYear, setActiveYear] = useState("2026");
  const [openCompany, setOpenCompany] = useState("");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const groupedProjects = projectData[activeYear].reduce((acc, project) => {
    const company = project.client.trim();

    if (!acc[company]) {
      acc[company] = [];
    }

    acc[company].push(project);

    return acc;
  }, {});

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-secondary/40"
    >
      <div className="container">

        <div className="max-w-2xl">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            Projects
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy">
            Our Completed Projects
          </h2>

          <p className="mt-4 text-muted-foreground">
            Browse our completed traffic and transportation studies year-wise.
          </p>
        </div>

        {/* Year Tabs */}
        <div className="mt-10 flex overflow-x-auto border border-gray-600 rounded-xl bg-grey-500">
          {Object.keys(projectData)
            .sort((a, b) => b - a)
            .map((year) => (
              <button
                key={year}
                onClick={() => {
                  setActiveYear(year);
                  setOpenCompany("");
                }}
                style={{
                  backgroundColor:
                    activeYear === year ? "#0F172A" : "#FFFFFF",
                  color:
                    activeYear === year ? "#FFFFFF" : "#334155",
                }}
                className="min-w-[180px] py-5 px-8 text-lg font-semibold transition-all duration-300"
              >
                {year}
              </button>
            ))}
        </div>

        {/* Companies */}
        <div className="mt-10 space-y-5">

          {Object.entries(groupedProjects).map(([company, projects]) => (

            <div
              key={company}
              className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden"
            >

              {/* Company Header */}

              <button
                onClick={() =>
                  setOpenCompany(openCompany === company ? "" : company)
                }
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition"
              >
                <div className="flex flex-col items-start text-left">
                  <h3 className="text-xl font-bold text-slate-800">
                    {company}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1 text-left">
                    {projects.length} Project{projects.length !== 1 ? "s" : ""}
                  </p>
                </div>

                <div className="text-3xl font-bold text-sky-600 flex-shrink-0">
                  {openCompany === company ? "−" : "+"}
                </div>
              </button>


              {/* Projects */}
              {openCompany === company && (
                <div className="border-t bg-slate-50 p-6">

                  <div className="flex flex-col gap-5">

                    {projects.map((project, index) => (

                      <div key={index}>

                        <div className="flex flex-col lg:flex-row gap-5 items-start">

                          {/* Card */}
                          <div
                            onClick={() => setSelectedProject(project)}
                            className={`bg-white border rounded-xl p-5 cursor-pointer transition-all duration-500
                                w-full lg:${selectedProject === project
                                ? "w-1/3 border-blue-500 shadow-lg"
                                : "w-full"
                              }`}
                          >
                            <div className="flex justify-between items-center mb-4">
                              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                                {project.type}
                              </span>

                              <span className="flex items-center gap-1 text-sm text-slate-500">
                                <Calendar size={14} />
                                {project.date || activeYear}
                              </span>
                            </div>

                            <p className="flex gap-2 text-slate-600">
                              <MapPin size={16} className="text-blue-500 mt-1 shrink-0" />
                              <span>{project.location}</span>
                            </p>
                          </div>

                          {/* Right Slide Panel */}
                          {selectedProject === project && (
                            <div
                              className=" w-full lg:flex-1 bg-white border rounded-xl p-5 lg:p-6 shadow-lg animate-in slide-in-from-right duration-500"
                            >

                              <div className="flex justify-between mb-4">
                                {/* <h3 className="text-xl font-bold">
                                  {project.client}
                                </h3> */}
                                <div>
                                  <h4 className="font-semibold">Survey Type</h4>
                                  <p>{project.type}</p>
                                </div>

                                <button
                                  onClick={() => setSelectedProject(null)}
                                  className="text-red-500 text-xl"
                                >
                                  ✕
                                </button>
                              </div>

                              <div className="space-y-4">


                                <div>
                                  <h4 className="font-semibold">Location</h4>
                                  <p style={{ whiteSpace: "pre-line" }}>
                                    {project.briflywork}
                                  </p>
                                </div>
                              </div>

                            </div>
                          )}

                        </div>

                      </div>

                    ))}

                  </div>


                </div>
              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;