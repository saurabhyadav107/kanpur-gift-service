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

const phoneNumber = "+918523045235";
const phoneNumber2 = "+919621326466";
const whatsappUrl = "https://wa.me/918523045235?text=Hello%20Totta%20Elite,%20I%20want%20to%20book%20a%20companion.";
const whatsappUrl2 = "https://wa.me/919621326466?text=Hello%20Totta%20Elite,%20I%20want%20to%20book%20a%20companion.";

// ─── 16 CONSOLIDATED VERIFIED PROFILES (KANPUR & LUCKNOW) ───────────────────
const allProfiles: Profile[] = [
  // Kanpur Companions
  {
    id: 301,
    name: "Aarohi",
    age: 22,
    category: "VIP",
    image: "/images/301.jpg",
    alt: "Aarohi - VIP Call Girl in Civil Lines Kanpur",
    location: "Civil Lines",
    rating: 5.0,
    reviewsCount: 142,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "VIP PREMIUM ESCORT AGENCY SERVICE IN CIVIL LINES KANPUR ❣️ 100% GENUINE & SAFE SERVICE WITH CLEAN HYGIENIC ACCOMMODATION. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: A-Level 5-Star VIP Escort ◾ S-GFE (Special Girlfriend Experience) ◾ Hotel Suite Outcall ◾ 100% Cash On Arrival.",
    tags: ["VIP Escort", "Civil Lines", "Incall/Outcall", "GFE"],
    city: "Kanpur"
  },
  {
    id: 305,
    name: "Tanya",
    age: 21,
    category: "Luxury Escort",
    image: "/images/305.webp",
    alt: "Tanya - Luxury Escort on Mall Road Kanpur",
    location: "Mall Road",
    rating: 5.0,
    reviewsCount: 164,
    height: "5'7\"",
    languages: ["English", "Hindi"],
    bio: "LUXURY 5-STAR ESCORT AGENCY SERVICE ON MALL ROAD KANPUR 👑 HIGH-CLASS SUPERMODEL COMPANION FOR EXECUTIVE GENTLEMEN. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: Supermodel VIP Escort ◾ S-GFE ◾ Luxury Hotel Suite Delivery ◾ 100% Cash On Arrival.",
    tags: ["Luxury Escort", "Mall Road", "5-Star Service", "VIP Outcall"],
    city: "Kanpur"
  },
  {
    id: 302,
    name: "Riya",
    age: 23,
    category: "College Model",
    image: "/images/302.jpg",
    alt: "Riya - College Model Escort in Swaroop Nagar Kanpur",
    location: "Swaroop Nagar",
    rating: 4.9,
    reviewsCount: 118,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "COLLEGE MODEL ESCORT SERVICE IN SWAROOP NAGAR KANPUR 🔥 100% REAL & VERIFIED COMPANION. AVAILABLE 24/7 INCALL & OUTCALL BOTH WITH 45-MIN FAST DELIVERY. • SERVICES: Young College Companion ◾ S-GFE ◾ Cozy Hotel Dates ◾ 100% Discretion.",
    tags: ["College Model", "Swaroop Nagar", "Incall/Outcall", "Verified"],
    city: "Kanpur"
  },
  {
    id: 304,
    name: "Simran",
    age: 24,
    category: "Independent",
    image: "/images/304.jpg",
    alt: "Simran - Independent Escort in Kakadeo Kanpur",
    location: "Kakadeo",
    rating: 4.9,
    reviewsCount: 96,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "INDEPENDENT VIP ESCORT SERVICE IN KAKADEO KANPUR ❣️ 100% PRIVATE DIRECT BOOKING WITH ZERO ADVANCE DEPOSIT. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: Independent Companion ◾ GFE Experience ◾ Private Home Visit ◾ Safe Hygienic Environment.",
    tags: ["Independent Escort", "Kakadeo", "Direct Booking", "Incall/Outcall"],
    city: "Kanpur"
  },
  {
    id: 307,
    name: "Komal",
    age: 22,
    category: "VIP",
    image: "/images/307.jpg",
    alt: "Komal - VIP Escort in Govind Nagar Kanpur",
    location: "Govind Nagar",
    rating: 4.8,
    reviewsCount: 104,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "VIP CALL GIRL SERVICE IN GOVIND NAGAR KANPUR ❣️ CHARMING & SWEET-NATURED VIP COMPANION FOR RELAXING HOTEL & HOME DATES. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: VIP Call Girl ◾ GFE Romantic Companion ◾ South Kanpur Outcall ◾ 100% Cash On Arrival.",
    tags: ["VIP Escort", "Govind Nagar", "South Kanpur", "Incall/Outcall"],
    city: "Kanpur"
  },
  {
    id: 308,
    name: "Shreya",
    age: 23,
    category: "College Model",
    image: "/images/308.jpg",
    alt: "Shreya - College Model in Kidwai Nagar Kanpur",
    location: "Kidwai Nagar",
    rating: 4.9,
    reviewsCount: 88,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "COLLEGE MODEL COMPANION IN KIDWAI NAGAR KANPUR 🔥 STUNNING & LIVELY COMPANION FOR CASUAL DATING, DINNER OUTINGS, & HOTEL VISITS. AVAILABLE 24/7 WITH EXPRESS 45-MIN DELIVERY. • 100% CASH ON ARRIVAL.",
    tags: ["College Model", "Kidwai Nagar", "Direct Booking", "Incall/Outcall"],
    city: "Kanpur"
  },
  // Lucknow Companions
  {
    id: 401,
    name: "Priya",
    age: 23,
    category: "VIP",
    image: "/images/lucknow-401.jpg",
    alt: "Priya - VIP Call Girl in Gomti Nagar Lucknow",
    location: "Gomti Nagar",
    rating: 5.0,
    reviewsCount: 156,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "VIP PREMIUM ESCORT AGENCY SERVICE IN GOMTI NAGAR LUCKNOW ❣️ 100% GENUINE SERVICE WITH GOOD & SAFE HYGIENIC HOTEL ROOM ACCOMMODATION NEAR HYATT REGENCY. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: A-Level 5-Star VIP Call Girl ◾ S-GFE ◾ Hotel Suite Outcall ◾ 100% Cash On Arrival.",
    tags: ["VIP Call Girl", "Gomti Nagar", "Incall/Outcall", "S-GFE"],
    city: "Lucknow"
  },
  {
    id: 402,
    name: "Aanya",
    age: 24,
    category: "Independent",
    image: "/images/lucknow-402.jpg",
    alt: "Aanya - Independent Escort in Hazratganj Lucknow",
    location: "Hazratganj",
    rating: 4.9,
    reviewsCount: 132,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "INDEPENDENT VIP ESCORT SERVICE IN HAZRATGANJ LUCKNOW 🔥 100% PRIVATE DIRECT BOOKING NEAR TAJ HOTEL. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: Independent Call Girl ◾ GFE Companion ◾ Outcall Hotel Delivery ◾ 100% Cash On Arrival.",
    tags: ["Independent Escort", "Hazratganj", "Taj Hotel Outcall", "Incall/Outcall"],
    city: "Lucknow"
  },
  {
    id: 403,
    name: "Nisha",
    age: 22,
    category: "College Model",
    image: "/images/lucknow-403.jpg",
    alt: "Nisha - College Model Call Girl in Indira Nagar Lucknow",
    location: "Indira Nagar",
    rating: 4.9,
    reviewsCount: 108,
    height: "5'4\"",
    languages: ["Hindi", "English"],
    bio: "COLLEGE MODEL CALL GIRL AGENCY SERVICE IN INDIRA NAGAR LUCKNOW ❣️ 100% REAL PHOTOS & FAST 45-MIN DOORSTEP DELIVERY. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: Young College Girl ◾ S-GFE ◾ Clean Safe Environment ◾ Pay On Arrival.",
    tags: ["College Model", "Indira Nagar", "45-Min Fast Delivery", "GFE"],
    city: "Lucknow"
  },
  {
    id: 404,
    name: "Kavya",
    age: 25,
    category: "Luxury Escort",
    image: "/images/lucknow-404.jpg",
    alt: "Kavya - Luxury Escort in Aliganj Lucknow",
    location: "Aliganj",
    rating: 5.0,
    reviewsCount: 174,
    height: "5'7\"",
    languages: ["English", "Hindi"],
    bio: "LUXURY 5-STAR VIP ESCORT SERVICE IN ALIGANJ & MAHANAGAR LUCKNOW 👑 HIGH PROFILE SUPERMODEL COMPANION. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: 5-Star VIP Escort ◾ S-GFE ◾ Executive Suite Dates ◾ Safe Clean Accommodation.",
    tags: ["Luxury Escort", "Aliganj", "5-Star Service", "Incall/Outcall"],
    city: "Lucknow"
  },
  {
    id: 405,
    name: "Ritika",
    age: 21,
    category: "VIP",
    image: "/images/lucknow-405.jpg",
    alt: "Ritika - VIP Call Girl in Alambagh Lucknow",
    location: "Alambagh",
    rating: 4.8,
    reviewsCount: 95,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "VIP CALL GIRL SERVICE IN ALAMBAGH LUCKNOW NEAR CHARBAGH 🔥 100% GENUINE & SAFE PLACE COMPANION. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: VIP Call Girl ◾ GFE Experience ◾ Express Transit Delivery ◾ Hotel Outcall ◾ Pay After Arrival.",
    tags: ["VIP Call Girl", "Alambagh", "Transit Escort", "Pay On Arrival"],
    city: "Lucknow"
  },
  {
    id: 406,
    name: "Meera",
    age: 24,
    category: "Independent",
    image: "/images/lucknow-406.jpg",
    alt: "Meera - Independent Escort in Shaheed Path Lucknow",
    location: "Shaheed Path",
    rating: 4.9,
    reviewsCount: 121,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "INDEPENDENT VIP ESCORT SERVICE NEAR SHAHEED PATH & SUSHANT GOLF CITY LUCKNOW ❣️ 100% PRIVATE ESCORT FOR LUXURY SUITES & VILLAS. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: Independent Companion ◾ Romantic S-GFE ◾ High Profile Outcall ◾ 100% Cash On Arrival.",
    tags: ["Independent Escort", "Shaheed Path", "Sushant Golf City", "Incall/Outcall"],
    city: "Lucknow"
  },
  {
    id: 407,
    name: "Shanaya",
    age: 22,
    category: "VIP",
    image: "/images/lucknow-user-1.jpg",
    alt: "Shanaya - VIP Call Girl in Gomti Nagar Extension Lucknow",
    location: "Gomti Nagar Ext",
    rating: 5.0,
    reviewsCount: 168,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "STYLISH VIP CALL GIRL AGENCY SERVICE IN GOMTI NAGAR EXTENSION LUCKNOW ❣️ 100% GENUINE & SAFE ACCOMMODATION. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: VIP Companion ◾ S-GFE ◾ Hotel Suite Outcall ◾ 100% Cash On Arrival.",
    tags: ["VIP Call Girl", "Gomti Nagar Ext", "Incall/Outcall", "GFE"],
    city: "Lucknow"
  },
  {
    id: 408,
    name: "Kritika",
    age: 23,
    category: "College Model",
    image: "/images/lucknow-user-2.jpg",
    alt: "Kritika - College Model Escort in Hazratganj Lucknow",
    location: "Hazratganj",
    rating: 4.9,
    reviewsCount: 142,
    height: "5'5\"",
    languages: ["Hindi", "English"],
    bio: "PLAYFUL COLLEGE MODEL ESCORT SERVICE IN HAZRATGANJ LUCKNOW 🔥 100% GENUINE SAFE SERVICE. AVAILABLE 24/7 INCALL & OUTCALL BOTH. • SERVICES: College Girl Escort ◾ S-GFE ◾ Cozy Hotel Dates ◾ Zero Advance Deposit.",
    tags: ["College Model", "Hazratganj", "Sweet Romance", "Incall/Outcall"],
    city: "Lucknow"
  },
  {
    id: 409,
    name: "Tanisha",
    age: 24,
    category: "Luxury Escort",
    image: "/images/lucknow-user-3.jpg",
    alt: "Tanisha - Luxury Escort in Shaheed Path Lucknow",
    location: "Shaheed Path",
    rating: 5.0,
    reviewsCount: 185,
    height: "5'7\"",
    languages: ["English", "Hindi"],
    bio: "GLAMOROUS LUXURY 5-STAR ESCORT SERVICE NEAR SHAHEED PATH LUCKNOW 👑 HIGH PROFILE SUPERMODEL. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: Supermodel VIP Escort ◾ S-GFE ◾ Executive Suite Outcall ◾ 100% Clean Service.",
    tags: ["Luxury Escort", "Shaheed Path", "Executive Suite", "5-Star Service"],
    city: "Lucknow"
  },
  {
    id: 410,
    name: "Mehak",
    age: 25,
    category: "Independent",
    image: "/images/lucknow-user-4.jpg",
    alt: "Mehak - Independent Escort in Aliganj Lucknow",
    location: "Aliganj",
    rating: 4.9,
    reviewsCount: 136,
    height: "5'6\"",
    languages: ["Hindi", "English"],
    bio: "GRACEFUL INDEPENDENT CALL GIRL SERVICE IN ALIGANJ LUCKNOW ❣️ 100% SAFE CLEAN ACCOMMODATION. AVAILABLE 24/7 INCALL & OUTCALL. • SERVICES: Independent Call Girl ◾ GFE Companion ◾ Private Home Visit ◾ 100% Cash On Arrival.",
    tags: ["Independent Escort", "Aliganj", "Home & Hotel Delivery", "Incall/Outcall"],
    city: "Lucknow"
  }
];

