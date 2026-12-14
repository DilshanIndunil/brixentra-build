export const BRAND = {
  name: "BRIXENTRA",
  groupName: "Brixentra Group",
  tagline:
    "Brixentra Group delivers reliable construction solutions through thoughtful planning, quality craftsmanship, and a commitment to building lasting value.",
  email: "hello@brixentragroup.com",
  phone: "+1 (512) 555-0148",
  phoneHref: "tel:+15125550148",
  address: "1200 Congress Avenue, Austin, TX 78701, USA",
  addressLong: "1200 Congress Avenue, Austin, TX 78701, United States",
  hours: "Mon–Fri: 8:00 AM–6:00 PM · Sat: 9:00 AM–2:00 PM · Sun: Closed",
  copyright: "© 2026 BRIXENTRA GROUP. ALL RIGHTS RESERVED.",
  instagramUrl: "https://instagram.com",
  linkedinUrl: "https://linkedin.com",
  facebookUrl: "https://facebook.com",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SITE_IMAGES = {
  homeHero: "/images/ref/uJSXCzwiWinGWq7yovuGBFURU0.jpg",
  heroAvatars: [
    "/images/ref/8P1RRUqMrbxnhiWDZzOkTjZVas.jpg",
    "/images/ref/3ntwQwgtiLqHDUvvn2vGb0v8.jpg",
    "/images/ref/aBihlp9XYnDpAWBj58NDRcLuY.jpg",
  ],
  homeWhoWeAre: "/images/ref/6MEOnG9VS3qgqtuw3QtnXy9sO4.jpg",
  homeCta: "/images/ref/qElFyOKTieGH35qh5zDTIWSA98.jpg",
  aboutHero: "/images/ref/uBBAplfPyIWicTCsVvWg7UU.jpg",
  aboutStory: "/images/ref/R7kvoqOipdsr7PorHeZFAkdVjuM.jpg",
  aboutCta: "/images/ref/wWDtPC63MIHP9koKCG8dNVxY4.jpg",
  servicesHero: "/images/ref/hQnMD6CMLQhXiMc3FGSu3YdvZj4.jpg",
  servicesCta: "/images/ref/uJSXCzwiWinGWq7yovuGBFURU0.jpg",
  projectsHero: "/images/ref/IM7jiTjliPGTKAV1Zx6XmgHmAgY.jpg",
  projectsCta: "/images/ref/qElFyOKTieGH35qh5zDTIWSA98.jpg",
  blogHero: "/images/ref/uXBHd12AQPTMzIadvDo16IMSzfI.jpg",
  blogCta: "/images/ref/deb0PhqemIeL4MBzHNJnUqYGHmQ.jpg",
  contactHero: "/images/ref/wWDtPC63MIHP9koKCG8dNVxY4.jpg",
  contactCta: "/images/ref/uBBAplfPyIWicTCsVvWg7UU.jpg",
  notFoundHero: "/images/ref/edytrbzVk9ZKXnoOTN1TRrUFH0U.jpg",
};

export const HOME_STATS = [
  { label: "YEARS OF EXPERIENCE", value: "15+" },
  { label: "PROJECTS COMPLETED", value: "250+" },
  { label: "CLIENT SATISFACTION", value: "98%" },
  { label: "SKILLED PROFESSIONALS", value: "35+" },
];

export const ABOUT_STATS = [
  { label: "YEARS OF EXPERIENCE", value: "15+" },
  { label: "PROJECTS COMPLETED", value: "250+" },
  { label: "INDUSTRY PROFESSIONALS", value: "35+" },
  { label: "CLIENT SATISFACTION", value: "98%" },
];

export const HOME_VALUES = [
  {
    number: "01",
    title: "Quality Without Compromise",
    body: "We maintain high standards throughout every stage of construction.",
  },
  {
    number: "02",
    title: "Integrity in Every Step",
    body: "We believe in honest communication, transparency, and responsible decisions.",
  },
  {
    number: "03",
    title: "Innovation That Matters",
    body: "We embrace smarter methods and modern solutions to improve project outcomes.",
  },
  {
    number: "04",
    title: "People First",
    body: "We build lasting relationships through respect, collaboration, and reliability.",
  },
];

export interface ProjectItem {
  id: string;
  category: "Residential" | "Commercial";
  meta: string;
  title: string;
  description: string;
  image: string;
  year: string;
  area: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "the-oak-residence",
    category: "Residential",
    meta: "RESIDENTIAL CONSTRUCTION | AUSTIN, TEXAS",
    title: "The Oak Residence",
    description:
      "A contemporary family residence designed around natural light, functional living spaces, and modern architectural details.",
    image: "/images/ref/wWDtPC63MIHP9koKCG8dNVxY4.jpg",
    year: "2025",
    area: "4,800 sq ft",
  },
  {
    id: "meridian-business-center",
    category: "Commercial",
    meta: "COMMERCIAL CONSTRUCTION | DALLAS, TEXAS",
    title: "Meridian Business Center",
    description:
      "A modern commercial development combining professional workspaces, practical layouts, and clean architectural design.",
    image: "/images/ref/deb0PhqemIeL4MBzHNJnUqYGHmQ.jpg",
    year: "2025",
    area: "32,500 sq ft",
  },
  {
    id: "westbrook-villa",
    category: "Residential",
    meta: "RESIDENTIAL CONSTRUCTION | HOUSTON, TEXAS",
    title: "Westbrook Villa",
    description:
      "A refined residential project featuring open living areas, quality materials, and carefully considered details.",
    image: "/images/ref/qElFyOKTieGH35qh5zDTIWSA98.jpg",
    year: "2026",
    area: "6,200 sq ft",
  },
  {
    id: "northline-office-complex",
    category: "Commercial",
    meta: "COMMERCIAL CONSTRUCTION | DENVER, COLORADO",
    title: "Northline Office Complex",
    description:
      "A thoughtfully planned office development focused on functionality, durability, and contemporary design.",
    image: "/images/ref/Z44F7Xnr8een7FXtCerFZT0CqM.jpg",
    year: "2026",
    area: "48,000 sq ft",
  },
];

