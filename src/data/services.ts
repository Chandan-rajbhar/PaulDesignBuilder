export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetailPoint {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  aliases?: string[];
  title: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  intro: string;
  heroImage: string;
  detailImage: string;
  overview: string;
  detailSectionTitle: string;
  detailSectionText?: string;
  detailPoints?: ServiceDetailPoint[];
  benefits: Array<{ title: string; description: string; icon: string }>;
  exampleProjectTypes: string[];
  differenceNote: string;
  faqs: ServiceFAQ[];
  enabled: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "architectural-services",
    title: "Architectural Services",
    badge: "Design & Planning",
    tagline: "Concept to Permit Blueprints",
    shortDescription: "Custom architectural drafting, structural planning, and permit-ready blueprints.",
    intro: "From concept designs to detailed building plans, our experienced team ensures that every aspect of your project is thoughtfully planned and executed.",
    heroImage: "/assets/services/card-architectural.jpg",
    detailImage: "/assets/services/detail-architectural.jpg",
    overview: "At Paul Design Builders, we offer comprehensive architectural services to bring your vision to life. From initial concept designs to detailed building plans, our experienced team ensures that every aspect of your project is thoughtfully planned and executed. Whether you're building a new home or planning a renovation, we prioritize functionality, aesthetics, and energy efficiency in every design.\n\nOur collaborative approach ensures that your ideas are seamlessly integrated into a plan that meets your needs and exceeds your expectations. Let us help you create a home that's not only beautiful but also perfectly tailored to your lifestyle.",
    detailSectionTitle: "The Importance of Professional Architectural Services",
    detailSectionText: "Professional architectural services are the foundation of any successful construction or renovation project. At Paul Design Builders, we combine creativity and technical expertise to design homes that are as functional as they are beautiful. Our designs prioritize space optimization, structural integrity, and energy efficiency, ensuring your home meets your needs now and in the future.",
    benefits: [
      {
        title: "Site Feasibility & Zoning Navigation",
        description: "Property analysis navigating setback easements, FAR, and municipal zoning.",
        icon: "compass",
      },
      {
        title: "3D Spatial Modeling & Renderings",
        description: "Photorealistic renderings to explore materials and natural light before building.",
        icon: "box",
      },
      {
        title: "Integrated Structural Engineering",
        description: "Coordinated structural framing and calculations ready for building permits.",
        icon: "layers",
      },
      {
        title: "Material & Specification Schedule",
        description: "Curated natural stone, millwork, exterior cladding, and high-performance glazing.",
        icon: "file-text",
      },
    ],
    exampleProjectTypes: [
      "New Residence Architectural Plans",
      "Historic District Compliant Elevations",
      "Multi-Story Addition Blueprints",
      "Passive Solar & High-Efficiency Layouts",
    ],
    differenceNote: "Focuses strictly on design, structural engineering, and municipal approvals. Does not include construction execution.",
    faqs: [
      {
        question: "Can you design blueprints if we plan to use our own general contractor?",
        answer: "Yes. Our architectural drafting and engineering services can be contracted independently to produce stamped, permit-ready plans.",
      },
      {
        question: "How long does the residential architectural design phase take?",
        answer: "Initial concept designs typically develop over 4 to 8 weeks, with permit schedules depending on your local village. Scope and timelines depend on the project.",
      },
      {
        question: "Do you handle zoning variance hearings?",
        answer: "Yes. We prepare drawings and represent homeowners at municipal zoning boards and historic preservation commission hearings.",
      },
    ],
    enabled: true,
  },
  {
    slug: "construction-consulting",
    title: "Construction Consulting",
    badge: "Advisory & Oversight",
    tagline: "Expert Planning & Budgeting",
    shortDescription: "Independent advisory guidance on budgeting, scheduling, and quality control.",
    intro: "Expert construction consulting services to guide you through budgeting, scheduling, material selection, and quality control.",
    heroImage: "/assets/services/card-consulting.jpg",
    detailImage: "/assets/services/detail-consulting.jpg",
    overview: "At Paul Design Builders, we provide expert construction consulting services to guide you through every stage of your building or renovation project. We bring valuable insights and practical solutions to ensure your project is efficient, cost-effective, and executed to the highest standards.\n\nWhether you're planning a custom home, a major renovation, or a room addition, our team offers professional guidance on budgeting, scheduling, material selection, and quality control. Partner with us to simplify the process and achieve results that exceed your expectations.",
    detailSectionTitle: "What is Construction Consulting?",
    detailSectionText: "Construction consulting provides expert guidance to help you navigate the complexities of building and renovation projects. At Paul Design Builders, our consulting services include project planning, budget management, material selection, and quality assurance, ensuring a smooth and successful construction process from start to finish.",
    benefits: [
      {
        title: "Pre-Construction Cost Auditing",
        description: "Line-item review of contractor proposals to eliminate contingency gaps and hidden costs.",
        icon: "shield-check",
      },
      {
        title: "Constructability & Material Reviews",
        description: "Thorough review of plans for thermal bridging risks, drainage, and assembly efficiency.",
        icon: "check-circle",
      },
      {
        title: "Independent Milestone Inspections",
        description: "Objective jobsite walkthroughs inspecting foundations, framing, insulation, and carpentry.",
        icon: "eye",
      },
      {
        title: "Dispute Mitigation & Schedule Tracking",
        description: "Proactive documentation ensuring milestone delivery without contentious revisions.",
        icon: "calendar",
      },
    ],
    exampleProjectTypes: [
      "Owner Representation on Multi-Million Dollar Builds",
      "Contractor Bid Review & Specification Harmonization",
      "Historic Home Pre-Purchase Structural Audits",
    ],
    differenceNote: "Strictly an advisory role. We do not swing hammers or hold trade subcontracts, preserving complete neutrality.",
    faqs: [
      {
        question: "When is the best time to engage a construction consultant?",
        answer: "Ideally during early conceptual planning before signing a contractor agreement, though we can also assist during active builds.",
      },
      {
        question: "How does consulting differ from village building inspections?",
        answer: "Municipal inspectors check only for minimum safety code compliance. We review architectural tolerances, craftsmanship, and budget allocations.",
      },
    ],
    enabled: true,
  },
  {
    slug: "custom-accessible-home-additions",
    title: "Custom Accessible Home Additions",
    badge: "Universal Design",
    tagline: "Safety, Mobility & Independence",
    shortDescription: "Custom additions engineered to bring safety, independence, and long-term comfort.",
    intro: "We design and construct custom accessible home additions engineered to bring safety, independence, and long-term comfort to your property.",
    heroImage: "/assets/services/card-accessible.jpg",
    detailImage: "/assets/services/detail-accessible.jpg",
    overview: "At Paul Design Builders, we design and construct custom accessible home additions engineered to bring safety, independence, and long-term comfort to your property. From initial universal design concepts to full-scale structural expansion, our experienced team ensures that every detail of your mobility addition is seamlessly integrated and masterfully crafted.\n\nWhether you are expanding to accommodate structural aging in place needs or building a multi generational wing, we prioritize luxury aesthetics, seamless flow, and structural integrity in every blueprint. Our collaborative construction process ensures that specialized functionality is beautifully blended into a space that perfectly matches your existing architecture. Let us help you create an elegant, future-proof home expansion that is tailored to your unique lifestyle.",
    detailSectionTitle: "The Importance of Universal Design Home Additions",
    detailSectionText: "Professional accessibility construction is the foundation of a successful home expansion. At Paul Design Builders, we combine custom architectural aesthetics with specialized technical expertise to build spaces that enhance daily mobility without sacrificing the beauty of your home. Our custom additions prioritize wide clearances, seamless floor transitions, and advanced spatial layout strategies, ensuring your property safely and comfortably accommodates your family's evolving physical needs for years to come.",
    benefits: [
      {
        title: "Zero-Step Thresholds & Wide Clearances",
        description: "Barrier-free entrances, widened corridors, and seamless flush floor transitions.",
        icon: "compass",
      },
      {
        title: "Custom Universal Bath & Primary Suites",
        description: "Roll-in curbless showers, reinforced support backing, and elegant designer grab fixtures.",
        icon: "shield",
      },
      {
        title: "Multi-Generational Living Wings",
        description: "Private autonomous suites with private accessible baths, kitchenettes, and exterior access.",
        icon: "layers",
      },
      {
        title: "Integrated Vertical Mobility",
        description: "Discreet elevator shafts, motorized stairlifts, and exterior gradual architectural ramping.",
        icon: "award",
      },
    ],
    exampleProjectTypes: [
      "First-Floor Primary Suite Mobility Additions",
      "Universal Design Curbless Bath Expansions",
      "Multi-Generational In-Law Suites",
      "Architectural Grade Ramps & Elevator Towers",
    ],
    differenceNote: "Specialized in barrier-free universal design and mobility, ensuring safety without compromising architectural elegance.",
    faqs: [
      {
        question: "Will accessible additions make my home look clinical or like a hospital?",
        answer: "Never. We blend accessibility seamlessly with luxury architectural finishes—such as concealed structural blocking, curbless quartzite showers, and designer European fixtures.",
      },
      {
        question: "Can an existing residence be adapted for aging-in-place?",
        answer: "Yes. We assess existing floor plans to widen doors, convert first-floor rooms to master suites, or construct ground-level additions.",
      },
    ],
    enabled: true,
  },
  {
    slug: "custom-home-builders",
    aliases: ["custom-built-homes"],
    title: "Custom Home Builders",
    badge: "Turnkey Ground-Up",
    tagline: "Personalized Luxury Homes",
    shortDescription: "Custom homes combining timeless craftsmanship, energy efficiency, and modern design.",
    intro: "We specialize in building custom homes that combine timeless craftsmanship, energy efficiency, and modern design tailored to your lifestyle.",
    heroImage: "/assets/services/card-custom-homes.jpg",
    detailImage: "/assets/services/detail-custom-homes.jpg",
    overview: "At Paul Design Builders, we understand that your home is more than just a place to live—it's a reflection of your unique style and needs. We specialize in building custom homes that combine timeless craftsmanship, energy efficiency, and modern design. Whether you envision a sleek contemporary space or a cozy traditional retreat, our team is dedicated to making your dream home a reality.\n\nFrom the initial concept to the final finishing touches, we work closely with you to create a home that fits your lifestyle and exceeds your expectations. Our commitment to quality and attention to detail ensure a seamless process and stunning results every time.",
    detailSectionTitle: "Benefits of Building a Custom Home",
    detailSectionText: "Get started with yours now!",
    detailPoints: [
      {
        title: "Complete Personalization",
        description: "Design every detail, from the floor plan to the finishes, to suit your preferences.",
      },
      {
        title: "Modern Features",
        description: "Enjoy energy-efficient systems, smart technology, and high-quality materials.",
      },
      {
        title: "Tailored for Your Lifestyle",
        description: "Build a home that perfectly matches your family's needs and daily routines.",
      },
      {
        title: "Location Flexibility",
        description: "Choose your ideal location and create the home of your dreams.",
      },
    ],
    benefits: [
      {
        title: "Unified Master Builder Leadership",
        description: "One accountable team overseeing drafting, permitting, framing, and interior millwork.",
        icon: "award",
      },
      {
        title: "High-Performance Thermal Envelope",
        description: "Continuous exterior insulation, air-sealed envelope engineering, and efficient mechanicals.",
        icon: "shield",
      },
      {
        title: "Artisanal Materials & Joinery",
        description: "Hand-quarried limestone, timber framing, quarter-sawn oak, and custom masonry.",
        icon: "hammer",
      },
      {
        title: "Transparent Digital Milestone Logs",
        description: "Regular digital updates, photographic records, and disciplined milestone cost verification.",
        icon: "clock",
      },
    ],
    exampleProjectTypes: [
      "Modern Prairie Estate Residences",
      "North Shore Transitional Two-Story Homes",
      "High-Performance Net-Zero Ready Smart Homes",
      "Lakefront Waterfront Properties",
    ],
    differenceNote: "Complete ground-up new construction starting from excavation and foundation through turnkey delivery.",
    faqs: [
      {
        question: "What is the typical timeframe to construct a custom home?",
        answer: "Ground-up construction generally requires 10 to 16 months depending on scale, site, and procurement. Scope and timelines depend on the project.",
      },
      {
        question: "Can you build on our existing lot or assist in finding one?",
        answer: "We build on client-owned homesites across Chicagoland and can assess soil conditions, setbacks, and utility connections.",
      },
    ],
    enabled: true,
  },
  {
    slug: "home-renovation-services",
    aliases: ["home-renovations"],
    title: "Home Renovation Services",
    badge: "Whole-Home Transformation",
    tagline: "Interior, Exterior & Additions",
    shortDescription: "Modernize interiors, enhance exteriors, and expand with room additions.",
    intro: "Transform your home into the space you've always envisioned with over 50 years of collective building expertise.",
    heroImage: "/assets/services/card-renovation.jpg",
    detailImage: "/assets/services/detail-renovation.jpg",
    overview: "Transform your home into the space you've always envisioned with Paul Design Builders. Whether you're looking to modernize your interiors, enhance your home's exterior, or expand with a room addition, we bring over 50 years of expertise to every project. Our team is dedicated to creating spaces that blend functionality, style, and energy efficiency.\n\nFrom concept to completion, we take the stress out of home renovations with a seamless process tailored to your unique needs. No matter the size or scope of your project, we deliver exceptional craftsmanship and results that elevate your living space.",
    detailSectionTitle: "Transform Your Space with Expert Home Renovations",
    detailSectionText: "At Paul Design Builders, we're committed to making your home renovation experience as smooth and stress-free as possible. Whether you're looking to update your kitchen, renovate your bathroom, enhance your exterior, or add more space with a room addition, we have the expertise to bring your vision to life. Serving the Chicagoland area, our team combines craftsmanship, energy efficiency, and personalized service to deliver renovations that exceed expectations.",
    benefits: [
      {
        title: "Historic Preservation & Adaptive Reuse",
        description: "Restoration of vintage moldings, leaded glass, brick masonry, and heritage timber framing.",
        icon: "landmark",
      },
      {
        title: "Structural Reconfiguration & Open Concepts",
        description: "Engineered removal of load-bearing walls and beam insertions for natural light and open flow.",
        icon: "layout",
      },
      {
        title: "Full Mechanical & Thermal Overhauls",
        description: "Modern multi-zone high-efficiency climate equipment, updated wiring, and modern plumbing.",
        icon: "zap",
      },
      {
        title: "Zoning & Historical Commission Approvals",
        description: "Direct coordination with local historic landmark commissions and municipal authorities.",
        icon: "file-check",
      },
    ],
    exampleProjectTypes: [
      "Whole-Home Historic Estate Restorations",
      "Mid-Century Modern Comprehensive Overhauls",
      "Two-Story Rear Expansions & Roofline Elevations",
    ],
    differenceNote: "Encompasses multi-area structural, mechanical, and architectural changes across an entire existing home.",
    faqs: [
      {
        question: "Can we reside in the home during a whole-home renovation?",
        answer: "For comprehensive renovations involving structural alterations and mechanical overhauls, temporary relocation is recommended for safety.",
      },
      {
        question: "How do you manage unforeseen conditions in older homes?",
        answer: "We perform discovery inspections before drafting final scopes and maintain transparent communication with clear contingency options.",
      },
    ],
    enabled: true,
  },
  {
    slug: "home-remodeling-services",
    aliases: ["home-remodeling"],
    title: "Home Remodeling Services",
    badge: "Kitchen, Bath & Living",
    tagline: "Kitchens, Baths & Basements",
    shortDescription: "Breathe new life into your living spaces with focused room transformations.",
    intro: "We specialize in home remodeling services that breathe new life into your living spaces, from kitchens and baths to finished basements.",
    heroImage: "/assets/services/card-remodeling.jpg",
    detailImage: "/assets/services/detail-remodeling.jpg",
    overview: "At Paul Design Builders, we understand that your home is more than just a place—it's where memories are made. We specialize in home remodeling services that breathe new life into your living spaces. Whether you're updating a single room or embarking on a whole-home transformation, our expert team works closely with you to design and build spaces that perfectly reflect your style and meet your needs.\n\nFrom kitchen and bathroom remodels to basement transformations and room additions, we provide high-quality remodeling solutions that increase functionality, aesthetic appeal, and home value. With our focus on personalized service, energy efficiency, and attention to detail, we ensure your remodeling project is completed on time and to your exact specifications.",
    detailSectionTitle: "Enhance Your Home with a Remodel from Paul Design Builders",
    detailSectionText: "If you're ready to transform your home with a remodel, Paul Design Builders is here to help. Our team of skilled craftsmen and designers is dedicated to delivering exceptional results that meet your unique needs. Contact us today for a free consultation and discover how our home remodeling services can help you create a more beautiful, functional, and comfortable living space.",
    benefits: [
      {
        title: "Tailored Custom Cabinetry & Joinery",
        description: "Bespoke hardwood millwork, integrated appliance cabinetry, and custom storage.",
        icon: "grid",
      },
      {
        title: "Natural Stone & Tile Artisanship",
        description: "Quartzite countertops, waterfall islands, and hand-laid heated tile flooring.",
        icon: "layers",
      },
      {
        title: "Architectural Lighting Schemes",
        description: "Layered ambient, task, and accent lighting with smart dimmer controls.",
        icon: "sun",
      },
      {
        title: "Clean Jobsite Containment",
        description: "HEPA filtration, sealed dust barriers, and daily site cleanup to protect your home.",
        icon: "shield",
      },
    ],
    exampleProjectTypes: [
      "Chef's Kitchens with Butler Pantries",
      "Spa-Inspired Primary Bathroom Suites",
      "Finished Walkout Entertainment Basements",
    ],
    differenceNote: "Focuses specifically on targeted rooms or interior zones rather than modifying the whole exterior envelope.",
    faqs: [
      {
        question: "How long does a luxury kitchen or bath remodel take?",
        answer: "Most focused kitchen and bathroom transformations are completed within 6 to 12 weeks once custom materials arrive. Scope and timelines depend on the project.",
      },
      {
        question: "Do you supply the plumbing fixtures and appliances?",
        answer: "We collaborate with premier Chicagoland trade showrooms, providing access to trade pricing and managing deliveries directly.",
      },
    ],
    enabled: true,
  },
  {
    slug: "real-estate-services",
    title: "Real Estate Services",
    badge: "Acquisitions & Advisory",
    tagline: "Buying, Selling & Land Advisory",
    shortDescription: "Expert advice and market insights on buying, selling, or searching for land to build on.",
    intro: "We offer real estate services to guide you through every step of buying, selling, or investing in property across Chicagoland.",
    heroImage: "/assets/services/card-real-estate.jpg",
    detailImage: "/assets/services/detail-real-estate.jpg",
    overview: "At Paul Design Builders, we offer real estate services to guide you through every step of buying, selling, or investing in property. Whether you're looking for the perfect home, selling your current property, or searching for land to build on, our team provides expert advice, market insights, and seamless transaction support.",
    detailSectionTitle: "Our Real Estate Services",
    detailSectionText: "Get expert guidance across all real estate and development stages:",
    detailPoints: [
      {
        title: "Home Buying Assistance",
        description: "Find the perfect home with expert guidance on location, pricing, and financing.",
      },
      {
        title: "Home Selling Support",
        description: "Maximize your property's value with professional staging and strategic marketing.",
      },
      {
        title: "Land Acquisition",
        description: "Identify and purchase land suitable for custom home construction.",
      },
      {
        title: "Property Investment Consulting",
        description: "Get expert insights on rental properties, fix-and-flip opportunities, and real estate investments.",
      },
      {
        title: "Market Analysis & Valuation",
        description: "Understand current market trends to make informed decisions.",
      },
    ],
    benefits: [
      {
        title: "Land Feasibility Assessment",
        description: "Soil, setback, utility, and zoning evaluation before acquiring a custom build lot.",
        icon: "compass",
      },
      {
        title: "Seamless Design-Build Integration",
        description: "Direct collaboration between our architectural team and real estate advisors.",
        icon: "layers",
      },
      {
        title: "Market Value Optimization",
        description: "Strategic advice on architectural improvements that deliver maximum return on investment.",
        icon: "award",
      },
      {
        title: "Transaction Representation",
        description: "Professional representation throughout negotiations, contracts, and closings.",
        icon: "file-text",
      },
    ],
    exampleProjectTypes: [
      "Custom Homesite Lot Acquisitions",
      "Tear-Down & Infill Land Assessments",
      "Luxury Property Marketing & Sales",
      "Investment Feasibility Studies",
    ],
    differenceNote: "Provides land acquisition guidance and property valuation prior to or in conjunction with architectural design.",
    faqs: [
      {
        question: "Can you help evaluate a lot before we purchase it?",
        answer: "Yes. We inspect the parcel for topography, municipal setback constraints, utility access, and buildability prior to your purchase.",
      },
      {
        question: "Do you represent buyers for existing residential properties?",
        answer: "Yes, our licensed real estate advisory team assists clients in identifying and purchasing homes across Chicagoland.",
      },
    ],
    enabled: true,
  },
];
