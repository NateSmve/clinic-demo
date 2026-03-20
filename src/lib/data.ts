export interface Provider {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  gradient: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const providers: Provider[] = [
  {
    id: "1",
    slug: "dr-chen",
    name: "Dr. Sarah Chen",
    title: "MD, FACP",
    specialty: "Internal Medicine",
    bio: "[PLACEHOLDER] Board-certified internist with a focus on preventive care and chronic disease management. Committed to building lasting patient relationships.",
    gradient: "from-teal-800 via-emerald-900 to-green-950",
  },
  {
    id: "2",
    slug: "dr-martinez",
    name: "Dr. James Martinez",
    title: "DO",
    specialty: "Family Medicine",
    bio: "[PLACEHOLDER] Family medicine physician providing comprehensive care for patients of all ages. Special interest in sports medicine and wellness.",
    gradient: "from-blue-800 via-indigo-900 to-slate-950",
  },
  {
    id: "3",
    slug: "dr-patel",
    name: "Dr. Anita Patel",
    title: "MD",
    specialty: "Pediatrics",
    bio: "[PLACEHOLDER] Pediatrician dedicated to helping children thrive from newborn through adolescence. Emphasis on developmental milestones and family-centered care.",
    gradient: "from-violet-800 via-purple-900 to-indigo-950",
  },
  {
    id: "4",
    slug: "pa-nguyen",
    name: "Lisa Nguyen",
    title: "PA-C",
    specialty: "Primary Care",
    bio: "[PLACEHOLDER] Physician assistant specializing in primary care with expertise in women's health and preventive screenings.",
    gradient: "from-rose-800 via-pink-900 to-red-950",
  },
];

export const services: Service[] = [
  {
    id: "1",
    title: "Primary Care",
    description: "Comprehensive health assessments, chronic disease management, medication review, and preventive screenings for adults.",
    icon: "🩺",
  },
  {
    id: "2",
    title: "Pediatrics",
    description: "Well-child visits, immunizations, developmental assessments, and acute illness care for children and adolescents.",
    icon: "👶",
  },
  {
    id: "3",
    title: "Preventive Health",
    description: "Annual physicals, health risk assessments, cancer screenings, and vaccination programs to keep you healthy.",
    icon: "🛡️",
  },
  {
    id: "4",
    title: "Women's Health",
    description: "Reproductive health, prenatal care, contraception counseling, and menopause management.",
    icon: "💜",
  },
  {
    id: "5",
    title: "Chronic Disease Management",
    description: "Ongoing care for diabetes, hypertension, asthma, heart disease, and other chronic conditions.",
    icon: "📋",
  },
  {
    id: "6",
    title: "Mental Health",
    description: "Depression and anxiety screening, stress management counseling, and referral coordination for behavioral health.",
    icon: "🧠",
  },
];

export const patientResources = [
  {
    title: "New Patient Information",
    description: "What to bring to your first visit, insurance accepted, and how to prepare.",
  },
  {
    title: "Patient Portal",
    description: "[PLACEHOLDER] Secure online access to your medical records, lab results, and appointment scheduling.",
  },
  {
    title: "Insurance & Billing",
    description: "We accept most major insurance plans. Contact us with billing questions.",
  },
  {
    title: "FAQs",
    description: "Answers to commonly asked questions about our practice, hours, and policies.",
  },
];

export function getProvider(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}
