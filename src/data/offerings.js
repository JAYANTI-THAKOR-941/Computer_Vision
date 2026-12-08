import { Monitor, Smartphone, ShieldCheck, Cloud, BrainCircuit, Network, Building2, Globe2 } from "lucide-react";

export const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites built to deliver exceptional digital experiences.",
    path: "/services/web-development"
  },
  {
    number: "02",
    icon: Smartphone,
    title: "App Development",
    description:
      "Intuitive and scalable mobile applications that connect your business with customers.",
    path: "/services/app-development"
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Protect your business with security assessments, risk management and secure technology solutions.",
    path: "/services/cyber-security"
  },
  {
    number: "04",
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Flexible and scalable cloud infrastructure designed for business continuity and growth.",
    path: "/services/cloud-solutions"
  },
  {
    number: "05",
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Intelligent automation and AI-powered applications that simplify complex business processes.",
    path: "/services/ai-automation"
  },
  {
    number: "06",
    icon: Network,
    title: "IT Infrastructure",
    description:
      "Reliable networking, server management and technology infrastructure for modern enterprises.",
    path: "/services/it-infrastructure"
  }
];

export const solutions = [
  {
    title: "Enterprise Software",
    category: "BUSINESS TECHNOLOGY",
    description:
      "Custom software designed to streamline operations and improve business productivity.",
    image: "/images/home/enterprise.jpg",
    icon: Building2
  },
  {
    title: "Digital Transformation",
    category: "DIGITAL INNOVATION",
    description:
      "Modernize your business with intelligent technology and connected digital experiences.",
    image: "/images/home/transformation.jpg",
    icon: Globe2
  },
  {
    title: "Secure Infrastructure",
    category: "SECURITY & NETWORKING",
    description:
      "Build a reliable technology foundation with secure and scalable infrastructure.",
    image: "/images/home/infrastructure.jpg",
    icon: ShieldCheck
  }
];
