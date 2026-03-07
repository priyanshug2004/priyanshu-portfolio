
export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  image: string;
  description?: string;
  caseStudy?: {
    subtitle: string;
    overview: {
      description: string[];
      image: string;
      tags: string[];
    };
    problem: string | string[];
    goal: string[];
    role: string[];
    strategy: string | string[];
    processImage?: string;
    processVideo?: string;
    stats?: { value: string; label: string };
    designSystem: {
      colors: { hex: string; name: string; description: string }[];
      typography: { font: string; description: string };
    };
    deliverables: {
      tabs: { name: string; images: string[] }[];
    };
  }
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface BehanceProject {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  tag?: string;
}
