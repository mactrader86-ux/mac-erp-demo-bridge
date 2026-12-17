import {
  Bot,
  BookOpenCheck,
  Code2,
  GraduationCap,
  IdCard,
  Landmark,
  MapPin,
  Megaphone,
  MessageSquareText,
  MonitorSmartphone,
  School,
  type LucideIcon,
} from "lucide-react";
import clientTestimonialPhoto from "@/assets/client-testimonial.jpg.asset.json";
import clientVarunYadavPhoto from "@/assets/client-varun-yadav.jpg.asset.json";
import clientAbrahamPhoto from "@/assets/client-abraham.jpg.asset.json";
import clientMissDeanPhoto from "@/assets/client-miss-dean.jpg.asset.json";

export const SITE = {
  name: "Mac ERP Technologies",
  domain: "www.macerptechnologies.com",
  url: "https://www.macerptechnologies.com",
  location: "Meerut, Uttar Pradesh, India",
  address: "F-149, First Floor, Ganga Plaza, Begum Bridge, Meerut, Uttar Pradesh, India",
  email: "macerptechnologies@gmail.com",
  phoneDisplay: "+91 91197 06848",
  phoneHref: "tel:+919119706848",
  whatsappNumber: "919119706848",
} as const;

export function whatsappUrl(text: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "education", label: "Education ERP" },
  { id: "ai", label: "AI & Messaging" },
  { id: "iot", label: "Hardware & IoT" },
  { id: "custom", label: "Custom Software" },
  { id: "web", label: "Web & Marketing" },
  { id: "internship", label: "Internships" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Solution = {
  title: string;
  short: string;
  category: Exclude<CategoryId, "all">;
  icon: LucideIcon;
  description: string;
  features: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    title: "School Management Software (School ERP)",
    short: "School ERP",
    category: "education",
    icon: School,
    description: "End-to-end automation for every department of your school.",
    features: [
      "Student admissions",
      "Fee management & online payments",
      "Automated report cards & marksheets",
      "Library and hostel management",
      "Parent-teacher mobile app",
    ],
  },
  {
    title: "College ERP System",
    short: "College ERP",
    category: "education",
    icon: GraduationCap,
    description: "Streamlined campus operations from enrolment to placement.",
    features: [
      "Semester & credit management",
      "Examination & grading portals",
      "Placement cell tracking",
      "Faculty payroll",
      "NAAC/NBA compliance reporting",
    ],
  },
  {
    title: "University ERP Solution",
    short: "University ERP",
    category: "education",
    icon: Landmark,
    description: "Enterprise-grade multi-campus management on one platform.",
    features: [
      "Affiliated college portal",
      "Online entrance exams",
      "Degree & transcript automation",
      "Research grant tracking",
      "Centralized analytics",
    ],
  },
  {
    title: "Bulk SMS & Messaging Gateway",
    short: "Bulk SMS & WhatsApp",
    category: "ai",
    icon: MessageSquareText,
    description: "High-speed, DLT-compliant messaging with WhatsApp Business API.",
    features: [
      "Transactional, promotional & OTP SMS APIs",
      "DLT-compliant delivery",
      "Automated WhatsApp notifications",
      "Fee, attendance & alert messages",
    ],
  },
  {
    title: "AI Automation & Smart Workflows",
    short: "AI Automation",
    category: "ai",
    icon: Bot,
    description: "Zero-touch workflows powered by n8n and custom AI integrations.",
    features: [
      "Intelligent inquiry chatbots",
      "Lead qualification via WhatsApp & web",
      "AI voice agents",
      "n8n workflow automation",
    ],
  },
  {
    title: "Custom Software Design & Development",
    short: "Custom Software",
    category: "custom",
    icon: Code2,
    description: "Software engineered around your unique business workflows.",
    features: [
      "Tailored web portals",
      "Desktop applications",
      "Cross-platform Android & iOS apps",
      "Built for enterprise scaling",
    ],
  },
  {
    title: "RFID Card Attendance System",
    short: "RFID Attendance",
    category: "iot",
    icon: IdCard,
    description: "Contactless, real-time attendance for students and staff.",
    features: [
      "Smart RFID cards",
      "Biometric readers",
      "Real-time attendance tracking",
      "Instant SMS/WhatsApp arrival & departure alerts",
    ],
  },
  {
    title: "GPS Tracking System",
    short: "GPS Tracking",
    category: "iot",
    icon: MapPin,
    description: "Live school bus and fleet tracking on web and mobile.",
    features: [
      "Geofencing alerts",
      "Route optimization",
      "Overspeed notifications",
      "Real-time ETA for parents & admins",
    ],
  },
  {
    title: "Website Development & Design",
    short: "Website Development",
    category: "web",
    icon: MonitorSmartphone,
    description: "Modern, fast websites designed to represent your brand.",
    features: [
      "Custom UI/UX design",
      "Mobile-responsive layouts",
      "Business & institution websites",
      "E-commerce stores",
      "Maintenance & updates",
    ],
  },
  {
    title: "Digital Marketing",
    short: "Digital Marketing",
    category: "web",
    icon: Megaphone,
    description: "Grow your reach and enquiries across search and social.",
    features: [
      "Search engine optimization (SEO)",
      "Social media marketing",
      "Google & Meta ad campaigns",
      "Content & branding",
      "Performance reports",
    ],
  },
  {
    title: "Internship Program for Students",
    short: "Student Internships",
    category: "internship",
    icon: BookOpenCheck,
    description: "Hands-on training on live projects for students who want real work experience.",
    features: [
      "Live ERP, AI and IoT projects",
      "One-to-one developer mentorship",
      "On-site in Meerut or remote",
      "Experience certificate on completion",
    ],
  },
];

