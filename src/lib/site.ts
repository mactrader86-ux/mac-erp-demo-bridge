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

import schoolLogo0 from "@/assets/school-all-saint-jpg.asset.json";
import schoolLogo1 from "@/assets/school-army-jpg.asset.json";
import schoolLogo2 from "@/assets/school-army-png.asset.json";
import schoolLogo3 from "@/assets/school-ashoka-jpg.asset.json";
import schoolLogo4 from "@/assets/school-bds-jpg.asset.json";
import schoolLogo5 from "@/assets/school-dadhichi-png.asset.json";
import schoolLogo6 from "@/assets/school-ghaziabad-jpg.asset.json";
import schoolLogo7 from "@/assets/school-goodday-png.asset.json";
import schoolLogo8 from "@/assets/school-hines-jpg.asset.json";
import schoolLogo9 from "@/assets/school-jp-jpg.asset.json";
import schoolLogo10 from "@/assets/school-kgps-jpg.asset.json";
import schoolLogo11 from "@/assets/school-kps-jpg.asset.json";
import schoolLogo12 from "@/assets/school-krishna-jpg.asset.json";
import schoolLogo13 from "@/assets/school-lam-jpg.asset.json";
import schoolLogo14 from "@/assets/school-mahaveer-jpg.asset.json";
import schoolLogo15 from "@/assets/school-meerut-city-jpg.asset.json";
import schoolLogo16 from "@/assets/school-my-public-jpg.asset.json";
import schoolLogo17 from "@/assets/school-modern-png.asset.json";
import schoolLogo18 from "@/assets/school-monthigh-jpg.asset.json";
import schoolLogo19 from "@/assets/school-newst-marry-jpg.asset.json";
import schoolLogo20 from "@/assets/school-nkbr-jpg.asset.json";
import schoolLogo21 from "@/assets/school-nsps-jpg.asset.json";
import schoolLogo22 from "@/assets/school-oxford-png.asset.json";
import schoolLogo23 from "@/assets/school-rab-jpg.asset.json";
import schoolLogo24 from "@/assets/school-rd-jpg.asset.json";
import schoolLogo25 from "@/assets/school-rk-jpg.asset.json";
import schoolLogo26 from "@/assets/school-rudra-jpg.asset.json";
import schoolLogo27 from "@/assets/school-rishabh-png.asset.json";
import schoolLogo28 from "@/assets/school-samar-png.asset.json";
import schoolLogo29 from "@/assets/school-sdgirls-png.asset.json";
import schoolLogo30 from "@/assets/school-sk-jpg.asset.json";
import schoolLogo31 from "@/assets/school-stthomas-jpg.asset.json";
import schoolLogo32 from "@/assets/school-shaheed-jpg.asset.json";
import schoolLogo33 from "@/assets/school-sharpen-jpg.asset.json";
import schoolLogo34 from "@/assets/school-st-james-jpg.asset.json";
import schoolLogo35 from "@/assets/school-star-jpg.asset.json";
import schoolLogo36 from "@/assets/school-vanasthali-jpg.asset.json";
import schoolLogo37 from "@/assets/school-vidhan-jpg.asset.json";
import schoolLogo38 from "@/assets/school-vidyabal-png.asset.json";
import schoolLogo39 from "@/assets/school-vidyamayur-jpg.asset.json";
import schoolLogo40 from "@/assets/school-vidyadeep-jpg.asset.json";
import schoolLogo41 from "@/assets/school-doon-png.asset.json";
import schoolLogo42 from "@/assets/school-dps-jpg.asset.json";
import schoolLogo43 from "@/assets/school-dps-png.asset.json";
import schoolLogo44 from "@/assets/school-dron-jpg.asset.json";
import schoolLogo45 from "@/assets/school-gurukul-jpg.asset.json";
import schoolLogo46 from "@/assets/school-haritage-jpg.asset.json";
import schoolLogo47 from "@/assets/school-jph-school-jpeg.asset.json";
import schoolLogo48 from "@/assets/school-lakshaya-jpg.asset.json";
import schoolLogo49 from "@/assets/school-rogets-jpg.asset.json";
import schoolLogo50 from "@/assets/school-snow-jpg.asset.json";
import schoolLogo51 from "@/assets/school-stfrancis-jpg.asset.json";
import schoolLogo52 from "@/assets/school-stjames-png.asset.json";
import schoolLogo53 from "@/assets/school-svs-jpg.asset.json";
import schoolLogo54 from "@/assets/school-vidyasagar-jpg.asset.json";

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
    title: "Attendance with Geolocation",
    short: "Geolocation Attendance",
    category: "custom",
    icon: MapPin,
    description: "Location-based attendance to record where students and staff check in and out.",
    features: [
      "GPS location with attendance entries",
      "Location-based check-in & check-out",
      "Attendance records & reports",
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

export type SchoolClient = { name: string; logo: string; area?: string };

export const SCHOOL_CLIENTS: SchoolClient[] = [
  { name: "Mahaveer International School", logo: schoolLogo14.url, area: "Sardhna Road,Meerut,U.P" },
  { name: "Rishabh Academy", logo: schoolLogo27.url, area: "Meerut Cantt, U.P" },
  { name: "HI-NESS Public School", logo: schoolLogo8.url, area: "Meerut-Hapur Bypass,Meerut,U.P" },
  { name: "Sharpen Public School", logo: schoolLogo33.url, area: "Mawana Road, Meerut,U.P" },
  { name: "BDS Internatinal School", logo: schoolLogo4.url, area: "Shastri Nagar Garh Road, Meerut,U.P" },
  { name: "St. Thomas English Medium School", logo: schoolLogo31.url, area: "Chippi Tank, Meerut,U.P" },
  { name: "All Saint Public School", logo: schoolLogo0.url, area: "Bacha Park,Meerut,U.P" },
  { name: "S.K Academy School", logo: schoolLogo30.url, area: "Hapur Road,Meerut,U.P" },
  { name: "SVS Internatinal School", logo: schoolLogo53.url, area: "Mawana, Meerut,U.P" },
  { name: "Rudra International School", logo: schoolLogo26.url, area: "Mawana Road, Meerut,U.P" },
  { name: "Good Day Defence School", logo: schoolLogo7.url, area: "Hanuman Garh.Rajasthan" },
  { name: "Meerut City Public School", logo: schoolLogo15.url, area: "Madavpuram,Meerut,U.P" },
  { name: "Vidya Bal Bhawan Public School", logo: schoolLogo38.url, area: "Vasundhara,Ghaziabad,U.P" },
  { name: "Rogets Public School", logo: schoolLogo49.url, area: "New Ashok Nagar, New Delhi,U.P" },
  { name: "Vidya Bal Bhawan Sr.Sec. School", logo: schoolLogo39.url, area: "Mayur Vihar Phase-III,New Delhi." },
  { name: "Ghaziabad Public School", logo: schoolLogo6.url, area: "Nharu Nagar,Ghaziabad,U.P" },
  { name: "Vidhan Public School", logo: schoolLogo37.url, area: "Duhai, Ghaziabad,U.P" },
  { name: "NKBR Academy", logo: schoolLogo20.url, area: "Hapur Road, Meerut,U.P" },
  { name: "Vanasthali Public School", logo: schoolLogo36.url, area: "Lohya Nagar,Meerut,U.P" },
  { name: "MY Public School", logo: schoolLogo16.url, area: "Shastri Nagar,Meerut,U.P" },
  { name: "JPH SCHOOL", logo: schoolLogo47.url, area: "LALKHUAN GHAZIABAD" },
  { name: "kRISHNA Public School", logo: schoolLogo12.url, area: "Bypass Road, Meerut,U.P" },
  { name: "KP Public School", logo: schoolLogo11.url, area: "Killa Parsikshit Ghar,Meerut,U.P" },
  { name: "Ashoka Public School", logo: schoolLogo3.url, area: "Kankerkhera,Meerut,U.P" },
  { name: "Delhi Public School", logo: schoolLogo43.url, area: "Dehradun,U.K" },
  { name: "Doon Public School", logo: schoolLogo41.url, area: "Dehradun,U.K" },
  { name: "The Haritage Public School", logo: schoolLogo46.url, area: "Dehradun,U.K" },
  { name: "Army public school", logo: schoolLogo2.url, area: "Roorkee,U.K" },
  { name: "St. James Church School", logo: schoolLogo52.url, area: "Kanker khera, Meerut,U.P" },
  { name: "Lakshya Public School", logo: schoolLogo48.url, area: "Delhi Road, Bagpat,U.P" },
  { name: "Oxford International School", logo: schoolLogo22.url, area: "Ganga Nagar,Meerut,U.P" },
  { name: "Dron Public School", logo: schoolLogo44.url, area: "Sardhana,Meerut,U.P" },
  { name: "Army Public School", logo: schoolLogo1.url, area: "Roorkee" },
  { name: "Dadhichi Public School", logo: schoolLogo5.url, area: "Meerut" },
  { name: "JP Academy", logo: schoolLogo9.url, area: "Meerut" },
  { name: "KGPS", logo: schoolLogo10.url, area: "Hapur" },
  { name: "LAM", logo: schoolLogo13.url, area: "Meerut" },
  { name: "Modern Public School", logo: schoolLogo17.url, area: "Meerut" },
  { name: "Mont High", logo: schoolLogo18.url, area: "Meerut" },
  { name: "New St. Mary’s", logo: schoolLogo19.url, area: "Meerut" },
  { name: "NS Public School", logo: schoolLogo21.url, area: "Bagpat" },
  { name: "RAB Inter College", logo: schoolLogo23.url, area: "Meerut" },
  { name: "R.D. International School", logo: schoolLogo24.url, area: "Meerut" },
  { name: "RK", logo: schoolLogo25.url, area: "Meerut" },
  { name: "Samar", logo: schoolLogo28.url, area: "Meerut" },
  { name: "SD Girls", logo: schoolLogo29.url, area: "Meerut" },
  { name: "Shaheed", logo: schoolLogo32.url, area: "Meerut" },
  { name: "St. James School", logo: schoolLogo34.url, area: "Meerut" },
  { name: "Star Al-Falah Public School", logo: schoolLogo35.url, area: "Meerut" },
  { name: "Vidya Deep Global School", logo: schoolLogo40.url, area: "Mawana" },
  { name: "Delhi Public School", logo: schoolLogo42.url, area: "Bagpat" },
  { name: "Gurukul International School", logo: schoolLogo45.url, area: "Bagpat" },
  { name: "Snow White Public School", logo: schoolLogo50.url, area: "Roorkee" },
  { name: "St. Francis", logo: schoolLogo51.url, area: "Roorkee" },
  { name: "Vidyasagar School", logo: schoolLogo54.url, area: "Roorkee" },
];
