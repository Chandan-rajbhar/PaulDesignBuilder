export interface ProjectItem {
  slug: string;
  name: string;
  category: 'Custom Homes' | 'Kitchens' | 'Bathrooms' | 'Additions' | 'Whole-Home Renovations' | 'Basements';
  location: string;
  coverImage: string;
  gallery: string[];
  scope: string;
  specs: {
    sqft: string;
    beds?: string;
    baths?: string;
    duration?: string;
    style?: string;
  };
  designGoals: string;
  challenge: string;
  solution: string;
  outcome: string;
  beforeImage?: string;
  afterImage?: string;
  tourUrl?: string;
  videoUrls?: string[];
  isPlaceholder: boolean;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  title: string;
  category: 'Exterior' | 'Kitchens' | 'Bathrooms';
  location: string;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "palos-park-attic-renovation",
    name: "Palos Park Attic Renovation",
    category: "Whole-Home Renovations",
    location: "Palos Park, IL",
    coverImage: "/assets/portfolio/palos-park.jpg",
    gallery: [
      "/assets/portfolio/palos-park.jpg",
      "/assets/portfolio/work-bath-3.jpg",
      "/assets/portfolio/work-bath-4.jpg",
    ],
    scope: "Second Floor Attic Renovation: Adding new dormers and designing areas for 3 bedrooms, a bathroom, a laundry room and loft seating area.",
    specs: {
      sqft: "2,400 sq ft addition",
      beds: "3 Bedrooms",
      baths: "1 Bath & Laundry",
      duration: "6 Months",
      style: "Transitional Craftsman",
    },
    designGoals: "Transform unused attic volume into functional family bedrooms, custom laundry, and an expansive loft lounge with dormer windows.",
    challenge: "Framing dormer tie-ins through existing roof trusses while keeping lower levels weather-tight and occupied.",
    solution: "Engineered micro-lam headers, structural dormer framing, and modern spray-foam thermal envelope.",
    outcome: "A bright, expansive second-story retreat with custom oak railings, abundant daylight, and three generous bedrooms.",
    tourUrl: "https://my.matterport.com/show/?m=4zTzMiy17GB",
    isPlaceholder: false,
  },
  {
    slug: "chicago-whole-house-addition",
    name: "Chicago Whole House Renovation",
    category: "Whole-Home Renovations",
    location: "Chicago, IL",
    coverImage: "/assets/portfolio/chicago.jpg",
    gallery: [
      "/assets/portfolio/chicago.jpg",
      "/assets/portfolio/work-kitchen-3.jpg",
      "/assets/portfolio/work-bath-4.jpg",
    ],
    scope: "Whole House Renovation & Second Story Addition with open-concept floor plan, wide plank hardwood, and modern architectural staircase.",
    specs: {
      sqft: "3,800 sq ft",
      beds: "4 Bedrooms",
      baths: "3.5 Baths",
      duration: "9 Months",
      style: "Contemporary Urban",
    },
    designGoals: "Open up traditional interior partitions for an uninterrupted flow between entryway, living, dining, and central staircase.",
    challenge: "Urban lot setbacks and masonry party-wall coordination for second-story load distributions.",
    solution: "Concealed structural steel beams and an engineered second-floor framing package.",
    outcome: "A luminous urban home blending modern open living with classic Chicago residential character.",
    tourUrl: "https://my.matterport.com/show/?m=W3GSteTPUjF",
    isPlaceholder: false,
  },
  {
    slug: "elmhurst-first-floor-addition",
    name: "Elmhurst Renovation & Addition",
    category: "Additions",
    location: "Elmhurst, IL",
    coverImage: "/assets/portfolio/elmhurst.jpg",
    gallery: [
      "/assets/portfolio/elmhurst.jpg",
      "/assets/portfolio/work-ext-5.jpg",
      "/assets/portfolio/work-dining-1.jpg",
    ],
    scope: "First Floor Renovation & Second Story Addition creating open family living and private upstairs suites.",
    specs: {
      sqft: "3,500 sq ft",
      beds: "4 Bedrooms",
      baths: "3 Baths",
      duration: "8 Months",
      style: "Modern Transitional",
    },
    designGoals: "Expand living areas for a growing family while updating structural insulation and natural lighting.",
    challenge: "Balancing ceiling heights and architectural transitions between the original foundation and the rear addition.",
    solution: "Flush drop-beam engineering and seamless oak floor transitions with integrated ambient lighting.",
    outcome: "A beautifully scaled family residence with distinct entertainment zones and a luxurious master suite.",
    tourUrl: "https://my.matterport.com/show/?m=mh4pWEkputf",
    isPlaceholder: false,
  },
  {
    slug: "glen-ellyn-kitchen-family-remodel",
    name: "Glen Ellyn Kitchen & Family Room",
    category: "Kitchens",
    location: "Glen Ellyn, IL",
    coverImage: "/assets/portfolio/glen-ellyn.jpg",
    gallery: [
      "/assets/portfolio/glen-ellyn.jpg",
      "/assets/portfolio/work-kitchen-3.jpg",
      "/assets/portfolio/work-kitchen-4.jpg",
    ],
    scope: "Kitchen & Family Room Remodel featuring handcrafted mantle fireplace, custom cabinetry, and garden view sliders.",
    specs: {
      sqft: "1,650 sq ft",
      beds: "—",
      baths: "Powder Room",
      duration: "10 Weeks",
      style: "Classic Colonial",
    },
    designGoals: "Connect a previously isolated galley kitchen into a warm, inviting family entertainment space with custom millwork.",
    challenge: "Integrating plumbing and gas re-routing while preserving the traditional fireplace chimney mass.",
    solution: "Relocated kitchen island facing the fireplace and rear garden with continuous hardwood flooring.",
    outcome: "An intimate, elegant family gathering hub centered around the fireplace and open kitchen island.",
    tourUrl: "https://my.matterport.com/show/?m=NTrMREjYKWn",
    isPlaceholder: false,
  },
  {
    slug: "lemont-new-home-construction",
    name: "Lemont Custom Residence",
    category: "Custom Homes",
    location: "Lemont, IL",
    coverImage: "/assets/portfolio/lemont-new-home.jpg",
    gallery: [
      "/assets/portfolio/lemont-new-home.jpg",
      "/assets/portfolio/work-ext-1.jpg",
      "/assets/portfolio/work-bath-1.jpg",
    ],
    scope: "Ground-up luxury custom home construction featuring exposed timber ceiling beams, full-height masonry fireplace, and multi-slide patio doors.",
    specs: {
      sqft: "5,200 sq ft",
      beds: "5 En-Suite",
      baths: "5.5 Baths",
      duration: "13 Months",
      style: "Modern Craftsman Estate",
    },
    designGoals: "Create a dramatic, light-filled great room with exposed timber beams and panoramic views of wooded grounds.",
    challenge: "Site topography sloping toward conservation easement requiring deep frost foundation and drainage design.",
    solution: "Engineered walk-out terrace level, stepped retaining walls, and custom glulam structural beams.",
    outcome: "A breathtaking custom home with commanding presence, artisanal wood detailing, and peak energy efficiency.",
    tourUrl: "https://my.matterport.com/show/?m=dk82oW2zSSH",
    isPlaceholder: false,
  },
  {
    slug: "homer-glen-finished-basement",
    name: "Homer Glen Finished Basement",
    category: "Basements",
    location: "Homer Glen, IL",
    coverImage: "/assets/portfolio/homer-glen.jpg",
    gallery: [
      "/assets/portfolio/homer-glen.jpg",
      "/assets/portfolio/work-kitchen-5.jpg",
    ],
    scope: "Finished Basement transformation featuring projection home theater, acoustic insulation, luxury vinyl planking, and wet bar.",
    specs: {
      sqft: "1,850 sq ft",
      beds: "1 Guest Suite",
      baths: "1 Full Bath",
      duration: "8 Weeks",
      style: "Modern Entertainment Suite",
    },
    designGoals: "Build an acoustically isolated home cinema and entertainment lounge with concealed mechanicals and comfortable ambient lighting.",
    challenge: "Managing low ceiling clearances around primary HVAC ducts and foundation posts.",
    solution: "Architectural drywall soffits with integrated recessed LED lighting and acoustic sound-dampening insulation.",
    outcome: "An immersive entertainment haven with expansive theater screen, full guest bath, and abundant storage.",
    tourUrl: "https://my.matterport.com/show/?m=yPrdUsFTW6o",
    isPlaceholder: false,
  },
  {
    slug: "lemont-first-floor-renovation",
    name: "Lemont Renovation & Addition",
    category: "Whole-Home Renovations",
    location: "Lemont, IL",
    coverImage: "/assets/portfolio/lemont-addition.jpg",
    gallery: [
      "/assets/portfolio/lemont-addition.jpg",
      "/assets/portfolio/work-ext-6.jpg",
      "/assets/portfolio/work-bath-1.jpg",
    ],
    scope: "First Floor Renovation and Room Addition featuring custom oak stairs, open entryway foyer, and expanded dining suite.",
    specs: {
      sqft: "2,900 sq ft",
      beds: "4 Beds",
      baths: "3 Baths",
      duration: "7 Months",
      style: "Transitional Estate",
    },
    designGoals: "Create a grand entryway with handcrafted wood stairs and expand the main level living square footage.",
    challenge: "Integrating the addition roofline seamlessly into the existing steep gable architecture.",
    solution: "Coordinated roof truss tie-ins and matching exterior limestone veneer with custom solid oak millwork.",
    outcome: "A seamlessly expanded home with elevated curb appeal and spacious ground-floor circulation.",
    tourUrl: "https://my.matterport.com/show/?m=1AxnSzAP5Vx",
    isPlaceholder: false,
  },
  {
    slug: "brookfield-whole-house-renovation",
    name: "Brookfield Whole House Renovation",
    category: "Whole-Home Renovations",
    location: "Brookfield, IL",
    coverImage: "/assets/portfolio/brookfield-after.jpg",
    beforeImage: "/assets/portfolio/brookfield-before.jpg",
    afterImage: "/assets/portfolio/brookfield-after.jpg",
    gallery: [
      "/assets/portfolio/brookfield-after.jpg",
      "/assets/portfolio/brookfield-before.jpg",
      "/assets/portfolio/work-kitchen-2.jpg",
    ],
    scope: "Whole House Renovation modernizing dark dated oak kitchen into an open, bright white kitchen with glass door and breakfast bar.",
    specs: {
      sqft: "2,200 sq ft",
      beds: "3 Beds",
      baths: "2 Baths",
      duration: "12 Weeks",
      style: "Modern White Kitchen Remodel",
    },
    designGoals: "Replace worn dark wood cabinetry and enclosed layouts with bright shaker cabinetry, quartz countertops, and natural lighting.",
    challenge: "Removing an interior load-bearing partition to connect kitchen and dining without visible ceiling posts.",
    solution: "Recessed steel beam in ceiling joists and complete rewiring with multi-zone LED downlights.",
    outcome: "A sensational, bright kitchen transformation dramatically improving daily functionality and home equity.",
    isPlaceholder: false,
  },
  {
    slug: "downers-grove-first-floor-renovation",
    name: "Downers Grove First Floor Renovation",
    category: "Whole-Home Renovations",
    location: "Downers Grove, IL",
    coverImage: "/assets/portfolio/downers-grove-after.jpg",
    beforeImage: "/assets/portfolio/downers-grove-before.jpg",
    afterImage: "/assets/portfolio/downers-grove-after.jpg",
    gallery: [
      "/assets/portfolio/downers-grove-after.jpg",
      "/assets/portfolio/downers-grove-before.jpg",
      "/assets/portfolio/work-kitchen-1.jpg",
    ],
    scope: "First Floor Renovation elevating dated low-ceiling living room into a soaring vaulted ceiling great room with grey sectional and refinished oak floors.",
    specs: {
      sqft: "2,600 sq ft",
      beds: "4 Beds",
      baths: "2.5 Baths",
      duration: "14 Weeks",
      style: "Vaulted Great Room",
    },
    designGoals: "Eliminate claustrophobic boxed ceilings in favor of soaring cathedral volume, modern neutral tones, and rich hardwood floors.",
    challenge: "Structural roof tie-ins and collar tie engineering to vault the ceiling safely.",
    solution: "Engineered collar ties, spray-foam roof deck insulation, and custom architectural arched dormer detailing.",
    outcome: "An airy, light-drenched living environment that feels twice as spacious.",
    isPlaceholder: false,
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  // Exterior Architecture:
  {
    id: "ext-1",
    image: "/assets/portfolio/work-ext-1.jpg",
    title: "Stone & Brick Craftsman Residence",
    category: "Exterior",
    location: "Lemont, IL",
  },
  {
    id: "ext-2",
    image: "/assets/portfolio/work-ext-2.jpg",
    title: "Modern Tudor Gable Estate",
    category: "Exterior",
    location: "Hinsdale, IL",
  },
  {
    id: "ext-3",
    image: "/assets/portfolio/work-ext-3.jpg",
    title: "Limestone Peaked Manor",
    category: "Exterior",
    location: "Oak Brook, IL",
  },
  {
    id: "ext-4",
    image: "/assets/portfolio/work-ext-4.jpg",
    title: "Brick & Timber Executive Home",
    category: "Exterior",
    location: "Naperville, IL",
  },
  {
    id: "ext-5",
    image: "/assets/portfolio/work-ext-5.jpg",
    title: "Transitional Multi-Level Addition",
    category: "Exterior",
    location: "Elmhurst, IL",
  },
  {
    id: "ext-6",
    image: "/assets/portfolio/work-ext-6.jpg",
    title: "Arched Stone Portico Residence",
    category: "Exterior",
    location: "Burr Ridge, IL",
  },
  // Custom Kitchens:
  {
    id: "kit-1",
    image: "/assets/portfolio/work-kitchen-1.jpg",
    title: "Espresso Cabinetry & Quartz Kitchen",
    category: "Kitchens",
    location: "Downers Grove, IL",
  },
  {
    id: "kit-2",
    image: "/assets/portfolio/work-kitchen-2.jpg",
    title: "Curved Waterfall Island & Breakfast Bar",
    category: "Kitchens",
    location: "Oak Brook, IL",
  },
  {
    id: "kit-3",
    image: "/assets/portfolio/work-kitchen-3.jpg",
    title: "Modern Kitchen with Stainless Appliances",
    category: "Kitchens",
    location: "Glen Ellyn, IL",
  },
  {
    id: "kit-4",
    image: "/assets/portfolio/work-kitchen-4.jpg",
    title: "Granite Island & Pendant Fixtures",
    category: "Kitchens",
    location: "Palos Park, IL",
  },
  {
    id: "kit-5",
    image: "/assets/portfolio/work-kitchen-5.jpg",
    title: "Open Concept Chef Kitchen",
    category: "Kitchens",
    location: "Homer Glen, IL",
  },
  {
    id: "din-1",
    image: "/assets/portfolio/work-dining-1.jpg",
    title: "Formal Dining with Natural Light",
    category: "Kitchens",
    location: "Elmhurst, IL",
  },
  // Luxury & Accessible Bathrooms:
  {
    id: "bath-1",
    image: "/assets/portfolio/work-bath-1.jpg",
    title: "Navy & Gold Vanity Suite",
    category: "Bathrooms",
    location: "Lemont, IL",
  },
  {
    id: "bath-2",
    image: "/assets/portfolio/work-bath-2.jpg",
    title: "Marble Walk-In Shower with Bench",
    category: "Bathrooms",
    location: "Hinsdale, IL",
  },
  {
    id: "bath-3",
    image: "/assets/portfolio/work-bath-3.jpg",
    title: "Universal Curbless Roll-In Shower",
    category: "Bathrooms",
    location: "Palos Park, IL",
  },
  {
    id: "bath-4",
    image: "/assets/portfolio/work-bath-4.jpg",
    title: "Accessible Bathroom with Safety Rails",
    category: "Bathrooms",
    location: "Chicago, IL",
  },
  {
    id: "bath-5",
    image: "/assets/portfolio/work-bath-5.jpg",
    title: "Curbless Linear Drain Detail",
    category: "Bathrooms",
    location: "Downers Grove, IL",
  },
];
