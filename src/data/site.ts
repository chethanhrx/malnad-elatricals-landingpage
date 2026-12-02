export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  location: {
    base: string;
    taluk: string;
    district: string;
    state: string;
    country: string;
    serviceScope: string;
  };
  teamCount: number;
  /**
   * Populate with your verified business phone/WhatsApp number when ready for launch.
   * When null, direct call/WhatsApp buttons route visitors cleanly to the site visit request form.
   */
  contact: {
    phoneDisplay: string | null;
    phoneHref: string | null;
    whatsappHref: string | null;
    formEndpoint: string | null;
  };
  primaryAction: {
    label: string;
    href: string;
  };
  navigation: {
    services: NavItem[];
    company: NavItem[];
  };
  serviceTowns: {
    name: string;
    zone: string;
    focus: string;
  }[];
}

export const siteConfig: SiteConfig = {
  brandName: "Malnad Electricals",
  shortName: "Malnad",
  tagline: "Residential electrical, solar, borewell motor, and plumbing systems in Garthikere and Thirthahalli.",
  location: {
    base: "Garthikere",
    taluk: "Thirthahalli",
    district: "Shivamogga",
    state: "Karnataka",
    country: "India",
    serviceScope: "Garthikere, Thirthahalli, and neighbouring Malnad estates",
  },
  teamCount: 7,
  contact: {
    phoneDisplay: "+91 82775 05634",
    phoneHref: "tel:+918277505634",
    whatsappHref: null,
    formEndpoint: null,
  },
  primaryAction: {
    label: "Contact us",
    href: "/contact",
  },
  navigation: {
    services: [
      {
        label: "Electrical",
        href: "/services/electrical",
        description: "House wiring, MCB panels, earthing, and fault finding",
      },
      {
        label: "Solar",
        href: "/services/solar",
        description: "Rooftop arrays, hybrid inverters, and servicing",
      },
      {
        label: "Motor & Borewell",
        href: "/services/motor-borewell",
        description: "Submersible pumps, winding, starters, and lifting",
      },
      {
        label: "Plumbing",
        href: "/services/plumbing",
        description: "Water lines, pressure manifolds, and pump piping",
      },
    ],
    company: [
      { label: "Our Work", href: "/our-work", description: "Completed residential projects across Thirthahalli" },
      { label: "About", href: "/about", description: "Our seven member crew and engineering process" },
      { label: "Service Areas", href: "/service-areas", description: "Coverage across Garthikere and Thirthahalli" },
      { label: "Standards", href: "/reviews", description: "Commissioning checks and homeowner feedback" },
    ],
  },
  serviceTowns: [
    {
      name: "Garthikere",
      zone: "Primary dispatch base",
      focus: "Immediate emergency fault response, borewell motor lifting, and new residence wiring.",
    },
    {
      name: "Thirthahalli",
      zone: "Taluk hub",
      focus: "Full house electrical installations, rooftop solar integration, and commercial panel work.",
    },
    {
      name: "Agumbe & Megarvalli",
      zone: "High rainfall belt",
      focus: "Moisture sealed distribution boards, lightning surge arresters, and monsoon pump protection.",
    },
    {
      name: "Konandur & Ripponpet belt",
      zone: "Estate & farm corridor",
      focus: "Three phase borewell starters, agricultural pump lines, and long run water distribution.",
    },
  ],
};
