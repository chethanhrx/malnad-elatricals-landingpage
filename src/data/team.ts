export interface LeadPhone {
  display: string;
  formatted: string;
  href: string;
}

export interface LeadSpecialist {
  id: "manjunath" | "adarsha";
  code: string;
  name: string;
  initials: string;
  role: string;
  expertiseSummary: string;
  disciplines: string[];
  accent: "copper" | "hydro";
  imageCandidates: string[];
  preferredImagePath: string;
  phones: LeadPhone[];
}

export const leadSpecialists: LeadSpecialist[] = [
  {
    id: "manjunath",
    code: "LEAD 01",
    name: "Manjunath H R",
    initials: "MH",
    role: "Electrical Wiring & Borewell Motor Specialist",
    expertiseSummary:
      "Complete residential house wiring, three phase MCB and RCCB panels, submersible pump lowering and lifting, and copper stator motor rewinding.",
    disciplines: ["Electrical Wiring", "Motor & Borewell"],
    accent: "copper",
    imageCandidates: [
      "manjunath.jpg",
      "manjunath.jpeg",
      "manjunath.png",
      "manjunath.webp",
      "manjunath-hr.jpg",
      "manjunath-hr.jpeg",
      "manjunath-hr.png",
      "manjunath-hr.webp",
    ],
    preferredImagePath: "/images/manjunath.jpg",
    phones: [
      {
        display: "8277505634",
        formatted: "+91 82775 05634",
        href: "tel:+918277505634",
      },
      {
        display: "8431895643",
        formatted: "+91 84318 95643",
        href: "tel:+918431895643",
      },
    ],
  },
  {
    id: "adarsha",
    code: "LEAD 02",
    name: "Adarsha H R",
    initials: "AH",
    role: "Solar Energy & Plumbing Specialist",
    expertiseSummary:
      "Monocrystalline rooftop solar arrays, hybrid inverter integration, lightning surge earthing, pressurized CPVC manifolds, and home water lines.",
    disciplines: ["Solar Energy", "Plumbing & Water Lines"],
    accent: "hydro",
    imageCandidates: [
      "adarsha.jpg",
      "adarsha.jpeg",
      "adarsha.png",
      "adarsha.webp",
      "adarsh.jpg",
      "adarsh.jpeg",
      "adarsh.png",
      "adarsh.webp",
      "adarsha-hr.jpg",
      "adarsha-hr.jpeg",
      "adarsha-hr.png",
      "adarsha-hr.webp",
    ],
    preferredImagePath: "/images/adarsha.jpg",
    phones: [
      {
        display: "9731992106",
        formatted: "+91 97319 92106",
        href: "tel:+919731992106",
      },
    ],
  },
];

export interface CrewUnit {
  id: string;
  unitCode: string;
  discipline: string;
  headcount: string;
  scope: string;
  fieldStandards: string[];
}

export const crewUnits: CrewUnit[] = [
  {
    id: "electrical-unit",
    unitCode: "DESK 01",
    discipline: "Electrical Wiring & Panel Crew",
    headcount: "2 Specialists",
    scope: "New residential conduit layout, three phase MCB and RCCB boards, chemical earthing, and Megger fault tracing.",
    fieldStandards: ["IS compliant colour coding", "30mA wet zone RCCB verification"],
  },
  {
    id: "solar-unit",
    unitCode: "DESK 02",
    discipline: "Solar PV & Inverter Technicians",
    headcount: "2 Specialists",
    scope: "Pitched roof anodized racking, waterproof flashing, hybrid inverter commissioning, and DC surge earthing.",
    fieldStandards: ["Open circuit string testing", "Grid failover commissioning"],
  },
  {
    id: "motor-unit",
    unitCode: "DESK 03",
    discipline: "Borewell & Motor Winding Bench",
    headcount: "2 Specialists",
    scope: "Submersible pump lifting and lowering, in house copper stator rewinding, bearing fitting, and starter calibration.",
    fieldStandards: ["Amp draw & insulation logs", "Resin sealed underwater joints"],
  },
  {
    id: "plumbing-unit",
    unitCode: "DESK 04",
    discipline: "Hydro & Plumbing Execution",
    headcount: "1 Lead + Support",
    scope: "Wellhead brass valving, CPVC and HDPE water lines, pressure manifolds, and overhead tank balancing.",
    fieldStandards: ["Hydrostatic leak holding", "Union access on every pump"],
  },
];

export const workSteps = [
  {
    step: "01",
    title: "On site technical survey",
    description:
      "We inspect existing wiring, roof structure, borewell depth, or water pressure in person across Garthikere and Thirthahalli before specifying materials.",
  },
  {
    step: "02",
    title: "Unified system blueprint",
    description:
      "Electrical loads, solar inverter sizing, borewell starter ratings, and water line diameters are planned together so systems never overload each other.",
  },
  {
    step: "03",
    title: "Disciplined installation",
    description:
      "Our seven member crew executes concealed conduits, flanged manifolds, and panel terminations cleanly using rated copper, brass, and CPVC hardware.",
  },
  {
    step: "04",
    title: "Commissioning & load sign off",
    description:
      "Every breaker, earth pit, solar string, pump amp draw, and pipe joint is tested under operating load and documented before handover.",
  },
];
