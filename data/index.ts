import { Project, Stat, NavLink, Service } from "@/types";

export const navLinks: NavLink[] = [
  { label: "PROJECTS", href: "/projects" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "CONTACT", href: "/contact" },
];

export const stats: Stat[] = [
  { value: "150+", label: "Projects Completed" },
  { value: "15", label: "Years Experience" },
  { value: "20", label: "Cities Served" },
];

export const projects: Project[] = [
  {
    id: "kalyan-bunglows",
    title: "Kalyan Bunglows",
    location: "PALITANA, GUJARAT",
    year: "2023",
    category: "Residential",
    description:
      "Modern residential bungalow project showcasing contemporary architecture",
    fullDescription:
      "The Kalyan Bunglows project represents modern residential architecture with emphasis on functionality and aesthetic appeal. The design incorporates contemporary elements while maintaining comfort and luxury.",
    heroImage: "/projects/Kalyan-Bunglow/20250101_120337.jpg",
    images: [
      "/projects/Kalyan-Bunglow/20250101_120337.jpg",
      "/projects/Kalyan-Bunglow/20250101_120311.jpg",
      "/projects/Kalyan-Bunglow/20250101_121136.jpg",
      "/projects/Kalyan-Bunglow/20250101_120926.jpg",
      "/projects/Kalyan-Bunglow/20250101_120319.jpg",
      "/projects/Kalyan-Bunglow/20250101_120900.jpg",
      "/projects/Kalyan-Bunglow/20250101_120954.jpg",
      "/projects/Kalyan-Bunglow/20250101_120717.jpg",
      "/projects/Kalyan-Bunglow/20250101_120733.jpg",
      "/projects/Kalyan-Bunglow/20250101_120858.jpg",
      "/projects/Kalyan-Bunglow/20250101_121202.jpg",
      "/projects/Kalyan-Bunglow/20250101_121207.jpg",
    ],
    additionalDetails: [
      "Featuring spacious living areas with double-height ceilings",
      "Modern kitchen with premium appliances and finishes",
      "Landscaped gardens with outdoor entertainment areas",
      "Energy-efficient design with natural ventilation",
    ],
    specifications: {
      "Plot Area": "400 sq meters",
      "Built Area": "350 sq meters",
      Style: "Contemporary Modern",
      Bedrooms: "4",
      Completion: "2023",
    },
    aspectRatio: "video",
    featured: true,
  },
  {
    id: "shri-adinath-seva-trust",
    title: "Shri Adinath Seva Trust",
    location: "PALITANA, GUJARAT",
    year: "2022",
    category: "Institutional",
    description:
      "Trust building with traditional and modern architectural elements",
    fullDescription:
      "A public trust building that combines traditional architectural elements with modern amenities. The design focuses on creating a welcoming space for community service.",
    heroImage: "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Front.jpg",
    images: [
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Front.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Perspactive.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Side-View.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_INSIDE VIEW.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_INSIDE VIEW-2.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Front-night.jpg",
      "/projects/Upashay-Shree_ Adinath_Seva_Sadan/-_Perspactive-night.jpg",
    ],
    additionalDetails: [
      "Large community hall for public gatherings",
      "Modern office spaces for trust administration",
      "Traditional architectural elements in facade design",
      "Accessible design with elevator facilities",
    ],
    specifications: {
      "Built Area": "800 sq meters",
      Capacity: "500 people",
      Facilities: "Hall, Offices, Meeting Rooms",
      Parking: "50 vehicles",
    },
    aspectRatio: "portrait",
    featured: true,
  },
  {
    id: "commercial-palitana",
    title: "Commercial Palitana",
    location: "PALITANA, GUJARAT",
    year: "2023",
    category: "Commercial",
    description: "Modern commercial space with innovative design solutions",
    fullDescription:
      "A contemporary commercial project that combines functionality with modern aesthetics. The design focuses on creating an efficient and attractive business environment.",
    heroImage: "/projects/Commercial- Palitana/-_FRONT.jpg",
    images: [
      "/projects/Commercial- Palitana/-_FRONT.jpg",
      "/projects/Commercial- Palitana/-_PERSPACTIVE.jpg",
      "/projects/Commercial- Palitana/-_ENTRANCE-GATEVIEW.jpg",
      "/projects/Commercial- Palitana/-_PARKINGSIDE VIEW.jpg",
      "/projects/Commercial- Palitana/-_SIDEVIEW.jpg",
    ],
    additionalDetails: [
      "Modern facade design",
      "Efficient space utilization",
      "Premium finishes and materials",
      "Strategic location in Palitana",
    ],
    specifications: {
      "Built Area": "500 sq meters",
      Units: "Multiple retail spaces",
      Parking: "Dedicated parking area",
      Facilities: "Modern amenities",
    },
    aspectRatio: "video",
    featured: true,
  },
  {
    id: "momai-plywood-interior",
    title: "Momai Plywood & Interior",
    location: "PALITANA, GUJARAT",
    year: "2023",
    category: "Commercial",
    description: "Modern showroom and interior design space",
    fullDescription:
      "A state-of-the-art showroom designed to showcase plywood products and interior solutions. The space combines aesthetic display areas with functional design.",
    heroImage: "/projects/Momai_Plywood&Interior-Palitana/-_Front.jpg",
    images: [
      "/projects/Momai_Plywood&Interior-Palitana/-_Front.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Display-1.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Display-2.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Display-3.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Display-4.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Inside-1.jpg",
      "/projects/Momai_Plywood&Interior-Palitana/-_Inside-2.jpg",
    ],
    additionalDetails: [
      "Modern display systems",
      "Interactive product showcases",
      "Customer consultation areas",
      "Efficient space planning",
    ],
    specifications: {
      "Built Area": "300 sq meters",
      "Display Area": "200 sq meters",
      Storage: "100 sq meters",
      Facilities: "Display Areas, Consultation Room",
    },
    aspectRatio: "portrait",
    featured: true,
  },
  {
    id: "residence-palitana",
    title: "Residence Palitana",
    location: "PALITANA, GUJARAT",
    year: "2023",
    category: "Residential",
    description: "Contemporary residential project in Palitana",
    fullDescription:
      "A modern residential project that combines contemporary design with traditional elements. The architecture reflects the local culture while providing modern living spaces.",
    heroImage: "/projects/Residence-Palitana/-_front.jpg",
    images: [
      "/projects/Residence-Palitana/-_front.jpg",
      "/projects/Residence-Palitana/-_perspactive-1.jpg",
    ],
    additionalDetails: [
      "Contemporary facade design",
      "Spacious living areas",
      "Modern amenities",
      "Local architectural influences",
    ],
    specifications: {
      "Plot Area": "350 sq meters",
      "Built Area": "280 sq meters",
      Style: "Contemporary",
      Facilities: "Modern Living Spaces",
    },
    aspectRatio: "portrait",
    featured: true,
  },
  {
    id: "ahmedabad-residence",
    title: "Ahmedabad Residence",
    location: "AHMEDABAD, GUJARAT",
    year: "2023",
    category: "Residential",
    description: "Contemporary residential project in Ahmedabad",
    fullDescription:
      "A modern residential project that balances luxury with functionality. The design incorporates local architectural elements with contemporary living requirements.",
    heroImage: "/projects/Ahemdabad-Residence/1_FrontView.jpg",
    images: [
      "/projects/Ahemdabad-Residence/1_FrontView.jpg",
      "/projects/Ahemdabad-Residence/1_Perspactive View.jpg",
      "/projects/Ahemdabad-Residence/1_Perspactive View_Night.jpg",
      "/projects/Ahemdabad-Residence/1_Leftside View.jpg",
      "/projects/Ahemdabad-Residence/1_FrontView_Night.jpg",
      "/projects/Ahemdabad-Residence/1_Leftside View_Night.jpg",
    ],
    additionalDetails: [
      "Spacious living areas",
      "Modern amenities",
      "Sustainable design features",
      "Premium finishes",
    ],
    specifications: {
      "Plot Area": "300 sq meters",
      "Built Area": "250 sq meters",
      Bedrooms: "3",
      Style: "Contemporary",
    },
    aspectRatio: "video",
    featured: true,
  },
];

export const services: Service[] = [
  {
    title: "Architectural Design",
    description:
      "Complete architectural design from concept through construction documentation, ensuring every detail reflects purpose and precision.",
    icon: "drafting_compass",
  },
  {
    title: "Interior Design",
    description:
      "Thoughtfully curated interiors that seamlessly extend the architectural language into every living space.",
    icon: "design_services",
  },
  {
    title: "Urban Planning",
    description:
      "Master planning and urban design solutions that create cohesive, livable communities rooted in context.",
    icon: "location_city",
  },
  {
    title: "Renovation",
    description:
      "Sensitive renovation and adaptive reuse projects that breathe new life into existing structures while respecting their history.",
    icon: "construction",
  },
];

export const siteConfig = {
  name: "Vatsal Acharya Architects",
  description:
    "Designing timeless spaces with purpose and precision. An architecture practice rooted in essentialism, based in Ahmedabad, working globally.",
  url: "https://vatsalacharyaarchitects.com",
  email: "vatsalacharya82@gmail.com",
  phone: "",
  address: "Palitana, Gujarat, India",
  social: {
    linkedin: "#",
    instagram: "#",
    whatsapp: "#",
  },
};
