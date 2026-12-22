export interface SmileCase {
  id: "veneers" | "invisalign" | "whitening";
  serviceId: string;
  label: string;
  treatmentTime: string;
  clinicalSpec: string;
  doctorId: string;
  doctorName: string;
  patientFirstName: string;
  neighborhood: string;
  shadeShift: string;
  notes: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  imageAlt: string;
}

export interface DentalService {
  id: string;
  index: string;
  title: string;
  startingPrice: string;
  duration: string;
  summary: string;
  details: string;
  protocol: string[];
  idealFor: string;
}

export interface Specialist {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialty: string;
  education: string;
  bio: string;
  quote: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PatientReview {
  id: string;
  name: string;
  neighborhood: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
}

export interface BookingSelection {
  serviceId?: string;
  doctorId?: string;
}

export const CLINIC_INFO = {
  name: "Vela Dental Studio",
  shortName: "VELA",
  street: "1704 South Congress Ave, Suite 210",
  cityStateZip: "Austin, TX 78704",
  fullAddress: "1704 South Congress Ave, Suite 210, Austin, TX 78704",
  phone: "(512) 555-0194",
  phoneHref: "tel:+15125550194",
  email: "concierge@veladental.studio",
  ratingLabel: "4.9/5 from 340+ Austin patients",
  hours: [
    { days: "Mon – Thu", time: "8:00 AM – 5:30 PM" },
    { days: "Friday", time: "8:00 AM – 2:00 PM" },
    { days: "Sat – Sun", time: "Private Cases Only" },
  ],
};

export const HERO_MEDIA = {
  studioUrl: "/images/hero/hero-studio.jpg",
  studioAlt:
    "Warm sunlit architectural lounge at Vela Dental Studio with travertine stone, pale oak, and soft linen seating",
  portraitUrl: "/images/hero/hero-portrait.jpg",
  portraitAlt:
    "Sunlit portrait of a smiling Vela Dental Studio patient in warm natural daylight",
};

export const ABOUT_MEDIA = {
  studioUrl:
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
  studioAlt:
    "Calm modern consultation room designed with natural light and quiet architectural finishes",
};

export const SMILE_CASES: SmileCase[] = [
  {
    id: "veneers",
    serviceId: "porcelain-veneers",
    label: "Porcelain Veneers",
    treatmentTime: "2 Visits · 14 Days",
    clinicalSpec: "8 Ultra-Thin 0.3mm Feldspathic Units",
    doctorId: "dr-vance",
    doctorName: "Dr. Elena Vance, DDS",
    patientFirstName: "Claire M.",
    neighborhood: "Clarksville, Austin",
    shadeShift: "VITA A2 → Natural BL4",
    notes:
      "Designed to close a subtle midline gap and refine mildly worn incisal edges without sacrificing healthy enamel. Hand-layered ceramic translucency preserves organic edge texture so the finished smile reads effortlessly natural in Texas daylight.",
    beforeImageUrl: "/images/gallery/veneers-before.jpg",
    afterImageUrl: "/images/gallery/veneers-after.jpg",
    imageAlt:
      "Warm close-up studio portrait comparing pre-veneer enamel wear and spacing with completed porcelain veneers",
  },
  {
    id: "invisalign",
    serviceId: "invisalign",
    label: "Invisalign",
    treatmentTime: "22 Weeks · 4 Studio Visits",
    clinicalSpec: "3D iTero Digital Arch Expansion + Edge Refinement",
    doctorId: "dr-mercer",
    doctorName: "Dr. Julian Mercer, DMD",
    patientFirstName: "Daniel R.",
    neighborhood: "Zilker, Austin",
    shadeShift: "Balanced Arch · Minimal IPR",
    notes:
      "Focused on widening the buccal corridor and resolving upper lateral incisor crowding using precision staged clear aligners. Finished with micro-enameloplasty and complimentary overnight retainer sculpting for long-term stability.",
    beforeImageUrl: "/images/gallery/invisalign-before.jpg",
    afterImageUrl: "/images/gallery/invisalign-after.jpg",
    imageAlt:
      "Warm close-up studio portrait comparing anterior tooth crowding with aligned post-Invisalign smile",
  },
  {
    id: "whitening",
    serviceId: "laser-whitening",
    label: "Laser Whitening",
    treatmentTime: "Single Visit · 75 Minutes",
    clinicalSpec: "Cold-Laser Activation + Nano-Hydroxyapatite Seal",
    doctorId: "dr-vance",
    doctorName: "Dr. Elena Vance, DDS",
    patientFirstName: "Rachel T.",
    neighborhood: "Travis Heights, Austin",
    shadeShift: "VITA A3.5 → Luminous B1",
    notes:
      "Three gentle 15-minute passes under low-heat optical activation lifted years of espresso and tea staining by four natural shades. Sealed immediately with nano-hydroxyapatite serum for zero post-visit sensitivity.",
    beforeImageUrl: "/images/gallery/whitening-before.jpg",
    afterImageUrl: "/images/gallery/whitening-after.jpg",
    imageAlt:
      "Warm close-up studio portrait comparing stained ivory enamel with luminous laser-whitened teeth",
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "porcelain-veneers",
    index: "01",
    title: "Bespoke Porcelain Veneers",
    startingPrice: "From $2,150 / tooth",
    duration: "2 visits · 90 min each",
    summary:
      "Hand-layered, ultra-thin feldspathic porcelain crafted in partnership with master ceramists to match your facial proportions and lip dynamics.",
    details:
      "Every veneer case begins with facial photography, digital wax-up modeling, and a wearable trial smile you can test-drive for seven days before final ceramics are fabricated. We prioritize minimal-prep techniques that honor your natural tooth structure.",
    protocol: [
      "Comprehensive facial-driven smile analysis & 3D intraoral scan",
      "Wearable composite trial smile to preview shape and length in real light",
      "Custom shade-matching directly alongside our master dental ceramist",
      "Biocompatible bonding with complimentary nightguard protection",
    ],
    idealFor:
      "Patients seeking subtle refinement of color, worn edges, spacing, or asymmetry with lifelike translucency.",
  },
  {
    id: "invisalign",
    index: "02",
    title: "Invisalign® Boutique Clear Aligners",
    startingPrice: "From $4,800 complete",
    duration: "45 min scan · 5–8 months",
    summary:
      "Discreet, architecture-led clear aligner therapy planned around broader smile balance, airway support, and effortless daily wear.",
    details:
      "Rather than moving teeth solely to look straight on a screen, Dr. Mercer maps every movement relative to your cheek support, jaw comfort, and gum contours. Most Austin professionals complete active alignment with only four unhurried studio check-ins.",
    protocol: [
      "Radiation-free iTero 5D optical scan and digital outcome simulation",
      "Bespoke low-profile attachments matched to your natural enamel",
      "Mid-course digital refinements included at no additional fee",
      "Dual sets of custom Vivera retainers and whitening touch-up gel",
    ],
    idealFor:
      "Adults desiring wider, balanced smiles, crowding correction, or pre-veneer alignment without metal brackets.",
  },
  {
    id: "laser-whitening",
    index: "03",
    title: "Studio Laser Whitening & Mineral Seal",
    startingPrice: "$650 complete",
    duration: "Single visit · 75 min",
    summary:
      "Sensitivity-conscious cold-laser brightening that lifts intrinsic staining up to four shades while remineralizing surface enamel.",
    details:
      "Performed inside our quiet sunlit suites with botanical lip balm, weighted linen throws, and noise-cancelling audio. A pH-balanced whitening gel paired with nano-hydroxyapatite leaves enamel calm, glossy, and naturally luminous — never chalky.",
    protocol: [
      "Pre-treatment shade documentation and enamel sensitivity screening",
      "Three calm 15-minute cold-laser brightening intervals",
      "Nano-hydroxyapatite remineralizing glaze to lock in comfort",
      "Custom take-home maintenance tray for effortless upkeep",
    ],
    idealFor:
      "Immediate brightness before weddings, press events, portraits, or refreshing natural enamel tone.",
  },
  {
    id: "composite-bonding",
    index: "04",
    title: "Biomimetic Composite Bonding",
    startingPrice: "From $550 / tooth",
    duration: "Single visit · 60–90 min",
    summary:
      "Additive, no-drill artistry using micro-hybrid Japanese resins to seamlessly close minor gaps, repair chips, and balance incisal edges.",
    details:
      "When porcelain is more than a tooth needs, freehand layered resin offers an exceptionally conservative alternative. Each restoration is sculpted to mimic natural dentin opacity and enamel luster in a single relaxed appointment.",
    protocol: [
      "Zero anesthesia or drilling required in most conservative cases",
      "Multi-opacity resin layering matched to adjacent tooth anatomy",
      "High-gloss micro-diamond polishing for lasting stain resistance",
      "Simple one-week polish check to verify bite and edge comfort",
    ],
    idealFor:
      "Small chips, narrow lateral teeth, edge wear, or closing subtle midline gaps in one afternoon.",
  },
  {
    id: "full-mouth-rehab",
    index: "05",
    title: "Full-Mouth Aesthetic Rehabilitation",
    startingPrice: "From $16,500 tailored plan",
    duration: "3–4 visits · Custom timeline",
    summary:
      "Comprehensive restorative dentistry uniting TMJ comfort, bite stability, and refined ceramic aesthetics for worn or aging smiles.",
    details:
      "Guided by Kois Center functional principles, we rebuild vertical dimension, harmonize gum architecture, and replace failing metal restorations with metal-free E.max and zirconia ceramics. Phased transparently so every step feels calm and predictable.",
    protocol: [
      "Full functional bite analysis, CBCT imaging, and joint comfort exam",
      "Phased digital mock-up and transparent written investment schedule",
      "Precision provisional restorations to confirm speech and comfort",
      "Dedicated concierge coordination and lifetime maintenance planning",
    ],
    idealFor:
      "Patients with grinding wear, bite discomfort, multiple legacy crowns, or extensive restorative goals.",
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: "dr-vance",
    name: "Dr. Elena Vance, DDS",
    credentials: "DDS, AAACD · Kois Graduate",
    role: "Founder & Cosmetic Restorative Lead",
    specialty: "Minimal-Prep Porcelain Veneers & Ceramic Artistry",
    education: "UT Health San Antonio · University of Texas at Austin",
    bio: "With fourteen years dedicated exclusively to aesthetic and restorative dentistry, Dr. Vance approaches every smile with the eye of a minimalist architect — preserving natural enamel while refining light, symmetry, and proportion.",
    quote:
      "The finest cosmetic work should never announce itself. Friends should simply notice how rested and confident you look.",
    imageUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Portrait of Dr. Elena Vance, Founder of Vela Dental Studio",
  },
  {
    id: "dr-mercer",
    name: "Dr. Julian Mercer, DMD",
    credentials: "DMD, MS · Fellow, ICOI",
    role: "Partner, Alignment & Prosthetic Architecture",
    specialty: "Facial-Driven Invisalign® & Full-Mouth Rehabilitation",
    education: "University of Pennsylvania School of Dental Medicine",
    bio: "Trained in prosthodontics and digital orthodontics, Dr. Mercer blends engineering precision with an unhurried chairside manner. His cases focus on comfortable bite alignment, long-term structural health, and natural smile framing.",
    quote:
      "When function and proportion are resolved quietly beneath the surface, beauty lasts decades instead of years.",
    imageUrl:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Portrait of Dr. Julian Mercer, Partner at Vela Dental Studio",
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    name: "Claire Holloway",
    neighborhood: "Clarksville, Austin",
    treatment: "Porcelain Veneers",
    rating: 5,
    date: "November 2026",
    quote:
      "I put off veneers for five years because I dreaded looking overly white or artificial. Dr. Vance let me wear a trial smile for a week, adjusted two subtle edges, and delivered teeth that look completely natural in every photo.",
  },
  {
    id: "rev-2",
    name: "Marcus Trevino",
    neighborhood: "Travis Heights, Austin",
    treatment: "Invisalign® Clear Aligners",
    rating: 5,
    date: "October 2026",
    quote:
      "From the calm cedar-and-linen reception off South Congress to the four quick digital check-ins, nothing here feels like a dental clinic. My bite feels genuinely balanced for the first time in my adult life.",
  },
  {
    id: "rev-3",
    name: "Hannah Lindqvist",
    neighborhood: "Zilker, Austin",
    treatment: "Laser Whitening",
    rating: 5,
    date: "September 2026",
    quote:
      "Sensitive teeth have always made whitening miserable for me. Vela's mineral seal left zero zingers afterward, and the shade shift looked soft and sunlit right in time for our wedding weekend.",
  },
  {
    id: "rev-4",
    name: "David Kimball",
    neighborhood: "Tarrytown, Austin",
    treatment: "Full-Mouth Rehabilitation",
    rating: 5,
    date: "August 2026",
    quote:
      "Dr. Mercer walked through every fee, timeline, and ceramic option on paper before we ever booked a chair. There is zero rush and zero upselling — just remarkably thoughtful craftsmanship.",
  },
];

export const TIME_SLOTS = [
  "8:30 AM",
  "10:00 AM",
  "11:30 AM",
  "1:30 PM",
  "3:00 PM",
  "4:15 PM",
];

export interface AvailableDate {
  iso: string;
  weekday: string;
  monthDay: string;
  fullLabel: string;
}

export function getUpcomingClinicDates(count = 8): AvailableDate[] {
  const results: AvailableDate[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  const weekdayFmt = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const monthDayFmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  });
  const fullFmt = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  while (results.length < count) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      results.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: weekdayFmt.format(cursor),
        monthDay: monthDayFmt.format(cursor),
        fullLabel: fullFmt.format(cursor),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}