export const SERVICE_NAMES = SOLUTIONS.map((s) => s.title);

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  organization: string;
  photo?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Mac Erp Technologies and I have been working together for half of a decade and got what I expect. It is great pleasure to say that the love the design and intuitive navigation, arrangement, and organization of my website. It is unique and exactly what I dreamt to have. In simple words, Mac Erp Technologies has done a spectacular job on my previous website within a short span and with its digital marketing, I am shining on the top pages of the search engine. In brief, it has a comprehensive understanding and passion to his work, loves what he does and it is a promise that if you will revamp your site to it, you will get a masterpiece for sure.",
    name: "Dr. S.V. Sharma",
    role: "Chairman",
    organization: "Vidya Bal Bhawan Sr. Sec. School, Mayur Vihar, Delhi",
    photo: clientTestimonialPhoto.url,
  },
  {
    quote:
      "Once done with extensive research and had interviews with several web development companies, I came to step into Mac Erp Technologies, the versatile, responsive, and economical web designing company. It has equipped with veteran and qualified staff that gives us confidence that our website has grabbed by the best hands. Having the trading website, it is imperative to taking care at the best place, especially when it comes to SEO. In brief, we can say we feel beyond happiness and satisfaction and recommended Mac Erp Technologies.",
    name: "Mr. Varun Yadav",
    role: "Chairman",
    organization: "Ghaziabad Public School",
    photo: clientVarunYadavPhoto.url,
  },
  {
    quote:
      "I highly recommended Mac Erp Technologies as it has the veteran, competent, and talented web designers. With their creativity and innovative skills, you can turn your new or existing website beyond your expectations. Mac Erp Technologies took on my point of view as well while designing my website. Moreover, I also opt its SEO and digital marketing services and in brief word, it is wordless. I can’t able to halting me more and would like to share that Mac Erp Technologies is a consummate problem solver. It always figured it out and conveyed on his promise and on my vision as well.  I’ m confident to write down that you will get a great satisfaction once got its services.",
    name: "Mrs. A. Abraham",
    role: "Principal",
    organization: "All Saint School",
    photo: clientAbrahamPhoto.url,
  },
  {
    quote:
      "I would and have already recommended Mac Erp Technologies to other businesses seeking to have the best web designing and the software development company. It is glad to say that Mac Erp Technologies went above and beyond in assisting me while creating my website to the fullest. It always behaved patiently when I told some amendments to do. In brief, as of now, it has helped me a lot in terms of designing and digital marketing and the website I am running is fabulous and of course meaningful. Hence, it is recommended to hire the services of Mac Erp Technologies if you expect perfect and worthwhile website for your business.",
    name: "Miss Dean",
    role: "Principal",
    organization: "St. Thomas English Medium School",
    photo: clientMissDeanPhoto.url,
  },
];