// ─── LOCALITIES DATA ────────────────────────────────────────────────────────
const kanpurLocalities = [
  { name: "Civil Lines", slug: "civil-lines", pincode: "208001", status: "VIP Hotel Strip • 45 Min", desc: "Premier administrative & 5-star hotel corridor (The Landmark, VIP Road)." },
  { name: "Swaroop Nagar", slug: "swaroop-nagar", pincode: "208002", status: "Upscale District • 45 Min", desc: "High-end residential enclave near GSVM Medical College & restaurants." },
  { name: "Mall Road", slug: "mall-road", pincode: "208001", status: "Commercial Hub • 45 Min", desc: "Prime hospitality corridor for corporate executives and business guests." },
  { name: "Kakadeo", slug: "kakadeo", pincode: "208025", status: "Student Hub • 45 Min", desc: "Dynamic student area with lively college models & modern apartments." },
  { name: "Govind Nagar", slug: "govind-nagar", pincode: "208006", status: "South-West Hub • 45 Min", desc: "Active commercial and residential sector with mature independent escorts." },
  { name: "Kidwai Nagar", slug: "kidwai-nagar", pincode: "208011", status: "Planned Colony • 45 Min", desc: "Organized residential blocks with quiet, discreet home outcall visits." },
  { name: "Rawatpur", slug: "rawatpur", pincode: "208019", status: "Railway Zone • 45 Min", desc: "Fast transit location near Rawatpur station and Moti Jheel." },
  { name: "Kanpur Cantt", slug: "kanpur-cantt", pincode: "208004", status: "Cantonment Zone • 45 Min", desc: "Prestigious green defense zone with strict privacy and golf club surroundings." },
  { name: "Shyam Nagar", slug: "shyam-nagar", pincode: "208013", status: "GT Road Sector • 45 Min", desc: "Convenient residential corridor along the Grand Trunk Road." },
  { name: "Saket Nagar", slug: "saket-nagar", pincode: "208014", status: "Suburban Haven • 45 Min", desc: "Peaceful residential neighborhood ideal for unhurried private dates." },
  { name: "Barra", slug: "barra", pincode: "208027", status: "Sprawling Sector • 45 Min", desc: "Extensive South Kanpur township with fast 24/7 doorstep arrival." },
];

