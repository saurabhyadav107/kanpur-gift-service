import React, { useState, lazy, Suspense } from "react";
import { Link } from "wouter";
import { SEOHead } from "@/components/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Profile } from "@/components/ProfileModal";
import {
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Star,
  Crown,
  ChevronDown,
  Filter,
  CreditCard,
  Lock,
  Heart,
  Building,
  Quote,
  Flame,
  Award,
  Check,
  Search,
  X
} from "lucide-react";

const ProfileModal = lazy(() =>
  import("@/components/ProfileModal").then((m) => ({ default: m.ProfileModal }))
);

const phoneNumber = "+918398855626";
const phoneNumber2 = "+918127690552";
const whatsappUrl = "https://wa.me/918398855626?text=Hello%20Totta%20Elite,%20I%20want%20to%20book%20a%20companion.";
const whatsappUrl2 = "https://wa.me/918398855626?text=Hello%20Totta%20Elite,%20I%20want%20to%20book%20a%20companion.";

// ─── 18 DIRECTORY PROFILES (Kanpur) ─────────────────────────────────────────
const allProfiles: Profile[] = [
  {
    id: 301,
    name: "Aarohi",
    headline: "VIP Companion for Private Dinners & Hotels",
    featured: true,
    age: 22,
    category: "VIP",
    image: "/images/301.jpg",
    alt: "Aarohi - VIP companion in Civil Lines Kanpur",
    location: "Civil Lines",
    rating: 5.0,
    reviewsCount: 142,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "Poised and articulate VIP companion available for private dinners, executive evenings, and hotel outcalls in Civil Lines.",
    tags: ["VIP", "Civil Lines", "Outcall", "Private Dinner"],
    city: "Kanpur"
  },
  {
    id: 305,
    name: "Tanya",
    headline: "Luxury 5-Star Suite & Event Companion",
    featured: true,
    age: 21,
    category: "Luxury Escort",
    image: "/images/305.webp",
    alt: "Tanya - Luxury companion on Mall Road Kanpur",
    location: "Mall Road",
    rating: 5.0,
    reviewsCount: 164,
    height: "5'7\"",
    languages: ["English", "Hindi"],
    bio: "High-fashion companion suited for 5-star hotel suites on Mall Road, formal receptions, and extended evening bookings.",
    tags: ["Luxury", "Mall Road", "5-Star Suite", "Events"],
    city: "Kanpur"
  },
  {
    id: 302,
    name: "Riya",
    headline: "Friendly College Model for Casual Dates",
    featured: true,
    age: 23,
    category: "College Model",
    image: "/images/302.jpg",
    alt: "Riya - College model companion in Swaroop Nagar Kanpur",
    location: "Swaroop Nagar",
    rating: 4.9,
    reviewsCount: 118,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "Warm, lively companion based near Swaroop Nagar for relaxed coffee dates, dinner outings, and scheduled hotel visits.",
    tags: ["College Model", "Swaroop Nagar", "Casual Date", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 304,
    name: "Simran",
    headline: "Independent Companion, Direct Booking",
    featured: true,
    age: 24,
    category: "Independent",
    image: "/images/304.jpg",
    alt: "Simran - Independent companion in Kakadeo Kanpur",
    location: "Kakadeo",
    rating: 4.9,
    reviewsCount: 96,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Mature, self-managed companion in Kakadeo offering unhurried private home and hotel appointments with pay-on-arrival terms.",
    tags: ["Independent", "Kakadeo", "Home Visit", "Pay on Arrival"],
    city: "Kanpur"
  },
  {
    id: 307,
    name: "Komal",
    headline: "Charming VIP Companion, South Kanpur",
    featured: true,
    age: 22,
    category: "VIP",
    image: "/images/307.jpg",
    alt: "Komal - VIP companion in Govind Nagar Kanpur",
    location: "Govind Nagar",
    rating: 4.8,
    reviewsCount: 104,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Sweet-natured and attentive companion available by appointment for residential and hotel visits across Govind Nagar.",
    tags: ["VIP", "Govind Nagar", "South Kanpur", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 308,
    name: "Shreya",
    headline: "Vibrant Evening & Weekend Companion",
    featured: true,
    age: 23,
    category: "College Model",
    image: "/images/308.jpg",
    alt: "Shreya - College model companion in Kidwai Nagar Kanpur",
    location: "Kidwai Nagar",
    rating: 4.9,
    reviewsCount: 88,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "Energetic companion for casual outings, dinner dates, and quiet hotel visits in Kidwai Nagar with private enquiry.",
    tags: ["College Model", "Kidwai Nagar", "Dinner Date", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 309,
    name: "Sneha",
    headline: "Friendly Companion, Discreet & Courteous",
    featured: true,
    age: 23,
    category: "Independent",
    image: "/images/309.jpg",
    alt: "Sneha - Independent companion in Rawatpur Kanpur",
    location: "Rawatpur",
    rating: 4.9,
    reviewsCount: 74,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Spend quality time with a friendly, courteous companion near Rawatpur and Moti Jheel for private residential or hotel visits.",
    tags: ["Independent", "Rawatpur", "Discreet", "Private Enquiry"],
    city: "Kanpur"
  },
  {
    id: 310,
    name: "Divya",
    headline: "High-Class Independent Companion",
    featured: true,
    age: 24,
    category: "Luxury Escort",
    image: "/images/310.jpg",
    alt: "Divya - Luxury companion in Kanpur Cantt",
    location: "Kanpur Cantt",
    rating: 4.9,
    reviewsCount: 91,
    height: "5'6\"",
    languages: ["English", "Hindi"],
    bio: "Elegant and well-spoken companion serving Kanpur Cantt and nearby club corridors with calm, unhurried hospitality.",
    tags: ["Luxury", "Kanpur Cantt", "Hotel Suite", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 311,
    name: "Naina",
    headline: "Evening & Hotel Outcall Companion",
    featured: true,
    age: 22,
    category: "VIP",
    image: "/images/lucknow-401.jpg",
    alt: "Naina - VIP companion in Shyam Nagar Kanpur",
    location: "Shyam Nagar",
    rating: 4.8,
    reviewsCount: 63,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Stylish companion available along the Shyam Nagar and GT Road corridor for scheduled hotel and residential appointments.",
    tags: ["VIP", "Shyam Nagar", "Evening Date", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 312,
    name: "Ritu",
    headline: "Relaxed & Welcoming Companion",
    featured: false,
    age: 22,
    category: "Independent",
    image: "/images/lucknow-402.jpg",
    alt: "Ritu - Independent companion in Saket Nagar Kanpur",
    location: "Saket Nagar",
    rating: 4.8,
    reviewsCount: 58,
    height: "5'3\"",
    languages: ["Hindi"],
    bio: "Well-mannered independent companion in Saket Nagar for calm, private appointments with transparent pay-on-arrival terms.",
    tags: ["Independent", "Saket Nagar", "Home Visit", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 313,
    name: "Ananya",
    headline: "Executive Dinner & Travel Companion",
    featured: true,
    age: 24,
    category: "VIP",
    image: "/images/lucknow-403.jpg",
    alt: "Ananya - VIP companion in Civil Lines Kanpur",
    location: "Civil Lines",
    rating: 4.9,
    reviewsCount: 82,
    height: "5'6\"",
    languages: ["English", "Hindi"],
    bio: "Confident conversationalist ideal for business travelers staying near Civil Lines and VIP Road looking for dinner company.",
    tags: ["VIP", "Civil Lines", "Business Dinner", "Bilingual"],
    city: "Kanpur"
  },
  {
    id: 314,
    name: "Kavya",
    headline: "5-Star Hotel & Social Event Companion",
    featured: true,
    age: 25,
    category: "Luxury Escort",
    image: "/images/lucknow-404.jpg",
    alt: "Kavya - Luxury companion on Mall Road Kanpur",
    location: "Mall Road",
    rating: 5.0,
    reviewsCount: 112,
    height: "5'7\"",
    languages: ["English", "Hindi"],
    bio: "Polished, event-ready companion for premier Mall Road hotel suites, private celebrations, and overnight stays.",
    tags: ["Luxury", "Mall Road", "Overnight", "5-Star"],
    city: "Kanpur"
  },
  {
    id: 315,
    name: "Meera",
    headline: "Warm & Mature Independent Companion",
    featured: false,
    age: 25,
    category: "Independent",
    image: "/images/lucknow-405.jpg",
    alt: "Meera - Independent companion in Barra Kanpur",
    location: "Barra",
    rating: 4.8,
    reviewsCount: 49,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "Approachable, mature companion serving Barra and South Kanpur for relaxed evening visits by prior appointment.",
    tags: ["Independent", "Barra", "South Kanpur", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 316,
    name: "Nisha",
    headline: "Playful & Energetic Date Companion",
    featured: false,
    age: 21,
    category: "College Model",
    image: "/images/lucknow-406.jpg",
    alt: "Nisha - College model companion in Kakadeo Kanpur",
    location: "Kakadeo",
    rating: 4.9,
    reviewsCount: 67,
    height: "5'3\"",
    languages: ["Hindi", "English"],
    bio: "Cheerful young companion near Kakadeo for casual restaurant dates, coffee meetups, and private hotel visits.",
    tags: ["College Model", "Kakadeo", "Casual Date", "Evening"],
    city: "Kanpur"
  },
  {
    id: 317,
    name: "Pooja",
    headline: "Graceful Companion for Quiet Evenings",
    featured: false,
    age: 24,
    category: "VIP",
    image: "/images/lucknow-user-1.jpg",
    alt: "Pooja - VIP companion in Swaroop Nagar Kanpur",
    location: "Swaroop Nagar",
    rating: 4.9,
    reviewsCount: 77,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Graceful, soft-spoken companion available for boutique hotels and private residences around Swaroop Nagar.",
    tags: ["VIP", "Swaroop Nagar", "Boutique Hotel", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 318,
    name: "Zoya",
    headline: "Stylish Suite & Lounge Companion",
    featured: true,
    age: 23,
    category: "Luxury Escort",
    image: "/images/lucknow-user-2.jpg",
    alt: "Zoya - Luxury companion in Civil Lines Kanpur",
    location: "Civil Lines",
    rating: 4.9,
    reviewsCount: 85,
    height: "5'6\"",
    languages: ["English", "Hindi"],
    bio: "Fashion-forward companion for upscale lounge evenings and private hotel-suite bookings in central Kanpur.",
    tags: ["Luxury", "Civil Lines", "Lounge", "Suite"],
    city: "Kanpur"
  },
  {
    id: 319,
    name: "Ishita",
    headline: "Sweet & Attentive Private Companion",
    featured: false,
    age: 22,
    category: "College Model",
    image: "/images/lucknow-user-3.jpg",
    alt: "Ishita - College model companion in Govind Nagar Kanpur",
    location: "Govind Nagar",
    rating: 4.8,
    reviewsCount: 54,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "Friendly and punctual companion available for scheduled afternoon and evening dates around Govind Nagar.",
    tags: ["College Model", "Govind Nagar", "Afternoon", "Outcall"],
    city: "Kanpur"
  },
  {
    id: 320,
    name: "Aisha",
    headline: "Refined Companion for Overnight Stays",
    featured: false,
    age: 25,
    category: "Independent",
    image: "/images/lucknow-user-4.jpg",
    alt: "Aisha - Independent companion in Kidwai Nagar Kanpur",
    location: "Kidwai Nagar",
    rating: 4.9,
    reviewsCount: 69,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "Calm, well-groomed independent companion in Kidwai Nagar for unhurried dinner dates and overnight hotel stays.",
    tags: ["Independent", "Kidwai Nagar", "Overnight", "Pay on Arrival"],
    city: "Kanpur"
  },
];

// ─── LOCALITIES DATA ────────────────────────────────────────────────────────
const kanpurLocalities = [
  { name: "Civil Lines", slug: "civil-lines", pincode: "208001", status: "VIP Hotel Strip • Outcall", desc: "Premier administrative & 5-star hotel corridor (The Landmark, VIP Road)." },
  { name: "Swaroop Nagar", slug: "swaroop-nagar", pincode: "208002", status: "Upscale District • Outcall", desc: "High-end residential enclave near GSVM Medical College & restaurants." },
  { name: "Mall Road", slug: "mall-road", pincode: "208001", status: "Commercial Hub • Outcall", desc: "Prime hospitality corridor for corporate executives and business guests." },
  { name: "Kakadeo", slug: "kakadeo", pincode: "208025", status: "Student Hub • Outcall", desc: "Dynamic student area with lively college models & modern apartments." },
  { name: "Govind Nagar", slug: "govind-nagar", pincode: "208006", status: "South-West Hub • Outcall", desc: "Active commercial and residential sector with mature independent escorts." },
  { name: "Kidwai Nagar", slug: "kidwai-nagar", pincode: "208011", status: "Planned Colony • Outcall", desc: "Organized residential blocks with quiet, discreet home outcall visits." },
  { name: "Rawatpur", slug: "rawatpur", pincode: "208019", status: "Railway Zone • Outcall", desc: "Fast transit location near Rawatpur station and Moti Jheel." },
  { name: "Kanpur Cantt", slug: "kanpur-cantt", pincode: "208004", status: "Cantonment Zone • Outcall", desc: "Prestigious green defense zone with strict privacy and golf club surroundings." },
  { name: "Shyam Nagar", slug: "shyam-nagar", pincode: "208013", status: "GT Road Sector • Outcall", desc: "Convenient residential corridor along the Grand Trunk Road." },
  { name: "Saket Nagar", slug: "saket-nagar", pincode: "208014", status: "Suburban Haven • Outcall", desc: "Peaceful residential neighborhood ideal for unhurried private dates." },
  { name: "Barra", slug: "barra", pincode: "208027", status: "Sprawling Sector • Outcall", desc: "Extensive South Kanpur township with fast Concierge doorstep arrival." },
];


// ─── 8 CONSOLIDATED SERVICE OFFERINGS ───────────────────────────────────────
const servicesList = [
  {
    icon: Crown,
    title: "VIP Escorts",
    href: "/services/vip-escorts",
    badge: "Most Popular",
    desc: "Supermodel-class companions for luxury hotel stays, private dinners, and executive appointments in Civil Lines, Mall Road, and Gomti Nagar.",
    features: ["5-Star Hotel Suite Outcalls", "Social & Dinner Fluency", "Impeccable Grooming", "Private Enquiry"]
  },
  {
    icon: Building,
    title: "5-Star Hotel Escorts",
    badge: "Elite Class",
    desc: "Specialized companions accustomed to premier luxury hotels (The Landmark Kanpur, Best Western Plus, Hotel Royal Cliff).",
    features: ["Discreet Check-In Etiquette", "High Social Presence", "Luxury Attire", "Express Scheduled Outcall"]
  },
  {
    icon: Sparkles,
    title: "Incall & Outcall Services",
    badge: "Flexible",
    desc: "Freedom to choose between discreet hotel and residential outcalls to your hotel/residence or clean, safe, and hygienic private incall accommodations.",
    features: ["Home & Hotel Outcall", "Safe Sanitized Incalls", "Available 24 Hours / 7 Days", "Zero Hidden Charges"]
  },
  {
    icon: Heart,
    title: "Dinner Dates & Social Companion",
    badge: "Romantic",
    desc: "Charming, articulate companions for high-end restaurant dates, business dinners, corporate celebrations, and romantic evening companionship.",
    features: ["Bilingual (English & Hindi)", "Sophisticated Dining Etiquette", "Warm Engaging Conversation", "Genuine Connection"]
  },
  {
    icon: Clock,
    title: "Night Stay & Overnight Companions",
    badge: "Extended Time",
    desc: "Unhurried, passionate overnight bookings allowing you to relax, unwind, and enjoy tender romance until morning with zero rush.",
    features: ["Full Night Romance (8-10 hrs)", "Intimate Relaxation", "Morning Breakfast Dates", "Complete Confidentiality"]
  },
  {
    icon: Flame,
    title: "College Model Escorts",
    href: "/services/college-models",
    badge: "Youthful Charm",
    desc: "Young, lively, and energetic college student companions in Swaroop Nagar, Kakadeo, and Kakadeo for sweet, casual outings.",
    features: ["Natural Beauty & Energy", "Playful S-GFE Experience", "Casual Outings & Parties", "Verified Recent Photos"]
  },
  {
    icon: Award,
    title: "Independent Escorts",
    href: "/services/independent",
    badge: "Direct Contact",
    desc: "Warm, mature, and self-managed companions offering private dates with zero agency middleman and total discretion in Govind Nagar and Aliganj.",
    features: ["Direct Self-Managed Booking", "Mature & Empathetic", "Private Home Visits", "100% Genuine Direct Contact"]
  },
  {
    icon: Star,
    title: "Luxury 5-Star Escorts",
    href: "/services/luxury-escorts",
    badge: "Ultra Luxury",
    desc: "The pinnacle of companionship for high-profile business magnates, diplomats, and celebrity visitors seeking supreme elegance.",
    features: ["Top Tier Supermodels", "Red Carpet & Black Tie Ready", "Absolute Privacy Non-Disclosure", "Custom VIP Arrangements"]
  },
];

// ─── 6 AUTHENTIC CLIENT TESTIMONIALS ────────────────────────────────────────
const clientReviews = [
  {
    id: 1,
    name: "Vikram R.",
    city: "Kanpur (Civil Lines)",
    rating: 5,
    date: "August 2026",
    text: "Booked Aarohi for an executive hotel stay near Mall Road Kanpur. Arrived in exactly 35 minutes, identical to her WhatsApp preview photos. Impeccably polite, sophisticated, and zero advance payment was asked. Totta Elite is true luxury."
  },
  {
    id: 3,
    name: "Siddharth K.",
    city: "Kanpur (Swaroop Nagar)",
    rating: 5,
    date: "August 2026",
    text: "Called Helpline 2 (8127690552), received authentic photo previews on WhatsApp, and the companion arrived in unbranded civilian clothes within 40 minutes at Swaroop Nagar. Outstanding confidentiality and professional conduct."
  },
  {
    id: 5,
    name: "Devendra S.",
    city: "Kanpur (Kakadeo)",
    rating: 5,
    date: "August 2026",
    text: "Booked Simran for a quiet private dinner date. Flawless communication, genuine natural beauty, and total discretion. Will definitely book through Totta Elite again."
  }
];

// ─── 10 CONSOLIDATED FAQS ───────────────────────────────────────────────────
const masterFaqs = [
  {
    q: "How can I book a companion in Kanpur?",
    a: "Call our helplines (+91 8398855626 or +91 8127690552) or message us on WhatsApp. Share your preferred Kanpur locality or hotel, timing, and category to receive current availability and confirm your appointment."
  },
  {
    q: "Is any advance payment, deposit, or registration fee required?",
    a: "No. Totta Elite operates on a pay-on-arrival Private Enquiry policy. You do not pay an advance deposit or registration charge; payment is settled in person after meeting your companion."
  },
  {
    q: "What payment methods are accepted upon arrival?",
    a: "We accept cash handed directly to the companion upon arrival, as well as in-person UPI (Google Pay, PhonePe, Paytm) after meeting."
  },
  {
    q: "Which specific areas in Kanpur do you cover?",
    a: "In Kanpur: Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Rawatpur, Kanpur Cantt, Shyam Nagar, Saket Nagar, and Barra."
  },
  {
    q: "How fast is companion outcall delivery to hotels and residences?",
    a: "Timing varies by availability and location. Confirm the expected arrival time before booking."
  },
  {
    q: "Can I book outcalls to luxury 5-star hotels?",
    a: "Yes. We serve guests staying at hotels across Kanpur, including properties along Mall Road, Civil Lines, and Swaroop Nagar. Companions follow discreet hotel check-in etiquette."
  },
  {
    q: "How are companion profiles screened?",
    a: "Profiles are screened for adult age (18+) and presentation before listing. You can confirm current photos and availability via WhatsApp before finalizing an appointment."
  },
  {
    q: "How is client privacy and personal discretion handled?",
    a: "Enquiries are handled directly over phone or WhatsApp, and we do not publish client details. Companions arrive in unbranded, everyday civilian attire."
  },
  {
    q: "What companion categories are available?",
    a: "We feature 4 primary categories: VIP Escorts (high-class executive companions), 5-Star Luxury Models (supermodel-tier beauty), College Models (youthful, energetic student companions), and Independent Companions (mature, warm self-managed call girls)."
  },
  {
    q: "Can I book full night stay or dinner date appointments?",
    a: "Yes. We provide short-time appointments (1-2 hours), dinner date companionship (3-4 hours), and full night / overnight stays (8-10 hours). All options operate strictly on Private Enquiry."
  }
];

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cityFilter, setCityFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const homeTitle = "Totta Elite — Kanpur Companion Directory & Private Enquiry";
  const homeDesc = "Adult (18+) companion directory in Kanpur with private phone and WhatsApp enquiry, transparent pay-on-arrival pricing, and hotel or residential outcall scheduling.";
  const homeKeywords = "kanpur companion service, private enquiry kanpur, civil lines companion, swaroop nagar, mall road kanpur, totta elite";

  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Totta Elite — Kanpur Companion Service",
      "url": "https://kanpureliteservice.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://kanpureliteservice.com/#models",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Totta Elite — Kanpur Companion Service",
      "alternateName": ["Totta Elite Kanpur"],
      "image": "https://kanpureliteservice.com/images/banner-2.avif",
      "@id": "https://kanpureliteservice.com/#organization",
      "url": "https://kanpureliteservice.com/",
      "telephone": ["+91-8398855626", "+91-8127690552"],
      "priceRange": "₹₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, UPI",
      "description": "Adult (18+) companion directory in Kanpur offering private enquiry, pay-on-arrival booking, and hotel or residential outcall appointments.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Civil Lines",
        "addressLocality": "Kanpur",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "208001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 26.4499,
        "longitude": 80.3319
      },
      "areaServed": [
        { "@type": "City", "name": "Kanpur" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": masterFaqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    }
  ];

  const filteredProfiles = allProfiles.filter((p) => {
    const matchesCity = cityFilter === "All" || p.city === cityFilter;
    const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      (p.city || "").toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.bio.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCity && matchesCat && matchesQuery;
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleCityTagClick = (cityName: string) => {
    setCityFilter(cityName);
    const element = document.getElementById("models");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#08070b] text-[#f6f3ee]">
      <SEOHead
        title={homeTitle}
        description={homeDesc}
        canonicalUrl="https://kanpureliteservice.com/"
        keywords={homeKeywords}
        schema={homeSchema}
      />
      <Header />

      {/* ═══════════════════════════════════════════════════════════════════════
          1. #HERO SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="hero" className="relative pt-24 pb-24 overflow-hidden border-b border-[#282033]/60 scroll-mt-24">
        {/* Luxury ambient light effects */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-[#881337]/30 via-[#dfb76c]/12 to-transparent blur-[130px]" />
          <div className="absolute -top-20 left-10 w-96 h-96 bg-[#c59739]/12 rounded-full blur-[110px]" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-[#881337]/18 rounded-full blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 text-center relative z-10">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 bg-[#181220]/90 border border-[#dfb76c]/40 shadow-xl backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#dfb76c] font-bold tracking-wider uppercase">
              #1 VERIFIED COMPANION DIRECTORY • Kanpur
            </span>
          </div>

          {/* Impactful SEO H1 */}
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#f6f3ee] mb-6 leading-tight tracking-wide max-w-5xl mx-auto"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Kanpur <span className="gradient-text-gold">Escorts</span>
            <span className="block text-2xl sm:text-4xl mt-2.5 font-normal text-[#e4decb]">
              Premier VIP Companion Service &amp; Call Girls
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base lg:text-lg mb-10 leading-relaxed text-[#c4bdad]">
            Experience authentic high-class companionship across Kanpur. Handpicked verified models, VIP escorts, independent call girls, and college companions. Guaranteed <strong className="text-[#dfb76c]">Private Enquiry</strong> with zero advance deposit, complete privacy, and express <strong className="text-[#dfb76c]">discreet outcall arrangements</strong>.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a href="#models" className="btn-luxury-gold text-sm px-7 py-3.5 shadow-2xl">
              Browse Verified Models ({allProfiles.length}) ↓
            </a>
            <a href="#cities-coverage" className="btn-luxury-burgundy text-sm px-7 py-3.5 shadow-2xl">
              Cities &amp; Hotel Zones ↓
            </a>
            <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald text-sm px-7 py-3.5 shadow-2xl">
              <MessageCircle className="h-4 w-4" /> VIP WhatsApp Booking
            </a>
          </div>

          {/* 3 Trust Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-[#130e1a]/80 border border-[#2d2438] backdrop-blur-md hover:border-[#dfb76c]/40 transition-colors">
              <div className="text-2xl mb-1 text-[#dfb76c]">💵</div>
              <div className="text-xs font-bold uppercase text-[#f6f3ee]">Private Enquiry</div>
              <div className="text-[11px] text-[#a89f8f]">Zero advance or fees</div>
            </div>
            <div className="p-4 rounded-xl bg-[#130e1a]/80 border border-[#2d2438] backdrop-blur-md hover:border-[#dfb76c]/40 transition-colors">
              <div className="text-2xl mb-1 text-[#dfb76c]">✅</div>
              <div className="text-xs font-bold uppercase text-[#f6f3ee]">100% Verified Profiles</div>
              <div className="text-[11px] text-[#a89f8f]">Genuine recent photos</div>
            </div>
            <div className="p-4 rounded-xl bg-[#130e1a]/80 border border-[#2d2438] backdrop-blur-md hover:border-[#dfb76c]/40 transition-colors">
              <div className="text-2xl mb-1 text-[#dfb76c]">🔒</div>
              <div className="text-xs font-bold uppercase text-[#f6f3ee]">Ironclad Discretion</div>
              <div className="text-[11px] text-[#a89f8f]">Total privacy protected</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. #QUICK-BOOKING SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="quick-booking" className="py-16 bg-[#0c0911] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              EFFORTLESS DISPATCH PROCESS
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              How to Book in <span className="gradient-text-gold">4 Simple Steps</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              No complicated registrations, no credit card forms. Connect directly with our concierge team and have your verified companion at your door by scheduled appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {[
              {
                step: "01",
                title: "Contact Concierge",
                desc: "Call Helpline 1 (+91 8398855626) or send a WhatsApp message mentioning your location in Kanpur.",
                icon: Phone
              },
              {
                step: "02",
                title: "Profile Selection",
                desc: "Receive current, unedited verified companion photos on WhatsApp and select your preferred model.",
                icon: Sparkles
              },
              {
                step: "03",
                title: "scheduled Dispatch",
                desc: "Your companion is dispatched directly to your hotel room or private residence in discreet civilian attire.",
                icon: Clock
              },
              {
                step: "04",
                title: "Private Enquiry",
                desc: "Meet your companion in person first. Pay 100% cash or UPI after arrival. Zero advance deposit required.",
                icon: CreditCard
              },
            ].map((s, idx) => (
              <div key={idx} className="card-luxury p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#dfb76c]/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-2xl font-bold text-[#dfb76c]"
                      style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                    >
                      STEP {s.step}
                    </span>
                    <s.icon className="h-5 w-5 text-[#dfb76c]" />
                  </div>
                  <h3 className="text-base font-bold text-[#f6f3ee] uppercase mb-2">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#c4bdad]">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Dispatch Promise Banner */}
          <div className="mt-10 p-5 rounded-xl bg-[#140e1c] border border-[#dfb76c]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-emerald-400 shrink-0" />
              <div>
                <div className="text-sm font-bold text-[#f6f3ee] uppercase">
                  Zero Advance Deposit • 100% Risk-Free Guarantee
                </div>
                <div className="text-xs text-[#a89f8f]">
                  Do not pay any agent asking for advance deposits or QR code registration. Totta Elite is strictly Private Enquiry.
                </div>
              </div>
            </div>
            <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald text-xs px-5 py-2.5 whitespace-nowrap">
              <MessageCircle className="h-3.5 w-3.5 inline mr-1.5" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          3. #CITIES-COVERAGE SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="cities-coverage" className="py-20 bg-[#08070b] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              REGIONAL SERVICE HUBS
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Comprehensive Coverage: <span className="gradient-text-gold">Kanpur</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Our private concierge operates Concierge with express scheduled hotel suite and residence dispatch across all premier sectors:
            </p>
          </div>

          <div className="grid max-w-4xl mx-auto mb-12">
            {/* Kanpur Coverage Block */}
            <div className="card-luxury p-7 relative overflow-hidden border-[#dfb76c]/30">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#dfb76c]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <span className="badge-vip">Kanpur Destination Hub</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Outcall Available
                </span>
              </div>
              <h3
                className="text-2xl font-bold uppercase text-[#f6f3ee] mb-3"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                Kanpur Escorts &amp; <span className="gradient-text-gold">Call Girls Hub</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#c4bdad] mb-6 leading-relaxed">
                Covering premier hotel corridors and residences across Civil Lines (The Landmark Hotel, VIP Road), Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Kanpur Cantt, and Barra. Rapid discreet outcall arrangements guaranteed.
              </p>

              <div className="text-xs font-bold text-[#dfb76c] uppercase mb-2">
                Explore Dedicated Kanpur Locality Guides:
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {kanpurLocalities.map((loc) => (
                  <Link
                    key={loc.name}
                    href={`/kanpur/${loc.slug}`}
                    className="px-2.5 py-1.5 rounded bg-[#181220] border border-[#2d2438] text-[11px] text-[#c4bdad] hover:text-[#dfb76c] hover:border-[#dfb76c] transition-all text-left"
                    title={`Escorts in ${loc.name} Kanpur (PIN: ${loc.pincode})`}
                  >
                    📍 {loc.name} <span className="text-[9px] text-[#a89f8f]">({loc.pincode})</span>
                  </Link>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-[#140e1c] border border-[#2d2438] text-xs text-[#a89f8f] space-y-1">
                <div className="font-bold text-[#f6f3ee]">Top Kanpur Hotel Delivery:</div>
                <div>• The Landmark Hotel (Mall Road) • Hotel Royal Cliff (Swaroop Nagar)</div>
                <div>• Best Western Plus • Mandakini Plaza • Regenta Central The Crystal</div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => handleCityTagClick("Kanpur")}
                  className="btn-luxury-gold text-xs px-5 py-2.5 flex-1 justify-center"
                >
                  View Kanpur Models ({allProfiles.filter(p => p.city === "Kanpur").length})
                </button>
                <Link href="/kanpur" className="btn-luxury-outline text-xs px-4 py-2.5">
                  Kanpur Guide →
                </Link>
                <a href={`tel:${phoneNumber}`} className="btn-luxury-outline text-xs px-4 py-2.5">
                  <Phone className="h-3.5 w-3.5 inline mr-1" /> Call Desk
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          4. #MODELS GALLERY SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="models" className="py-20 bg-[#0c0911] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              100% VERIFIED ROSTER
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee] mb-3"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Verified Companions &amp; <span className="gradient-text-gold">Call Girls Directory</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] max-w-2xl mx-auto">
              Filter by city or companion tier. Click any profile to view full bio, measurements, services, and instant booking channels.
            </p>
          </div>

          {/* Filter & Keyword Search Controls */}
          <div className="card-luxury p-5 mb-10 text-xs flex flex-col gap-4 border-[#dfb76c]/30">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[#dfb76c] font-bold uppercase tracking-wider text-sm" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                <Filter className="h-4 w-4 text-[#dfb76c]" /> Search &amp; Filter Companions:
              </div>

              {/* Instant Keyword Search (Declarative WebMCP Tool) */}
              <form
                onSubmit={(e) => e.preventDefault()}
                {...({
                  toolname: "search_companions",
                  tooldescription:
                    "Search verified companions in Kanpur by city, locality, or category.",
                } as Record<string, string>)}
                className="relative w-full sm:w-80"
              >
                <Search className="h-4 w-4 text-[#a89f8f] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  name="query"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search locality, name, VIP, GFE, hotel..."
                  aria-label="Search companions by keyword, locality, or service"
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#181220] border border-[#2d2438] text-xs text-[#f6f3ee] placeholder:text-[#8c8475] focus:outline-none focus:border-[#dfb76c]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a89f8f] hover:text-[#f6f3ee]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-[#282033]/60">
              {/* City Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[#a89f8f] font-semibold uppercase text-[11px]">City:</span>
                {["All", "Kanpur"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCityFilter(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      cityFilter === c
                        ? "bg-gradient-to-r from-[#dfb76c] to-[#b38f42] text-[#08070b] font-bold shadow-md"
                        : "bg-[#181220] text-[#c4bdad] hover:text-[#f6f3ee] border border-[#2d2438]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[#a89f8f] font-semibold uppercase text-[11px]">Tier:</span>
                {["All", "VIP", "College Model", "Independent", "Luxury Escort"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      categoryFilter === cat
                        ? "bg-gradient-to-r from-[#dfb76c] to-[#b38f42] text-[#08070b] font-bold shadow-md"
                        : "bg-[#181220] text-[#c4bdad] hover:text-[#f6f3ee] border border-[#2d2438]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Profiles Directory List */}
          <div className="max-w-5xl mx-auto space-y-4">
            {filteredProfiles.map((p, idx) => (
              <article
                key={p.id}
                className="card-luxury overflow-hidden cursor-pointer group flex flex-col sm:flex-row hover:border-[#dfb76c] transition-all"
                onClick={() => setSelectedProfile(p)}
              >
                {/* Left Thumbnail with Featured Ribbon */}
                <div className="relative w-full sm:w-52 h-56 sm:h-44 shrink-0 overflow-hidden bg-[#120d1a]">
                  <picture>
                    {p.image.endsWith('.webp') && (
                      <source srcSet={p.image} type="image/webp" />
                    )}
                    <img
                      src={p.image.endsWith('.webp') ? p.image.replace('.webp', '.jpg') : p.image}
                      alt={p.alt}
                      width={240}
                      height={192}
                      className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={idx === 0 ? "high" : "auto"}
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a13]/70 via-transparent to-transparent" />

                  {p.featured && (
                    <div className="absolute top-2.5 left-0 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 shadow-md flex items-center gap-1 rounded-r">
                      <Star className="h-2.5 w-2.5 fill-white text-white" /> Featured
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full bg-black/50 border border-white/25 flex items-center justify-center text-white/80 group-hover:text-[#dfb76c] transition-colors"
                  >
                    <Heart className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Right Content Column */}
                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div>
                    <h3
                      className="text-base sm:text-lg font-bold text-[#dfb76c] group-hover:text-[#faebd7] transition-colors leading-snug"
                      style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                    >
                      {p.name} - {p.headline || p.category}
                    </h3>

                    <p className="text-xs sm:text-sm line-clamp-2 mt-1.5 text-[#c4bdad] leading-relaxed">
                      {p.bio}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#2d2438]/70">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#e5dec9] font-medium">
                      <span>{p.age} Years</span>
                      <span className="text-[#5c4f6b]">|</span>
                      <span>{p.category}</span>
                      <span className="text-[#5c4f6b]">|</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#dfb76c]" /> {p.location}, {p.city}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <a
                        href={`https://wa.me/918398855626?text=${encodeURIComponent(`Hello Totta Elite, I would like to enquire about ${p.name} (${p.location}, Kanpur).`)}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#16874b] hover:bg-[#126e3d] text-white text-xs font-semibold transition-colors shadow-sm"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                      <a
                        href={`tel:${phoneNumber}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#8f113b] hover:bg-[#730c2e] text-white text-xs font-semibold transition-colors shadow-sm"
                      >
                        <Phone className="h-3.5 w-3.5" /> Call now
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProfiles.length === 0 && (
            <div className="text-center py-12 text-[#a89f8f] card-luxury">
              No profiles found matching current filters.{" "}
              <button
                onClick={() => { setCityFilter("All"); setCategoryFilter("All"); }}
                className="text-[#dfb76c] underline font-bold ml-1"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          5. #SERVICES SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="services" className="py-20 bg-[#08070b] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              PREMIER COMPANIONSHIP
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Our Exclusive <span className="gradient-text-gold">Service Offerings</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              From supermodel VIP hotel outcalls to romantic dinner dates and extended overnight stays across Kanpur:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesList.map((srv, idx) => (
              <div key={idx} className="card-luxury p-6 flex flex-col justify-between hover:border-[#dfb76c] transition-all">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1a1222] border border-[#dfb76c]/30 flex items-center justify-center text-[#dfb76c]">
                      <srv.icon className="h-5 w-5" />
                    </div>
                    <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-amber-950/60 text-[#dfb76c] border border-amber-500/30">
                      {srv.badge}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#f6f3ee] uppercase mb-2"
                    style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                  >
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#c4bdad] leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                  <ul className="space-y-1.5 text-[11px] text-[#a89f8f] mb-4">
                    {srv.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  {"href" in srv && srv.href && (
                    <Link
                      href={srv.href}
                      className="btn-luxury-gold text-xs py-2 text-center justify-center w-full"
                    >
                      Explore {srv.title} →
                    </Link>
                  )}
                  <a
                    href={`https://wa.me/918398855626?text=Hello%20Totta%20Elite,%20I%20want%20to%20inquire%20about%20${encodeURIComponent(srv.title)}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-luxury-outline text-xs py-2 text-center justify-center w-full"
                  >
                    Inquire Now →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          6. #PRICING-POLICY SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="pricing-policy" className="py-20 bg-[#0c0911] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              TRANSPARENT &amp; RISK-FREE
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Pricing Guidance &amp; <span className="gradient-text-gold">Zero Advance Guarantee</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              We operate on a strict Private Enquiry policy. You never send money before meeting your companion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card-luxury p-7 text-center flex flex-col justify-between border-[#dfb76c]/30">
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#dfb76c] mb-2 block">Short Time Visit</span>
                <h3 className="text-2xl font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  1 to 2 Hours Outcall
                </h3>
                <div className="text-xl font-extrabold gradient-text-gold mb-3">Starting ₹5,000 INR</div>
                <p className="text-xs text-[#c4bdad] mb-6 leading-relaxed">
                  Ideal for quick relaxation in your hotel room or private home. Full intimacy and Girlfriend Experience with zero rush.
                </p>
                <div className="p-3 rounded-lg bg-[#140e1c] border border-[#2d2438] text-xs text-[#a89f8f] space-y-1 mb-6">
                  <div>• Private Enquiry</div>
                  <div>• discreet outcall arrangements</div>
                  <div>• Discreet civilian attire</div>
                </div>
              </div>
              <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-gold text-xs py-3 w-full justify-center">
                Get Instant Quote on WhatsApp
              </a>
            </div>

            <div className="card-luxury p-7 text-center flex flex-col justify-between border-[#dfb76c]/60 shadow-2xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold bg-[#c59739] text-[#08070b] uppercase tracking-wider">
                MOST REQUESTED
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#dfb76c] mb-2 block">Dinner &amp; Evening</span>
                <h3 className="text-2xl font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  3 to 4 Hours Date
                </h3>
                <div className="text-xl font-extrabold gradient-text-gold mb-3">Starting ₹10,000 INR</div>
                <p className="text-xs text-[#c4bdad] mb-6 leading-relaxed">
                  Perfect for dining out at 5-star restaurants, corporate companion presence, and relaxing private hotel suite dates.
                </p>
                <div className="p-3 rounded-lg bg-[#140e1c] border border-[#2d2438] text-xs text-[#a89f8f] space-y-1 mb-6">
                  <div>• Sophisticated social etiquette</div>
                  <div>• Bilingual conversation (Eng/Hindi)</div>
                  <div>• Pay cash after companion arrives</div>
                </div>
              </div>
              <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald text-xs py-3 w-full justify-center">
                Inquire Dinner Package
              </a>
            </div>

            <div className="card-luxury p-7 text-center flex flex-col justify-between border-[#881337]/50">
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#dfb76c] mb-2 block">Overnight Experience</span>
                <h3 className="text-2xl font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  Full Night Stay (8-10 Hrs)
                </h3>
                <div className="text-xl font-extrabold gradient-text-gold mb-3">Starting ₹18,000 INR</div>
                <p className="text-xs text-[#c4bdad] mb-6 leading-relaxed">
                  Total unhurried comfort for overnight stays at your hotel suite or private residence, with clear pricing agreed upfront.
                </p>
                <div className="p-3 rounded-lg bg-[#140e1c] border border-[#2d2438] text-xs text-[#a89f8f] space-y-1 mb-6">
                  <div>• Extended romantic companionship</div>
                  <div>• Hotel suite or residence outcall</div>
                  <div>• Strict zero advance deposit policy</div>
                </div>
              </div>
              <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-burgundy text-xs py-3 w-full justify-center">
                Book Overnight Package
              </a>
            </div>
          </div>

          {/* Strict Zero Advance Callout */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#180e1c] via-[#100a14] to-[#180e1c] border border-[#dfb76c]/40 text-center max-w-4xl mx-auto">
            <h4 className="text-lg font-bold text-[#dfb76c] uppercase mb-2" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
              ⚠️ Anti-Fraud Warning: Never Pay Any Advance Deposit
            </h4>
            <p className="text-xs sm:text-sm text-[#c4bdad] leading-relaxed">
              Scam sites frequently demand payment via online QR codes or "security deposits" before arrival and then disappear. <strong>Totta Elite NEVER asks for advance payments</strong>. You pay cash or UPI only after greeting your companion in person in Kanpur.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          7. #ABOUT AGENCY SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="py-20 bg-[#08070b] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              AGENCY STANDARDS &amp; ETHICS
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              About Totta Elite — <span className="gradient-text-gold">Kanpur</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Clear operating standards, adult-only screening, and private enquiry communication across Kanpur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: ShieldCheck, title: "Age & Profile Screening", desc: "Profiles are screened for adult age (18+) and presentation before listing. Confirm current availability via WhatsApp before booking." },
              { icon: CheckCircle2, title: "Pay-on-Arrival Policy", desc: "We enforce a Private Enquiry policy with no advance deposit. Payment is settled in person upon arrival." },
              { icon: Lock, title: "Private Communication", desc: "Enquiries are handled directly over phone or WhatsApp, and companions arrive in unbranded civilian attire." },
              { icon: Clock, title: "Scheduled Appointments", desc: "Operating 24/7 across Kanpur with arrival timing confirmed individually based on locality and availability." },
            ].map((p, idx) => (
              <div key={idx} className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <p.icon className="h-8 w-8 text-[#dfb76c] mb-4" />
                  <h3 className="text-base font-bold text-[#f6f3ee] uppercase mb-2" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                    {p.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#c4bdad]">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-[#0c0911] border border-[#2d2438] space-y-4 text-xs sm:text-sm text-[#c4bdad] leading-relaxed text-left">
            <h3 className="text-xl font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
              Our Story &amp; Professional Philosophy
            </h3>
            <p>
              Founded to offer a clear, respectful adult companion directory in Kanpur, Uttar Pradesh, Totta Elite connects consenting adult guests (18+) with companions across Civil Lines, Mall Road, Swaroop Nagar, and Kakadeo.
            </p>
            <p>
              We focus on transparent private-enquiry rates, clear expectations before scheduling, and polite communication. Companions arrive in everyday civilian clothing, and both parties are expected to maintain mutual respect and lawful conduct at all times.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          8. #REVIEWS SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="reviews" className="py-20 bg-[#0c0911] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              AUTHENTIC CLIENT TESTIMONIALS
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Client <span className="gradient-text-gold">Feedback</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Recent feedback shared by guests across Kanpur localities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientReviews.map((r) => (
              <div key={r.id} className="card-luxury p-6 relative flex flex-col justify-between hover:border-[#dfb76c] transition-all">
                <Quote className="h-10 w-10 text-[#dfb76c]/15 absolute top-5 right-5 pointer-events-none" />
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs mb-4">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed mb-6 text-[#c4bdad]">
                    "{r.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs pt-4 border-t border-[#2d2438]">
                  <div>
                    <div className="font-bold text-[#f6f3ee] uppercase text-sm" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                      {r.name}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#a89f8f] mt-0.5">
                      <MapPin className="h-3 w-3 text-[#dfb76c]" /> {r.city}
                    </div>
                  </div>
                  <div className="text-[11px] text-[#a89f8f]">{r.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          9. #FAQ SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-20 bg-[#08070b] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              TRANSPARENT &amp; DIRECT ANSWERS
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Frequently Asked <span className="gradient-text-gold">Questions</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2">
              Everything you need to know about booking, payment, privacy, and dispatch times.
            </p>
          </div>

          <div className="space-y-3.5">
            {masterFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="card-luxury p-5 cursor-pointer transition-all hover:border-[#dfb76c]/40"
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>
                      {faq.q}
                    </h3>
                    <ChevronDown className={`h-4 w-4 text-[#dfb76c] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                  {isOpen && (
                    <p className="text-xs sm:text-sm leading-relaxed text-[#c4bdad] mt-3 pt-3 border-t border-[#2d2438]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          10. #CONTACT SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 bg-[#0c0911] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              PRIVATE ENQUIRY DESK
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Contact Totta Elite — <span className="gradient-text-gold">Kanpur</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Call or message our booking desk to check availability, confirm expected arrival timing, or report any booking concern.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {/* Helpline 1 */}
            <div className="card-luxury p-8 text-center border-[#dfb76c]/50 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-[#1c1626] border border-[#dfb76c]/40 text-[#dfb76c]">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  Priority Helpline 1
                </h3>
                <p className="text-xs text-[#c4bdad] mb-4">Direct call line for instant Kanpur booking.</p>
                <div className="text-2xl font-bold text-[#dfb76c] mb-6" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  +91 8398855626
                </div>
              </div>
              <div className="space-y-3">
                <a href={`tel:${phoneNumber}`} className="btn-luxury-gold py-3.5 text-xs sm:text-sm w-full block">
                  <Phone className="h-4 w-4 inline mr-2" /> Call +91 8398855626
                </a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-luxury-emerald py-3.5 text-xs sm:text-sm w-full block">
                  <MessageCircle className="h-4 w-4 inline mr-2" /> WhatsApp Concierge 1
                </a>
              </div>
            </div>

            {/* Helpline 2 */}
            <div className="card-luxury p-8 text-center border-[#881337]/60 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-[#1c1626] border border-[#dfb76c]/40 text-[#dfb76c]">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  Helpline 2 &amp; Photo Preview Desk
                </h3>
                <p className="text-xs text-[#c4bdad] mb-4">Secondary dispatch line for instant profile photos and rates.</p>
                <div className="text-2xl font-bold text-[#dfb76c] mb-6" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  +91 8127690552
                </div>
              </div>
              <div className="space-y-3">
                <a href={`tel:${phoneNumber2}`} className="btn-luxury-burgundy py-3.5 text-xs sm:text-sm w-full block">
                  <Phone className="h-4 w-4 inline mr-2" /> Call +91 8127690552
                </a>
                <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald py-3.5 text-xs sm:text-sm w-full block">
                  <MessageCircle className="h-4 w-4 inline mr-2" /> WhatsApp Concierge 2
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-[#120d1a] border border-[#2d2438] text-center max-w-3xl mx-auto text-xs text-[#a89f8f] space-y-2">
            <div>
              <strong className="text-[#f6f3ee]">Service Hours:</strong> 24 Hours a Day • 7 Days a Week • 365 Days a Year
            </div>
            <div>
              <strong className="text-[#f6f3ee]">Main Hub:</strong> Civil Lines Kanpur (208001)
            </div>
            <div className="text-[#dfb76c]">
              Strictly 18+ Adults Only • Private Enquiry Policy • Mutual Respect Required
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          11. #TERMS, SAFETY & PRIVACY POLICY SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="terms" className="py-16 bg-[#08070b] border-b border-[#282033]/60 scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-6">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-[#dfb76c] mb-2 block">
              POLICIES &amp; SAFETY
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Terms, Privacy &amp; <span className="gradient-text-gold">Safety Guidelines</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#c4bdad] leading-relaxed">
            <div className="card-luxury p-6 space-y-2">
              <h3 className="text-base font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Adult Consent &amp; Eligibility
              </h3>
              <p>
                All listings and appointments are strictly restricted to consenting adults aged 18 and above. Any request involving minors, coercion, or unlawful conduct is refused immediately.
              </p>
            </div>
            <div className="card-luxury p-6 space-y-2">
              <h3 className="text-base font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Privacy &amp; Data Retention
              </h3>
              <p>
                Enquiries are handled directly over phone or WhatsApp. We do not publish client identities or maintain a public client database, and enquiry details are used only to coordinate the requested appointment.
              </p>
            </div>
            <div className="card-luxury p-6 space-y-2">
              <h3 className="text-base font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Booking, Cancellation &amp; Arrival
              </h3>
              <p>
                Confirm rates, locality, and expected arrival time before scheduling. If your plans change, notify our helpline as early as possible before dispatch to cancel or reschedule without hassle.
              </p>
            </div>
            <div className="card-luxury p-6 space-y-2">
              <h3 className="text-base font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Safety &amp; Issue Reporting
              </h3>
              <p>
                If a profile does not match expectations or you experience any safety or conduct issue, call <a href={`tel:${phoneNumber}`} className="text-[#dfb76c] font-semibold hover:underline">+91 8398855626</a> or <a href={`tel:${phoneNumber2}`} className="text-[#dfb76c] font-semibold hover:underline">+91 8127690552</a> right away for review.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs">
            <Link href="/kanpur" className="px-4 py-2 rounded-lg bg-[#181220] border border-[#2d2438] text-[#c4bdad] hover:text-[#dfb76c] transition-colors">
              Kanpur City Overview
            </Link>
            <Link href="/services/vip-escorts" className="px-4 py-2 rounded-lg bg-[#181220] border border-[#2d2438] text-[#c4bdad] hover:text-[#dfb76c] transition-colors">
              VIP Companion Service
            </Link>
            <Link href="/services/luxury-escorts" className="px-4 py-2 rounded-lg bg-[#181220] border border-[#2d2438] text-[#c4bdad] hover:text-[#dfb76c] transition-colors">
              Luxury 5-Star Service
            </Link>
            <Link href="/faq" className="px-4 py-2 rounded-lg bg-[#181220] border border-[#2d2438] text-[#c4bdad] hover:text-[#dfb76c] transition-colors">
              Frequently Asked Questions
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      {selectedProfile && (
        <Suspense fallback={null}>
          <ProfileModal profile={selectedProfile} onClose={() => setSelectedProfile(null)} />
        </Suspense>
      )}
    </div>
  );
}
