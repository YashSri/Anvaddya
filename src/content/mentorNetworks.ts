export interface MentorCompany {
  id: string;
  name: string;
  logo: string;
  alt: string;
  width?: number;
  height?: number;
  category?: string;
}

export interface MentorInstitution {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  alt: string;
  location: string;
  width?: number;
  height?: number;
}

export const COMPANY_MENTORS: MentorCompany[] = [
  // Row 1
  {
    id: "wipro",
    name: "Wipro",
    logo: "/logos/companies/wipro.svg",
    alt: "Wipro logo",
    category: "Technology Consulting",
  },
  {
    id: "adobe",
    name: "Adobe",
    logo: "/logos/companies/adobe.svg",
    alt: "Adobe logo",
    category: "Creative & Cloud Software",
  },
  {
    id: "google",
    name: "Google",
    logo: "/logos/companies/google.svg",
    alt: "Google logo",
    category: "Cloud & AI Research",
  },
  {
    id: "vivo",
    name: "Vivo",
    logo: "/logos/companies/vivo.svg",
    alt: "Vivo logo",
    category: "Mobile Systems & Imaging",
  },

  // Row 2 (Staggered offset)
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "/logos/companies/microsoft.svg",
    alt: "Microsoft logo",
    category: "Enterprise Systems & AI",
  },
  {
    id: "infosys",
    name: "Infosys",
    logo: "/logos/companies/infosys.svg",
    alt: "Infosys logo",
    category: "Global Tech Services",
  },
  {
    id: "nothing",
    name: "Nothing",
    logo: "/logos/companies/nothing.svg",
    alt: "Nothing logo",
    category: "Consumer Hardware & Design",
  },
  {
    id: "gsoc",
    name: "Google Summer of Code",
    logo: "/logos/companies/gsoc.svg",
    alt: "Google Summer of Code logo",
    category: "Open Source Fellowship",
  },
];

export const ACADEMIC_INSTITUTIONS: MentorInstitution[] = [
  {
    id: "iit-roorkee",
    name: "Indian Institute of Technology Roorkee",
    shortName: "IIT Roorkee",
    logo: "/logos/iit-roorkee.svg",
    alt: "IIT Roorkee official crest",
    location: "Roorkee, Uttarakhand",
  },
  {
    id: "symbiosis",
    name: "Symbiosis International University",
    shortName: "Symbiosis",
    logo: "/logos/symbiosis.png",
    alt: "Symbiosis International official emblem",
    location: "Pune, Maharashtra",
  },
  {
    id: "bhu",
    name: "Banaras Hindu University",
    shortName: "BHU",
    logo: "/logos/bhu.png",
    alt: "Banaras Hindu University emblem",
    location: "Varanasi, Uttar Pradesh",
  },
  {
    id: "du",
    name: "University of Delhi",
    shortName: "University of Delhi",
    logo: "/logos/du.png",
    alt: "University of Delhi seal",
    location: "New Delhi",
  },
  {
    id: "aktu",
    name: "Dr. A.P.J. Abdul Kalam Technical University",
    shortName: "AKTU Lucknow",
    logo: "/logos/aktu.png",
    alt: "AKTU official emblem",
    location: "Lucknow, Uttar Pradesh",
  },
  {
    id: "hbtu",
    name: "Harcourt Butler Technical University",
    shortName: "HBTU Kanpur",
    logo: "/logos/hbtu.png",
    alt: "HBTU Kanpur crest",
    location: "Kanpur, Uttar Pradesh",
  },
  {
    id: "bits-pilani",
    name: "Birla Institute of Technology and Science, Pilani",
    shortName: "BITS Pilani",
    logo: "/logos/bits-pilani.svg",
    alt: "BITS Pilani emblem",
    location: "Pilani, Rajasthan",
  },
  {
    id: "oxford",
    name: "University of Oxford",
    shortName: "University of Oxford",
    logo: "/logos/oxford.svg",
    alt: "University of Oxford coat of arms",
    location: "Oxford, United Kingdom",
  },
];