const lucknowLocalities = [
  { name: "Gomti Nagar", slug: "gomti-nagar", pincode: "226010", status: "VIP Corridor • 45 Min", desc: "Premier corporate & 5-star hotel center (Hyatt Regency, Novotel, Vibhuti Khand)." },
  { name: "Hazratganj", slug: "hazratganj", pincode: "226001", status: "Heritage Heart • 45 Min", desc: "Iconic shopping arcades, government secretariat & Taj Hotel corridor." },
  { name: "Indira Nagar", slug: "indira-nagar", pincode: "226016", status: "Residential Hub • 45 Min", desc: "Asia's largest organized colony, ideal for discreet private home dates." },
  { name: "Aliganj", slug: "aliganj", pincode: "226024", status: "North Lucknow • 45 Min", desc: "Major commercial & university center near Kapoorthala & IT Crossing." },
  { name: "Shaheed Path", slug: "shaheed-path", pincode: "226002", status: "Expressway Luxury • 45 Min", desc: "Modern luxury corridor near Phoenix Palassio & Sushant Golf City villas." },
  { name: "Alambagh", slug: "alambagh", pincode: "226005", status: "Transit Sector • 45 Min", desc: "Bustling corridor near Charbagh Railway Station for fast transit hotel visits." },
  { name: "Mahanagar", slug: "mahanagar", pincode: "226006", status: "Elite Residential • 45 Min", desc: "Classical high-status neighborhood near Gole Market and Nishatganj." },
  { name: "Gomti Nagar Ext", slug: "gomti-nagar-extension", pincode: "226010", status: "Riverfront Towers • 45 Min", desc: "Modern riverfront high-rise apartments and Janeshwar Mishra Park enclave." },
  { name: "Amausi Airport", slug: "amausi-airport", pincode: "226009", status: "Airport Hotels • 45 Min", desc: "Rapid 45-minute hotel room delivery for air travelers, flight crews & VIPs." },
];