export const HOME_APPROACH = [
  {
    number: "01",
    title: "Discover",
    body: "We listen to your ideas, understand your requirements, and define the project’s goals.",
  },
  {
    number: "02",
    title: "Plan",
    body: "Our team develops a clear strategy covering design, resources, timelines, and budget expectations.",
  },
  {
    number: "03",
    title: "Build",
    body: "We bring the plan to life through skilled execution, quality materials, and consistent project coordination.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "We complete the final checks, review every detail, and prepare your project for handover.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Brixentra Group made our construction journey straightforward. Their communication, attention to detail, and commitment to quality made a real difference.",
    author: "MICHAEL ANDERSON",
    role: "RESIDENTIAL CLIENT",
  },
  {
    quote:
      "The team handled our commercial project with professionalism and a clear understanding of our requirements. We appreciated their organized approach from beginning to end.",
    author: "SARAH MITCHELL",
    role: "BUSINESS OWNER",
  },
  {
    quote:
      "From planning to completion, the entire process felt well-managed. The team was responsive, reliable, and focused on delivering excellent work.",
    author: "DANIEL CARTER",
    role: "PROPERTY DEVELOPER",
  },
];

export const ABOUT_APPROACH = [
  {
    number: "01",
    title: "Understand",
    body: "We take time to understand your vision, expectations, and project requirements.",
  },
  {
    number: "02",
    title: "Strategize",
    body: "We create a practical roadmap that aligns design, resources, timelines, and budget.",
  },
  {
    number: "03",
    title: "Execute",
    body: "Our experienced team manages construction with attention to quality, safety, and detail.",
  },
  {
    number: "04",
    title: "Complete",
    body: "We review the finished work, address final details, and deliver with confidence.",
  },
];

export const ABOUT_EXPERTISE = [
  {
    number: "01",
    title: "Construction Management",
    body: "Organized coordination and oversight to keep projects on track.",
  },
  {
    number: "02",
    title: "Design & Planning",
    body: "Thoughtful planning that transforms concepts into buildable solutions.",
  },
  {
    number: "03",
    title: "Quality Construction",
    body: "Reliable workmanship and carefully selected materials.",
  },
  {
    number: "04",
    title: "Renovation & Development",
    body: "Modern improvements that add functionality and long-term value.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "James Anderson",
    role: "FOUNDER & CHIEF EXECUTIVE OFFICER",
    image: "/images/ref/8P1RRUqMrbxnhiWDZzOkTjZVas.jpg",
  },
  {
    name: "Robert Mitchell",
    role: "HEAD OF CONSTRUCTION",
    image: "/images/ref/aBihlp9XYnDpAWBj58NDRcLuY.jpg",
  },
  {
    name: "Emily Carter",
    role: "DESIGN & PLANNING DIRECTOR",
    image: "/images/ref/3ntwQwgtiLqHDUvvn2vGb0v8.jpg",
  },
  {
    name: "Daniel Wilson",
    role: "PROJECT MANAGER",
    image: "/images/ref/nadS3XBPJ7QP9i1yI2gKFXehL8.jpg",
  },
];

export const CONTACT_CARDS = [
  {
    label: "VISIT OUR OFFICE",
    value: BRAND.addressLong,
    href: undefined,
  },
  {
    label: "GIVE US A CALL",
    value: BRAND.phone,
    href: BRAND.phoneHref,
  },
  {
    label: "SEND US AN EMAIL",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
  },
  {
    label: "BUSINESS HOURS",
    value: BRAND.hours,
    href: undefined,
  },
];
