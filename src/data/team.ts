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