// ─── 8 CONSOLIDATED SERVICE OFFERINGS ───────────────────────────────────────
const servicesList = [
  {
    icon: Crown,
    title: "VIP Escorts",
    href: "/services/vip-escorts",
    badge: "Most Popular",
    desc: "Supermodel-class companions for luxury hotel stays, private dinners, and executive appointments in Civil Lines, Mall Road, and Gomti Nagar.",
    features: ["5-Star Hotel Suite Outcalls", "Social & Dinner Fluency", "Impeccable Grooming", "100% Cash On Arrival"]
  },
  {
    icon: Building,
    title: "5-Star Hotel Escorts",
    badge: "Elite Class",
    desc: "Specialized companions accustomed to premier luxury hotels (The Landmark Kanpur, Hyatt Regency Lucknow, Taj Mahal Lucknow, Novotel, Renaissance).",
    features: ["Discreet Check-In Etiquette", "High Social Presence", "Luxury Attire", "Express 45-Min Arrival"]
  },
  {
    icon: Sparkles,
    title: "Incall & Outcall Services",
    badge: "Flexible",
    desc: "Freedom to choose between express 45-minute delivery to your hotel/residence or clean, safe, and hygienic private incall accommodations.",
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
    desc: "Young, lively, and energetic college student companions in Swaroop Nagar, Kakadeo, Indira Nagar, and Hazratganj for sweet, casual outings.",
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
    id: 2,
    name: "Anand M.",
    city: "Lucknow (Gomti Nagar)",
    rating: 5,
    date: "August 2026",
    text: "Used their Lucknow service for a VIP suite booking near Hyatt Regency Gomti Nagar. Priya was stunning, charming, articulate, and well-dressed. The entire booking was smooth, private, and 100% cash on arrival. The pinnacle of escort services in UP."
  },
  {
    id: 3,
    name: "Siddharth K.",
    city: "Kanpur (Swaroop Nagar)",
    rating: 5,
    date: "August 2026",
    text: "Called Helpline 2 (9621326466), received authentic photo previews on WhatsApp, and the companion arrived in unbranded civilian clothes within 40 minutes at Swaroop Nagar. Outstanding confidentiality and professional conduct."
  },
  {
    id: 4,
    name: "Rahul T.",
    city: "Lucknow (Hazratganj)",
    rating: 5,
    date: "August 2026",
    text: "Best escort service in Lucknow without question. Aanya arrived at our Hazratganj hotel room within 40 minutes of confirmation. Paid 100% cash on arrival with zero registration fee hassle."
  },
  {
    id: 5,
    name: "Devendra S.",
    city: "Kanpur (Kakadeo)",
    rating: 5,
    date: "August 2026",
    text: "Booked Simran for a quiet private dinner date. Flawless communication, genuine natural beauty, and total discretion. Will definitely book through Totta Elite again."
  },
  {
    id: 6,
    name: "Manish P.",
    city: "Lucknow (Shaheed Path)",
    rating: 5,
    date: "August 2026",
    text: "Punctual delivery to Sushant Golf City near Phoenix Palassio. Meera was wonderful company, warm and caring. Highly recommended to any executive or business visitor."
  }
];

