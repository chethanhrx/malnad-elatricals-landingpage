export type ServiceSlug = "electrical" | "solar" | "motor-borewell" | "plumbing";

export interface ServiceSpec {
  code: string;
  slug: ServiceSlug;
  leadId: "manjunath" | "adarsha";
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  detailLead: string;
  accent: "copper" | "hydro";
  image: string;
  imageAlt: string;
  ctaLabel: string;
  keySpecs: { label: string; value: string }[];
  deliverables: {
    name: string;
    detail: string;
  }[];
  fieldChecks: string[];
}

export const servicesData: ServiceSpec[] = [
  {
    code: "01",
    slug: "electrical",
    leadId: "manjunath",
    title: "Electrical Systems",
    shortTitle: "Electrical",
    headline: "House wiring, MCB panels, and load balanced circuits",
    summary:
      "Complete residential wiring, distribution boards, copper earthing, and rapid fault tracing built for Western Ghats humidity.",
    detailLead:
      "From new slab conduit routing to main panel upgrades and earth fault isolation, every circuit is colour coded, load balanced across phases, and tested before handover.",
    accent: "copper",
    image: "/images/electrical-panel.jpg",
    imageAlt:
      "Installed residential three phase MCB distribution board with tidy copper busbars and armoured conduits on a concrete wall",
    ctaLabel: "Contact us",
    keySpecs: [
      { label: "Distribution", value: "Single & 3 Phase MCB / RCCB" },
      { label: "Protection", value: "30mA Earth Leakage + SPD" },
      { label: "Verification", value: "Megger Insulation & Loop Test" },
    ],
    deliverables: [
      {
        name: "Complete house electrical wiring",
        detail: "Concealed PVC conduit layout, segregated lighting and power circuits, and labelled ferrule terminations.",
      },
      {
        name: "MCB, RCCB & distribution boards",
        detail: "Cleanly dressed main enclosures with residual current protection against monsoon dampness.",
      },
      {
        name: "Main panel & sub meter boards",
        detail: "Heavy gauge copper busbar assemblies, phase selector switches, and clear circuit schedules.",
      },
      {
        name: "Lighting, switches & socket grids",
        detail: "Indoor architectural points, weatherproof exterior fittings, and dedicated appliance spurs.",
      },
      {
        name: "Fault finding & troubleshooting",
        detail: "Systematic short circuit tracing, neutral return testing, and burnt junction restoration.",
      },
      {
        name: "Preventative electrical maintenance",
        detail: "Scheduled terminal tightening, earthing pit hydration checks, and load balance audits.",
      },
    ],
    fieldChecks: [
      "Polarity and earth continuity tested at every socket outlet",
      "Phase load balanced to prevent voltage drops during motor start",
      "Dedicated 30mA RCCB protection on wet area and outdoor circuits",
      "Printed circuit directory mounted inside the main panel door",
    ],
  },
  {
    code: "02",
    slug: "solar",
    leadId: "adarsha",
    title: "Solar Energy",
    shortTitle: "Solar",
    headline: "Rooftop solar arrays, hybrid inverters, and grid tie",
    summary:
      "Monocrystalline rooftop installations, inverter commissioning, and seasonal maintenance engineered for Malnad roofs.",
    detailLead:
      "Reliable backup during monsoon grid outages starts with properly pitched anodized racking, sealed roof penetrations, DC surge protection, and clean integration into your home distribution panel.",
    accent: "copper",
    image: "/images/solar-malnad.jpg",
    imageAlt:
      "Monocrystalline black solar panels mounted on anodized rails over a pitched tiled roof surrounded by Malnad forest hills",
    ctaLabel: "Contact us",
    keySpecs: [
      { label: "Architecture", value: "On Grid, Hybrid & Battery" },
      { label: "Safety", value: "DC SPD, Isolator & Lightning" },
      { label: "Mounting", value: "Anodized Rail & Tile Flashings" },
    ],
    deliverables: [
      {
        name: "Residential solar installation",
        detail: "Site shading survey, roof structure anchoring, array stringing, and inverter commissioning.",
      },
      {
        name: "Solar electrical connections",
        detail: "UV rated DC cabling, AC/DC distribution boxes, and automatic changeover integration.",
      },
      {
        name: "Solar servicing & array cleaning",
        detail: "Post monsoon module inspection, connector thermal checks, and generation output verification.",
      },
      {
        name: "Inverter & battery troubleshooting",
        detail: "Diagnosing string voltage drops, battery bank imbalance, and grid sync trips.",
      },
      {
        name: "System inspection & upgrades",
        detail: "Expanding existing rooftop capacity and replacing degraded junction boxes or breakers.",
      },
      {
        name: "Earthing & surge protection",
        detail: "Dedicated chemical earthing pits for DC array frames and arresters against valley lightning.",
      },
    ],
    fieldChecks: [
      "Roof anchor points waterproof sealed for heavy Malnad rainfall",
      "Open circuit string voltage verified prior to inverter startup",
      "Separate DC and AC surge arresters wired to dedicated earth pits",
      "Automatic failover tested under simulated grid outage",
    ],
  },
  {
    code: "03",
    slug: "motor-borewell",
    leadId: "manjunath",
    title: "Motor & Borewell",
    shortTitle: "Motor & Borewell",
    headline: "Submersible pumps, copper winding, and starter panels",
    summary:
      "Borewell pump lowering and lifting, precision motor rewinding, and dry run protected starter panels.",
    detailLead:
      "When a borewell stops delivering water, diagnosis needs both mechanical rigging and electrical precision. We service submersible stacks, rewind burnt stators in house, and protect motors against low voltage fluctuations.",
    accent: "hydro",
    image: "/images/borewell-motor.jpg",
    imageAlt:
      "Stainless steel multistage borewell submersible pump with brass check valve, pressure gauge, and copper winding coil on a bench",
    ctaLabel: "Contact us",
    keySpecs: [
      { label: "Pump Types", value: "Submersible, Openwell & Monoblock" },
      { label: "Protection", value: "Dry Run & Phase Preventer" },
      { label: "Service", value: "Lowering, Lifting & Rewinding" },
    ],
    deliverables: [
      {
        name: "Borewell motor installation & removal",
        detail: "Controlled pipe lifting, stage inspection, safety rope rigging, and waterproof cable jointing.",
      },
      {
        name: "Precision motor repair & winding",
        detail: "Copper stator rewinding, varnish baking, bearing replacement, and mechanical seal fitting.",
      },
      {
        name: "Motor starter & control panels",
        detail: "DOL and Star Delta starter wiring, overload relay calibration, and auto phase preventers.",
      },
      {
        name: "Water pump installation",
        detail: "Pressure booster sets, overhead tank transfer pumps, and suction line priming.",
      },
      {
        name: "Pump troubleshooting",
        detail: "Megger winding insulation checks, capacitor testing, and impeller jam clearing.",
      },
      {
        name: "Borewell electrical cabling",
        detail: "Submersible flat cable sizing matched to bore depth to avoid voltage drop at the motor.",
      },
    ],
    fieldChecks: [
      "Running amperage logged per phase against motor nameplate rating",
      "Vulcanized waterproof resin splice tested before lowering",
      "Overload relay calibrated to trip safely on locked rotor or dry well",
      "Non return brass check valve inspected for backflow hold",
    ],
  },
  {
    code: "04",
    slug: "plumbing",
    leadId: "adarsha",
    title: "Plumbing & Water Lines",
    shortTitle: "Plumbing",
    headline: "Pressurized manifolds, water lines, and pump piping",
    summary:
      "Cleanly routed CPVC and HDPE water lines, brass valve headers, and leak tested residential plumbing.",
    detailLead:
      "Water systems fail at poorly supported bends and mismatched valves. We plumb residential supply lines, roof tanks, and borewell discharge headers as one unified hydraulic circuit.",
    accent: "hydro",
    image: "/images/plumbing-manifold.jpg",
    imageAlt:
      "Neat residential pressurized plumbing manifold with parallel CPVC lines, brass ball valves, and stainless wall clamps",
    ctaLabel: "Contact us",
    keySpecs: [
      { label: "Materials", value: "CPVC, uPVC & Heavy HDPE" },
      { label: "Valving", value: "Full Bore Brass Ball & NRV" },
      { label: "Testing", value: "Static Hydrostatic Pressure Check" },
    ],
    deliverables: [
      {
        name: "Pump & water system plumbing",
        detail: "Wellhead discharge assemblies, air release tees, and shock absorbed pump connections.",
      },
      {
        name: "Complete house water line work",
        detail: "Hot and cold domestic supply lines, bathroom manifolds, and concealed wall mixers.",
      },
      {
        name: "Overhead tank & float level piping",
        detail: "Balanced downcomer headers, individual floor isolation valves, and overflow routing.",
      },
      {
        name: "HDPE estate & garden supply lines",
        detail: "Trenched main supply lines connecting borewells to residential sumps and tanks.",
      },
      {
        name: "Leak detection & pipe repair",
        detail: "Pressure drop isolation, cracked elbow replacement, and corroded valve upgrades.",
      },
      {
        name: "Routine plumbing maintenance",
        detail: "Sediment filter cleaning, foot valve desilting, and pressure gauge calibration.",
      },
    ],
    fieldChecks: [
      "Supply headers clamped on level stainless brackets at fixed spacing",
      "Brass union couplings placed on every pump inlet and outlet for quick servicing",
      "Line held under static head pressure to confirm zero weeping joints",
      "Independent isolation valve assigned to every bathroom and tank riser",
    ],
  },
];

