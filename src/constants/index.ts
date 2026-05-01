import { 
  Home, 
  Droplets, 
  Hammer, 
  Warehouse, 
  Layers, 
  Settings, 
  Briefcase, 
  Plane, 
  Compass,
  CheckCircle2,
  Users,
  Award,
  Clock
} from 'lucide-react';

export const COMPANY_NAME = "AG CHIDISON ROOFING SERVICES";
export const CAC_NUMBER = "BN: 3328854";
export const REGISTRATION_DATE = "5th May 2023";
export const PHONE_NUMBER = "+234 703 351 3397";
export const WHATSAPP_NUMBER = "2347033513397";
const WHATSAPP_MESSAGE = encodeURIComponent("Hello AG Chidison Roofing Services, I would like to inquire about your roofing and construction services.");
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    title: "Roofing Installation",
    description: "Expert installation of premium stone-coated metal, aluminium, and shingle roofing systems.",
    icon: Home,
  },
  {
    title: "Water Connector Systems",
    description: "Advanced gutter and drainage solutions to protect your structural integrity from water damage.",
    icon: Droplets,
  },
  {
    title: "Wood Work",
    description: "Precision roof skeleton construction and high-quality woodwork for durability.",
    icon: Hammer,
  },
  {
    title: "Parapet Pillars",
    description: "Architectural parapet and pillar solutions that add structural beauty and strength.",
    icon: Warehouse,
  },
  {
    title: "Aluminium Manufacturing",
    description: "Custom aluminium windows, doors, and long-span sheets manufactured to spec.",
    icon: Settings,
  },
  {
    title: "Skale & Fittings",
    description: "Complete roofing accessories, skale, and premium fittings for a perfect finish.",
    icon: Layers,
  },
  {
    title: "General Contracts",
    description: "Comprehensive construction management and building solutions for all project sizes.",
    icon: Briefcase,
  },
  {
    title: "Import & Export",
    description: "Sourcing and delivering high-quality general goods and building materials globally.",
    icon: Plane,
  },
];

export const STATS = [
  { label: "Projects Completed", value: "250+", icon: CheckCircle2 },
  { label: "Expert Team", value: "45+", icon: Users },
  { label: "Years Experience", value: "10+", icon: Award },
  { label: "Support Hours", value: "24/7", icon: Clock },
];

export const TESTIMONIALS = [
  {
    name: "Emeka Okoro",
    role: "Property Developer",
    content: "AG Chidison delivered beyond my expectations. The roofing quality on my estate project in Enugu is world-class.",
    rating: 5,
  },
  {
    name: "Sarah Adebayo",
    role: "Homeowner",
    content: "The water connector system they installed has completely solved my erosion problems. Professional and timely!",
    rating: 5,
  },
  {
    name: "Architect Ibrahim",
    role: "Construction Consultant",
    content: "Their attention to detail in aluminium works and parapet design is truly impressive. A reliable partner for any architect.",
    rating: 5,
  },
  {
    name: "Chief Chidi Amadi",
    role: "MD, Heritage Estates",
    content: "When it comes to Stone Coated roofing in the South East, nobody handles it better. Their team is fast and very professional.",
    rating: 5,
  },
  {
    name: "Blessing Ezenwa",
    role: "Business Owner",
    content: "They roofed my commercial plaza in Onitsha. The aesthetic appeal alone has attracted so many tenants. Truly a solid job!",
    rating: 5,
  },
  {
    name: "Arc. Tunde Balogun",
    role: "Urban Planner",
    content: "I have worked with many roofing firms, but AG Chidison's commitment to structural integrity is what keeps me coming back.",
    rating: 5,
  },
  {
    name: "Engr. Chibuike Eze",
    role: "Site Supervisor",
    content: "The wood work and roof carcass construction were perfectly aligned. They made the entire installation process seamless.",
    rating: 5,
  },
];

export const VIDEO_TESTIMONIALS = [
  {
    name: "Engr. David Chuku",
    role: "Project Manager, Zenith Heights",
    thumbnail: "https://images.unsplash.com/photo-1503387762-592dee58ca3e?auto=format&w=800&q=75",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    content: "The structural integrity of the roof AG Chidison installed is unmatched. Their precision in aluminium works really sets them apart."
  },
  {
    name: "Mrs. Ngozi Obi",
    role: "Residential Client",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&w=800&q=75",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    content: "I've recommended them to all my friends. My house looks like a mansion with that new stone-coated roof!"
  },
  {
    name: "Alhaji Musa Dikko",
    role: "Industrialist",
    thumbnail: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&w=800&q=75",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    content: "AG Chidison handled our factory roofing. Even with the heavy rains in Lagos, we haven't seen a single leak. Exceptional service."
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Durable Materials",
    description: "We use only the highest grade materials sourced from trusted manufacturers.",
  },
  {
    title: "Skilled Professionals",
    description: "Our team consists of certified experts with years of hands-on experience.",
  },
  {
    title: "Timely Delivery",
    description: "We respect your project timelines and deliver quality work within schedule.",
  },
  {
    title: "Affordable Pricing",
    description: "Premium service doesn't have to break the bank. Competitive rates for every budget.",
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: "2013",
    title: "The Genesis",
    description: "Our story began with a small group of expert roofers focused on high-quality aluminium works in South-East Nigeria."
  },
  {
    year: "2018",
    title: "Structural Expansion",
    description: "Successfully transitioned into full-scale structural solutions, integrating parapet pillars and modern water connector systems."
  },
  {
    year: "2021",
    title: "100+ Milestone",
    description: "Reached a major milestone of 100+ successfully completed residential and commercial projects across 5 states."
  },
  {
    year: "2023",
    title: "Official Registration",
    description: "Formally registered as AG Chidison Roofing Services (BN: 3328854), setting the stage for nationwide excellence."
  },
  {
    year: "2025",
    title: "Digital & Global",
    description: "Modernized our operations with international material sourcing and expanded into regional construction management."
  }
];