// ─── 10 CONSOLIDATED FAQS ───────────────────────────────────────────────────
const masterFaqs = [
  {
    q: "How can I book an escort service in Kanpur or Lucknow?",
    a: "Booking with Totta Elite is simple and 100% confidential. Call our 24/7 helplines (+91 8523045235 or +91 9621326466) or message us directly on WhatsApp. Share your city (Kanpur or Lucknow), preferred locality or hotel, and model tier. We send verified photo previews and dispatch your companion within 45 minutes."
  },
  {
    q: "Is any advance payment, deposit, or registration fee required?",
    a: "Never. Totta Elite enforces a strict 100% Cash on Arrival / Pay After Meeting policy. You never pay any advance deposit, registration charge, or card swipe. You pay only after your verified companion arrives in person at your location."
  },
  {
    q: "What payment methods are accepted upon arrival?",
    a: "We accept cash directly handed to the companion upon arrival. Direct UPI (Google Pay, PhonePe, Paytm) transfer is also accepted in person after you have met and verified your companion."
  },
  {
    q: "Which specific areas in Kanpur and Lucknow do you cover?",
    a: "In Kanpur: Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Rawatpur, Kanpur Cantt, Shyam Nagar, Saket Nagar, and Barra. In Lucknow: Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Alambagh, Shaheed Path, Mahanagar, Gomti Nagar Extension, and Amausi Airport."
  },
  {
    q: "How fast is companion outcall delivery to hotels and residences?",
    a: "Our companions typically arrive within 35 to 45 minutes of booking confirmation across all major sectors, commercial zones, and hotel corridors in both Kanpur and Lucknow."
  },
  {
    q: "Can I book outcalls to luxury 5-star hotels?",
    a: "Yes. We frequently serve clients at top luxury hotels including The Landmark Hotel Kanpur, Hyatt Regency Lucknow, Taj Mahal Lucknow (Hazratganj), Renaissance Lucknow, Novotel, Best Western Plus, and boutique hotel suites. Companions understand discreet hotel check-in etiquette."
  },
  {
    q: "Are companion profile photos authentic and verified?",
    a: "Yes, 100%. Every profile on Totta Elite is individually verified with real photo sessions. The model you select on WhatsApp is the exact companion who arrives at your doorstep."
  },
  {
    q: "How is client privacy and personal discretion guaranteed?",
    a: "We maintain zero permanent client records and use end-to-end encrypted messaging. Companions arrive in stylish, elegant civilian attire without attracting unwanted attention. Your visit is strictly confidential."
  },
  {
    q: "What companion categories are available?",
    a: "We feature 4 primary categories: VIP Escorts (high-class executive companions), 5-Star Luxury Models (supermodel-tier beauty), College Models (youthful, energetic student companions), and Independent Companions (mature, warm self-managed call girls)."
  },
  {
    q: "Can I book full night stay or dinner date appointments?",
    a: "Yes. We provide short-time appointments (1-2 hours), dinner date companionship (3-4 hours), and full night / overnight stays (8-10 hours). All options operate strictly on 100% Cash on Arrival."
  }
];

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cityFilter, setCityFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const homeTitle = "Kanpur & Lucknow Escorts — Verified | Totta Elite";
  const homeDesc = "Premier escort directory for Kanpur & Lucknow. Verified VIP companions, 100% Cash on Arrival, zero advance deposit, 45-min hotel delivery. Call +91 8523045235.";
  const homeKeywords = "kanpur escorts, lucknow escorts, escort in kanpur, escort in lucknow, kanpur call girls, lucknow call girls, vip escorts kanpur, independent escorts lucknow, civil lines escort, gomti nagar escort, hazratganj call girls, cash on arrival escort kanpur";

  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Totta Elite — Kanpur & Lucknow Escorts",
      "url": "https://totta.kanpureliteservice.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://totta.kanpureliteservice.com/#models",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Totta Elite — Kanpur & Lucknow Escorts",
      "alternateName": ["Kanpur Escort Service", "Lucknow Escort Service", "VIP Call Girls Kanpur", "Call Girls in Lucknow"],
      "image": "https://totta.kanpureliteservice.com/images/banner-2.avif",
      "@id": "https://totta.kanpureliteservice.com/#organization",
      "url": "https://totta.kanpureliteservice.com/",
      "telephone": ["+91-8523045235", "+91-9621326466"],
      "priceRange": "₹₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, UPI",
      "description": "Premier verified companion and escort service in Kanpur and Lucknow. 100% discretion, zero advance deposit, 45-minute doorstep and hotel delivery.",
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
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "3890"
      },
      "areaServed": [
        { "@type": "City", "name": "Kanpur" },
        { "@type": "City", "name": "Lucknow" }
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
        canonicalUrl="https://totta.kanpureliteservice.com/"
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
              #1 VERIFIED COMPANION DIRECTORY • KANPUR &amp; LUCKNOW
            </span>
          </div>

          {/* Impactful SEO H1 */}
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#f6f3ee] mb-6 leading-tight tracking-wide max-w-5xl mx-auto"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Kanpur Escorts &amp; <span className="gradient-text-gold">Lucknow Escorts</span>
            <span className="block text-2xl sm:text-4xl mt-2.5 font-normal text-[#e4decb]">
              Premier VIP Companion Service &amp; Call Girls
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base lg:text-lg mb-10 leading-relaxed text-[#c4bdad]">
            Experience authentic high-class companionship across Kanpur &amp; Lucknow. Handpicked verified models, VIP escorts, independent call girls, and college companions. Guaranteed <strong className="text-[#dfb76c]">100% Cash on Arrival</strong> with zero advance deposit, complete privacy, and express <strong className="text-[#dfb76c]">45-minute hotel suite delivery</strong>.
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
              <div className="text-xs font-bold uppercase text-[#f6f3ee]">100% Cash On Arrival</div>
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
              No complicated registrations, no credit card forms. Connect directly with our concierge team and have your verified companion at your door within 45 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {[
              {
                step: "01",
                title: "Contact Concierge",
                desc: "Call Helpline 1 (+91 8523045235) or send a WhatsApp message mentioning your location in Kanpur or Lucknow.",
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
                title: "45-Min Dispatch",
                desc: "Your companion is dispatched directly to your hotel room or private residence in discreet civilian attire.",
                icon: Clock
              },
              {
                step: "04",
                title: "Cash On Arrival",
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
                  Do not pay any agent asking for advance deposits or QR code registration. Totta Elite is strictly 100% Cash on Arrival.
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
              Comprehensive Coverage: <span className="gradient-text-gold">Kanpur &amp; Lucknow</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Our private concierge operates 24/7 with express 45-minute hotel suite and residence dispatch across all premier sectors:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Kanpur Coverage Block */}
            <div className="card-luxury p-7 relative overflow-hidden border-[#dfb76c]/30">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#dfb76c]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <span className="badge-vip">Kanpur Destination Hub</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> 24/7 Outcall Active
                </span>
              </div>
              <h3
                className="text-2xl font-bold uppercase text-[#f6f3ee] mb-3"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                Kanpur Escorts &amp; <span className="gradient-text-gold">Call Girls Hub</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#c4bdad] mb-6 leading-relaxed">
                Covering premier hotel corridors and residences across Civil Lines (The Landmark Hotel, VIP Road), Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Kanpur Cantt, and Barra. Rapid 45-minute delivery guaranteed.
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

            {/* Lucknow Coverage Block */}
            <div className="card-luxury p-7 relative overflow-hidden border-[#881337]/50">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#881337]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <span className="badge-vip bg-[#881337]/30 border-[#881337]/50 text-pink-200">
                  Lucknow Flagship Hub
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> 24/7 Outcall Active
                </span>
              </div>
              <h3
                className="text-2xl font-bold uppercase text-[#f6f3ee] mb-3"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                Lucknow Escorts &amp; <span className="gradient-text-gold">VIP Call Girls Hub</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#c4bdad] mb-6 leading-relaxed">
                Covering luxury corporate sectors and heritage centers across Gomti Nagar (Hyatt Regency, Novotel, Vibhuti Khand), Hazratganj (Taj Hotel), Indira Nagar, Aliganj, Shaheed Path (Phoenix Palassio), and Amausi Airport.
              </p>

              <div className="text-xs font-bold text-[#dfb76c] uppercase mb-2">
                Explore Dedicated Lucknow Locality Guides:
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {lucknowLocalities.map((loc) => (
                  <Link
                    key={loc.name}
                    href={`/lucknow/${loc.slug}`}
                    className="px-2.5 py-1.5 rounded bg-[#181220] border border-[#2d2438] text-[11px] text-[#c4bdad] hover:text-[#dfb76c] hover:border-[#dfb76c] transition-all text-left"
                    title={`Escorts in ${loc.name} Lucknow (PIN: ${loc.pincode})`}
                  >
                    📍 {loc.name} <span className="text-[9px] text-[#a89f8f]">({loc.pincode})</span>
                  </Link>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-[#140e1c] border border-[#2d2438] text-xs text-[#a89f8f] space-y-1">
                <div className="font-bold text-[#f6f3ee]">Top Lucknow Hotel Delivery:</div>
                <div>• Hyatt Regency (Gomti Nagar) • Taj Mahal Lucknow (Hazratganj)</div>
                <div>• Renaissance Hotel • Novotel • Hilton Garden Inn • Fairfield by Marriott</div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => handleCityTagClick("Lucknow")}
                  className="btn-luxury-burgundy text-xs px-5 py-2.5 flex-1 justify-center"
                >
                  View Lucknow Models ({allProfiles.filter(p => p.city === "Lucknow").length})
                </button>
                <Link href="/lucknow" className="btn-luxury-outline text-xs px-4 py-2.5">
                  Lucknow Guide →
                </Link>
                <a href={`tel:${phoneNumber2}`} className="btn-luxury-outline text-xs px-4 py-2.5">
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
                    "Search verified companions in Kanpur or Lucknow by city, locality, or category.",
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
                {["All", "Kanpur", "Lucknow"].map((c) => (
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

          {/* Profiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProfiles.map((p, idx) => (
              <article
                key={p.id}
                className="card-luxury overflow-hidden cursor-pointer group flex flex-col justify-between hover:border-[#dfb76c] transition-all"
                onClick={() => setSelectedProfile(p)}
              >
                <div>
                  <div className="relative h-72 overflow-hidden">
                    <picture>
                      {p.image.endsWith('.webp') && (
                        <source srcSet={p.image} type="image/webp" />
                      )}
                      <img
                        src={p.image.endsWith('.webp') ? p.image.replace('.webp', '.jpg') : p.image}
                        alt={p.alt}
                        width={400}
                        height={288}
                        className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={idx === 0 ? "high" : "auto"}
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a13] via-transparent to-transparent opacity-90" />

                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="badge-vip shadow-md text-[10px]">
                        <Crown className="h-3 w-3 inline text-[#dfb76c]" /> {p.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> 45-Min
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-semibold text-[#f6f3ee]">
                      <MapPin className="h-3.5 w-3.5 text-[#dfb76c]" /> {p.location}, {p.city}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <h3
                        className="text-[#f6f3ee] font-bold text-lg uppercase tracking-wide"
                        style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                      >
                        {p.name}, <span className="gradient-text-gold">{p.age}</span>
                      </h3>
                      <span className="text-xs font-bold text-amber-300 flex items-center gap-1 bg-amber-950/50 px-2 py-0.5 rounded border border-amber-500/30">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {p.rating}
                      </span>
                    </div>

                    <p className="text-xs line-clamp-2 my-2 text-[#c4bdad] leading-relaxed">
                      {p.bio}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-[#2d2438] flex items-center justify-between text-xs">
                  <span className="text-[#dfb76c] text-[11px] font-semibold">100% Cash On Arrival</span>
                  <span className="text-[#dfb76c] font-bold group-hover:text-[#faebd7] flex items-center gap-1 transition-colors">
                    View Profile <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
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
              From supermodel VIP hotel outcalls to romantic dinner dates and extended overnight stays across Kanpur and Lucknow:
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
                    href={`https://wa.me/918523045235?text=Hello%20Totta%20Elite,%20I%20want%20to%20inquire%20about%20${encodeURIComponent(srv.title)}.`}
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
              We operate on a strict 100% Cash on Arrival policy. You never send money before meeting your companion.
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
                  <div>• 100% Cash on Arrival</div>
                  <div>• 45-minute hotel room delivery</div>
                  <div>• 100% privacy &amp; civilian attire</div>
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
                  Total unhurried luxury. Spend the night together with tender passion, morning coffee, and complete confidential discretion.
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
              Scam sites frequently demand payment via online QR codes or "security deposits" before arrival and then disappear. <strong>Totta Elite NEVER asks for advance payments</strong>. You pay cash or UPI only after greeting your verified companion in person in Kanpur or Lucknow.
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
              About Totta Elite — <span className="gradient-text-gold">Kanpur &amp; Lucknow</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Setting the gold standard for verified companionship, strict guest discretion, and genuine profile authenticity across North India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: ShieldCheck, title: "100% Real Verification", desc: "Every model is individually vetted in person. The photographs you preview on WhatsApp match the companion who arrives." },
              { icon: CheckCircle2, title: "Strict Zero Advance", desc: "We enforce a 100% Cash on Arrival policy. You never pay a single rupee until your companion reaches your location." },
              { icon: Lock, title: "Ironclad Privacy", desc: "We maintain zero permanent customer records. Encrypted communication ensures complete confidentiality." },
              { icon: Clock, title: "45-Min Express Dispatch", desc: "Operating 24/7, 365 days a year across Kanpur & Lucknow with average arrival times under 45 minutes." },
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
              Founded to elevate the adult companion directory landscape in Uttar Pradesh, Totta Elite bridges the gap between discerning gentlemen and authentic, verified independent companions. Whether you are a business executive visiting Kanpur's industrial corridors along Mall Road and Civil Lines, or a corporate traveler staying in Lucknow's luxury hotel zone near Gomti Nagar and Hazratganj, we provide unmatched charm, hygiene, and punctuality.
            </p>
            <p>
              Unlike unverified classified aggregators, we prioritize guest safety, authentic photography, polite communication, and transparent cash-on-arrival rates. Our companions arrive in regular, tasteful civilian clothing, ensuring your privacy is respected at all times.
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
              Verified Client <span className="gradient-text-gold">Reviews &amp; Ratings</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Over 3,890 satisfied clients with an average rating of 4.9★ across Kanpur and Lucknow.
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
              24/7 VIP CONCIERGE DESK
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold uppercase text-[#f6f3ee]"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Contact Totta Elite — <span className="gradient-text-gold">Kanpur &amp; Lucknow</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4bdad] mt-2 max-w-2xl mx-auto">
              Call or message our private dispatch team anytime day or night for immediate verified companion dispatch.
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
                <p className="text-xs text-[#c4bdad] mb-4">Direct call line for instant Kanpur &amp; Lucknow booking.</p>
                <div className="text-2xl font-bold text-[#dfb76c] mb-6" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  +91 8523045235
                </div>
              </div>
              <div className="space-y-3">
                <a href={`tel:${phoneNumber}`} className="btn-luxury-gold py-3.5 text-xs sm:text-sm w-full block">
                  <Phone className="h-4 w-4 inline mr-2" /> Call +91 8523045235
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
                  +91 9621326466
                </div>
              </div>
              <div className="space-y-3">
                <a href={`tel:${phoneNumber2}`} className="btn-luxury-burgundy py-3.5 text-xs sm:text-sm w-full block">
                  <Phone className="h-4 w-4 inline mr-2" /> Call +91 9621326466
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
              <strong className="text-[#f6f3ee]">Main Hubs:</strong> Civil Lines Kanpur (208001) &amp; Gomti Nagar Lucknow (226010)
            </div>
            <div className="text-[#dfb76c]">
              Strictly 18+ Adults Only • 100% Cash on Arrival Guarantee • Total Privacy Maintained
            </div>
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
