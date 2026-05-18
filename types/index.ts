export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  description: string;
  fullDescription: string;
  heroImage: string;
  images: string[];
  additionalDetails: string[];
  specifications: Record<string, string>;
  aspectRatio: "video" | "portrait" | "square" | "wide";
  featured: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  vision: string;
}