export const engineeringProjects = [
  {
    id: "garthikere-three-phase-residence",
    category: "Electrical & Solar",
    title: "Three Phase Wiring & Hybrid Solar Integration",
    location: "Garthikere, Thirthahalli",
    summary:
      "Full concealed house wiring across three floors paired with a rooftop monocrystalline solar array, dedicated surge protection, and an automatic backup changeover panel.",
    scope: ["3 Phase DB", "Earthing Grid", "Rooftop Solar", "Changeover"],
    image: "/images/malnad-residence.jpg",
    imageAlt: "Modern Malnad residence with clay tile roof and integrated rooftop solar array in Garthikere",
  },
  {
    id: "thirthahalli-panel-upgrade",
    category: "Electrical",
    title: "Main Distribution Panel & Circuit Balancing",
    location: "Thirthahalli Town",
    summary:
      "Replaced legacy fuse boards with a modular MCB and RCCB enclosure, colour coded phase busbars, and clean circuit labelling for wet and dry home zones.",
    scope: ["MCB & RCCB", "Load Balancing", "Fault Isolation", "Ferrule Tagging"],
    image: "/images/electrical-panel.jpg",
    imageAlt: "Cleanly dressed residential three phase MCB distribution enclosure in Thirthahalli",
  },
  {
    id: "malnad-borewell-manifold",
    category: "Motor & Plumbing",
    title: "Deep Borewell Pumping & Header Manifold",
    location: "Thirthahalli Taluk",
    summary:
      "Commissioned a stainless multistage submersible pump with dry run starter protection, brass check valving, and a three zone CPVC distribution header to roof tanks.",
    scope: ["Submersible Rigging", "Starter Panel", "Brass NRV", "CPVC Manifold"],
    image: "/images/plumbing-manifold.jpg",
    imageAlt: "Pressurized CPVC and brass distribution manifold connected to residential water supply",
  },
  {
    id: "rooftop-monocrystalline-array",
    category: "Solar",
    title: "Monsoon Sealed Pitched Roof Solar Array",
    location: "Garthikere Belt",
    summary:
      "Installed black monocrystalline modules on extruded anodized rails with flashed roof mounts, UV conduit runs, and dedicated lightning surge earthing.",
    scope: ["Anodized Racking", "DC SPD", "Flashed Mounts", "Array Earthing"],
    image: "/images/solar-malnad.jpg",
    imageAlt: "Black monocrystalline solar panels installed on a pitched Malnad home roof",
  },
];
