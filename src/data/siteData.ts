export interface NavItem {
  label: string;
  href: string;
  isHome?: boolean;
  children?: {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", isHome: true },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#process" },
  { label: "Blog", href: "#testimonials" },
  {
    label: "Pages",
    href: "#projects",
    children: [
      { label: "Shop", href: "#projects" },
      { label: "Cart", href: "#projects" },
      { label: "Wishlist", href: "#projects" },
      { label: "My account", href: "#quote" },
      { label: "Submenu example", href: "#features" },
      {
        label: "Dropdown menu",
        href: "#services",
        children: [
          { label: "Submenu 1", href: "#services" },
          { label: "Submenu 2", href: "#process" },
        ],
      },
    ],
  },
  { label: "Contact", href: "#quote" },
];

export const SEARCH_SUGGESTIONS = [
  { label: "Building Engineering", href: "#features" },
  { label: "Road Construction", href: "#services" },
  { label: "Latest Projects", href: "#projects" },
  { label: "How It Works", href: "#process" },
  { label: "Free Quote", href: "#quote" },
  { label: "Happy Customers", href: "#testimonials" },
];

export interface FeatureCard {
  id: string;
  title: string;
  image: string;
  description: string;
  href: string;
}

export const FEATURES: FeatureCard[] = [
  {
    id: "building-engineering",
    title: "Building Engineering",
    image: "/images/service-1.jpg",
    description:
      "A Building Engineer is recognised as being expert in the use of technology for the design, construction, assessment and maintenance of the built environment.",
    href: "#services",
  },
  {
    id: "safety-first",
    title: "Safety First",
    image: "/images/service-2.jpg",
    description:
      "Safety First explores the challenges at the heart of worksite protection and highlights rigorous standards to ensure worker and client safety across every build.",
    href: "#services",
  },
  {
    id: "road-construction",
    title: "Road Construction",
    image: "/images/service-3.jpg",
    description:
      "From asphalt paving and concrete foundations to drainage and soil stabilization, our crews deliver durable infrastructure engineered to stand the test of time.",
    href: "#services",
  },
];

export const ABOUT_CHECKLIST = [
  "Excellent engineering",
  "Modern & up to date",
  "Grade #1 materials",
  "Structures with long life",
];

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  href: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "building",
    title: "Building",
    icon: "/images/s1.png",
    description:
      "A building, or edifice, is a structure with a roof and walls standing.",
    href: "#quote",
  },
  {
    id: "road-construction",
    title: "Road Construction",
    icon: "/images/s2.png",
    description:
      "Road construction involves the use of asphalt, liquid asphalt, concrete, soil stabilization, rebar, paving and pavement recycling machines, and other road repair materials.",
    href: "#quote",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    icon: "/images/s3.png",
    description:
      "All are assigned responsibilities relate to the maintenance mode.",
    href: "#quote",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Agency / Bidding",
    description: "Ensure design documents are reviewed and permitted",
  },
  {
    number: "02",
    title: "Construction",
    description: "Helps to coordinate furnishings and move-in process",
  },
  {
    number: "03",
    title: "Project Execution",
    description: "Client directs move in of equipment, operations & staff",
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
  year: string;
  summary: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "riverview",
    title: "Riverview Green Building",
    category: "Commercial",
    image: "/images/personal_gift-1-600x600.jpg",
    location: "Austin, TX",
    year: "2025",
    summary:
      "LEED-inspired commercial tower blending natural daylighting, reinforced steel framing, and landscaped terraces along the riverfront.",
  },
  {
    id: "langham-hotel",
    title: "The Langham Hotel",
    category: "Hospitality",
    image: "/images/tick_tock-1-1-600x600.jpg",
    location: "Chicago, IL",
    year: "2025",
    summary:
      "Full structural upgrade and contemporary exterior facade restoration for a flagship luxury downtown hotel.",
  },
  {
    id: "villa-rustica",
    title: "Villa Rustica Renovation",
    category: "Renovation",
    image: "/images/portfolio7-1-600x600.jpg",
    location: "Santa Barbara, CA",
    year: "2024",
    summary:
      "Comprehensive interior and masonry modernization honoring historic proportions while integrating energy-efficient systems.",
  },
  {
    id: "land-rustica",
    title: "Land Rustica Renovation",
    category: "Residential",
    image: "/images/portfolio10-1-600x600.jpg",
    location: "Scottsdale, AZ",
    year: "2024",
    summary:
      "Custom estate expansion featuring outdoor structural pergolas, stone paving, and seismic foundation reinforcement.",
  },
  {
    id: "kitchen-living",
    title: "Kitchen And Living Room",
    category: "Interior Build",
    image: "/images/portfolio3-1-600x600.jpg",
    location: "Denver, CO",
    year: "2024",
    summary:
      "Open-concept structural remodel combining custom millwork, load-bearing beam concealment, and modern lighting.",
  },
  {
    id: "house-palms",
    title: "House Under The Palms",
    category: "Residential",
    image: "/images/portfolio6-1-600x600.jpg",
    location: "Miami, FL",
    year: "2025",
    summary:
      "Hurricane-rated coastal residence crafted with architectural concrete, impact glazing, and seamless indoor-outdoor living.",
  },
  {
    id: "green-house",
    title: "Green House",
    category: "Eco Building",
    image: "/images/portfolio9-1-600x600.jpg",
    location: "Portland, OR",
    year: "2024",
    summary:
      "Sustainable timber-framed pavilion engineered with passive ventilation and rainwater harvesting infrastructure.",
  },
  {
    id: "inside-renovation",
    title: "Inside renovation",
    category: "Renovation",
    image: "/images/portfolio2-1-600x600.jpg",
    location: "Seattle, WA",
    year: "2025",
    summary:
      "Turnkey commercial interior retrofit delivering acoustic ceilings, MEP upgrades, and durable architectural finishes.",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "richard-dowson",
    name: "Richard Dowson",
    role: "Property Owner",
    quote:
      "Great Experience!! Michael has made the whole process easy from the planning stage to the final plant going in. Steve & his crew did a great job. I felt like Lavish Gardens really listened to what I wanted, gave me ideas, and helped me decide how to make my backyard a place to relax and enjoy the view.",
    avatar: "/images/team1.jpg",
  },
  {
    id: "lisa-jordan",
    name: "Lisa Jordan",
    role: "Project Director, SPS",
    quote:
      "I just wanted to say thank you to all of you for being so fun to work with and being rock stars with the best attitudes EVER on this 16th floor build for SPS. It means a great deal to me that you all come to the table every week with smiles on your faces and ready to solve whatever issue.",
    avatar: "/images/team2.jpg",
  },
  {
    id: "michael-anderson",
    name: "Michael Anderson",
    role: "VP Development, Greiner",
    quote:
      "Greiner has been a critical partner to us on the redevelopment of West End Center Office Park. The team of project managers, supervisors, and their support teams can't be rivaled by any other contractor I have worked with over the past 15 years.",
    avatar: "/images/team3.jpg",
  },
];

export const CLIENT_LOGOS = [
  { name: "Construction Company", src: "/images/logo-4.png" },
  { name: "Architecture Firm", src: "/images/logo-5.png" },
  { name: "Giant Construction", src: "/images/logo-3.png" },
  { name: "Build Solutions", src: "/images/logo-1.png" },
  { name: "Construction Group", src: "/images/logo-2.png" },
];

export const QUOTE_DEPARTMENTS = [
  "Business Department",
  "Personal Department",
  "Support Department",
  "Others",
];
