import { SEOHead } from "@/components/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Phone, MessageCircle, Star, CheckCircle2, ShieldCheck, Heart, ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRoute, Link } from "wouter";

const phoneNumber = "+918398855626";
const phoneNumber2 = "+918127690552";
const whatsappUrl = "https://wa.me/918398855626?text=Hello,%20I%20am%20interested%20in%20booking%20an%20escort%20service%20in%20Kanpur.";
const whatsappUrl2 = "https://wa.me/918398855626?text=Hello,%20I%20am%20interested%20in%20booking%20an%20escort%20service%20in%20Kanpur.";

interface ServiceInfo {
  name: string;
  slug: string;
  h1: string;
  title: string;
  description: string;
  keywords: string;
  content: string;
  longContent: string;
  features: string[];
  extraSections?: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  relatedAreas: { name: string; slug: string; context?: string }[];
}

const servicesData: Record<string, ServiceInfo> = {
  "vip-escorts": {
    name: "VIP Escorts",
    slug: "vip-escorts",
    h1: "VIP Escorts in Kanpur — Private Dinners & Executive Companionship",
    title: "VIP Escort Service Kanpur | Private Dinners & Executive Companions | Totta Elite",
    description: "VIP escort service in Kanpur for private dinners, executive appointments, and discreet hotel visits across Civil Lines, Mall Road, and Swaroop Nagar. Adult 18+ verified profiles, zero advance.",
    keywords: "vip escorts kanpur, kanpur vip companion service, private dinner companion kanpur, executive escort service kanpur, kanpur vip escort booking",
    content: "Designed for business travelers, senior executives, and private hosts in Kanpur, our VIP companion tier focuses on refined conversation, punctual etiquette, and seamless private dinner or hotel appointments.",
    longContent: "VIP companionship in Kanpur is tailored to one-on-one executive appointments, private fine-dining evenings, and confidential hotel visits. Before confirmation, our booking desk verifies your preferred locality—such as Civil Lines, Mall Road, Swaroop Nagar, or Kanpur Cantt—along with your schedule and dress-code expectations. Visitors can expect punctual arrival in understated civilian attire, fluent English and Hindi conversation, and complete confidentiality with zero advance payment. Bookings are strictly limited to consenting adults (18+) at verified private residences or registered hotel rooms.",
    features: [
      "Tailored for private dinners and executive one-on-one appointments",
      "Fluent English & Hindi conversationalists with formal dining etiquette",
      "Direct availability across Civil Lines, Mall Road, Swaroop Nagar & Cantt",
      "Step-by-step private WhatsApp verification before scheduling",
      "Strictly 18+ consenting adult clients with zero advance payment",
    ],
    extraSections: [
      {
        heading: "What to Expect & Eligibility",
        body: "VIP appointments begin with a brief phone or WhatsApp consultation to confirm your hotel or residential corridor, preferred timing, and social setting (such as a private dinner or quiet suite visit). Clients must be 18 or older and provide a valid hotel room or private residential address. Companions arrive discreetly and payment is settled in person upon arrival."
      },
      {
        heading: "VIP vs. Luxury Service — How to Choose",
        body: "Choose VIP Escorts when your focus is an intimate dinner, business-travel companionship, or an unhurried private evening. If you are hosting a multi-hour 5-star suite stay, gala reception, or formal social event requiring runway-level presentation, explore our Luxury 5-Star Escorts category."
      }
    ],
    faqs: [
      {
        q: "What makes VIP escorts in Kanpur different from standard companions?",
        a: "Our VIP companions are selected for executive poise, formal dining etiquette, and bilingual fluency—making them ideal for private dinners, business travel evenings, and quiet hotel appointments.",
      },
      {
        q: "What are the eligibility and booking requirements for VIP service?",
        a: "Clients must be consenting adults (18+) booking for a verified hotel room or private residence in Kanpur. Share your locality and preferred time on +91 8398855626 to receive verified options and confirm.",
      },
      {
        q: "Which Kanpur areas are best suited for VIP appointments?",
        a: "VIP bookings are most popular in Civil Lines, Mall Road, Swaroop Nagar, and Kanpur Cantt due to their proximity to business hotels and fine-dining venues.",
      },
      {
        q: "Is advance payment required for VIP escorts in Kanpur?",
        a: "No advance payment is needed. You settle the agreed fee directly in person after meeting your companion at your hotel or residence.",
      },
    ],
    relatedAreas: [
      { name: "Civil Lines", slug: "civil-lines", context: "Executive hotels & private dinners" },
      { name: "Mall Road", slug: "mall-road", context: "Central business & hotel corridor" },
      { name: "Swaroop Nagar", slug: "swaroop-nagar", context: "Upscale residential & dining hub" },
      { name: "Kanpur Cantt", slug: "kanpur-cantt", context: "Quiet heritage & club zone" },
    ],
  },
  "college-models": {
    name: "College Girl Escorts",
    slug: "college-models",
    h1: "College Girl Escorts in Kanpur — Young Escort Service",
    title: "College Girl Escorts Kanpur | Young Escort Service in Kanpur | Call +91 8398855626",
    description: "College girl escorts in Kanpur — verified young companions for casual dates, party outings, and home visits. Zero advance payment, genuine profiles. Call +91 8398855626.",
    keywords: "college girl escorts kanpur, college girl escort service kanpur, escort in kanpur college girl, kanpur college girl escort, college escorts kanpur, young escorts kanpur, kanpur college companion",
    content: "Explore youthful and vibrant college model companions in Kanpur. Perfect for casual dates, party company, and fun evening outings across Swaroop Nagar, Kakadeo, and Civil Lines.",
    longContent: "Our college model escort category in Kanpur features young, energetic companions who bring a natural enthusiasm and freshness to every meeting. These companions are based in Kanpur's major residential and academic neighbourhoods — Kakadeo, Swaroop Nagar, Indiranagar — and are familiar with the city's social scene. All profiles are verified: the photographs you receive via WhatsApp are authentic, and the companion's age and details are accurately represented. Whether you are looking for a fun evening companion for a Kanpur restaurant date or a relaxed home visit, college model escorts are Available by Appointment with the same discreet outcall arrangements guarantee that applies across all our service categories.",
    features: [
      "Youthful, energetic companions",
      "Verified profiles with genuine photos",
      "Ideal for casual dates and social outings",
      "Available in Kakadeo, Swaroop Nagar, Indiranagar & more",
      "Concierge same-day booking and delivery",
    ],
    faqs: [
      {
        q: "Are college girl escorts in Kanpur genuine and verified?",
        a: "Yes. All college girl companion profiles are personally verified. The photos you receive via WhatsApp before booking are authentic and accurately represent the companion.",
      },
      {
        q: "Where in Kanpur are college girl escorts available?",
        a: "College girl companions are available across Kanpur including Kakadeo, Swaroop Nagar, Indiranagar, Civil Lines, and all major areas. Call +91 8398855626 for current availability.",
      },
      {
        q: "Is there any advance payment for college girl escorts in Kanpur?",
        a: "No. Zero advance payment. You pay in cash directly upon arrival at your place.",
      },
      {
        q: "Can I book a college girl escort for a home visit in Kanpur?",
        a: "Yes. Home visits are available throughout Kanpur. Companions arrive by scheduled appointment. Call +91 8398855626.",
      },
    ],
    relatedAreas: [
      { name: "Kakadeo", slug: "kakadeo" },
      { name: "Swaroop Nagar", slug: "swaroop-nagar" },
      { name: "Indiranagar", slug: "indiranagar" },
    ],
  },
  "independent": {
    name: "Independent Escorts",
    slug: "independent",
    h1: "Independent Escorts in Kanpur — Private Companion Booking",
    title: "Independent Escorts Kanpur | Independent Escort Service in Kanpur | Call +91 8398855626",
    description: "Independent escorts in Kanpur — verified private companions for discreet home visits and hotel stays. Direct contact, zero advance payment, 100% privacy. Call +91 8398855626.",
    keywords: "independent escorts in kanpur, independent escort service kanpur, kanpur independent escorts, independent escort kanpur, private escort kanpur",
    content: "Connect with verified independent companions in Kanpur. Enjoy quality time with mature, caring, and professional companions available for private home and hotel appointments.",
    longContent: "Our independent escort category in Kanpur is ideal for those who prefer a more natural, unhurried companionship experience. Independent companions bring warmth, maturity, and genuine personality to every meeting — traits that distinguish them from the agency model. Each independent companion listed with us has been personally verified for authenticity, safety, and professionalism. They are based across Kanpur's residential neighbourhoods and are accustomed to private, discreet home visits. If privacy and a genuine personal connection are your priorities, our independent escorts in Kanpur are the ideal choice. Bookings are managed through our secure channel, and companion contact details are shared only after booking confirmation.",
    features: [
      "Verified independent companions in Kanpur",
      "Mature, genuine, and professionally managed",
      "Private home visits and hotel stay bookings",
      "Direct contact after booking confirmation",
      "Absolute discretion — no records kept",
    ],
    faqs: [
      {
        q: "What is an independent escort service in Kanpur?",
        a: "Independent escorts are companions who work privately rather than under an agency structure. Our platform verifies and facilitates bookings for genuine independent companions across Kanpur with full privacy protection.",
      },
      {
        q: "Are independent escorts in Kanpur safe to book?",
        a: "Yes. All independent companions listed with us are personally vetted for safety and authenticity. Bookings are managed through our secure, confidential channel.",
      },
      {
        q: "Do independent escorts require advance payment?",
        a: "No advance payment is needed. Pay only on arrival after meeting your independent companion.",
      },
      {
        q: "Can I get a home visit from an independent escort in Kanpur?",
        a: "Yes. Independent escorts are available for private home visits across Kanpur. Call +91 8398855626 or WhatsApp for availability and immediate booking.",
      },
    ],
    relatedAreas: [
      { name: "Govind Nagar", slug: "govind-nagar" },
      { name: "Kidwai Nagar", slug: "kidwai-nagar" },
      { name: "Rawatpur", slug: "rawatpur" },
    ],
  },
  "luxury-escorts": {
    name: "Luxury Escorts",
    slug: "luxury-escorts",
    h1: "Luxury 5-Star Escorts in Kanpur — Hotel Suites & Event Companions",
    title: "Luxury 5-Star Escorts Kanpur | Hotel Suites & Event Companions | Totta Elite",
    description: "Luxury 5-star hotel companion service in Kanpur for premier hotel-suite bookings, private celebrations, and formal events. Clear service boundaries, pay on arrival. Call +91 8398855626.",
    keywords: "luxury escorts kanpur, luxury hotel companion Kanpur, 5 star hotel escorts kanpur, elite event companion kanpur, kanpur luxury suite escorts",
    content: "Curated specifically for 5-star hotel-suite stays, private celebrations, and formal social events in Kanpur, our Luxury tier pairs high-fashion presentation with clear, respectful service boundaries.",
    longContent: "Our Luxury 5-Star Escort category is built around Kanpur's premier hospitality venues—including suites on Mall Road, Civil Lines, and Swaroop Nagar—as well as private evening receptions and milestone celebrations. Unlike standard short-stay bookings, Luxury arrangements prioritize extended-stay comfort, formal wardrobe styling, and dedicated concierge coordination. Every booking operates within transparent, consensual boundaries: companions provide poised social and private companionship at verified 4-star and 5-star hotels or upscale residences, and unlawful or non-consensual requests are strictly declined.",
    features: [
      "Dedicated to 5-star hotel-suite stays and formal gala events",
      "High-fashion styling and red-carpet social presence",
      "Extended-evening and overnight suite scheduling options",
      "Clear, consensual service boundaries and mutual respect",
      "Priority concierge coordination with zero advance deposit",
    ],
    extraSections: [
      {
        heading: "Luxury vs. VIP Service — Key Differences",
        body: "While our VIP Escorts focus on executive dinners and business-travel companionship, Luxury Escorts are reserved for 5-star hotel-suite bookings, formal social events, and extended-duration stays where high-fashion presence and dedicated event styling are the priority."
      },
      {
        heading: "Hotel-Suite Etiquette & Service Boundaries",
        body: "Companions arrive independently in formal or smart-casual attire suited to 5-star hotel lobbies, check in discreetly according to property rules, and uphold strict mutual respect. All engagements are strictly consensual, for adults aged 18+, and exclude any unlawful requests."
      }
    ],
    faqs: [
      {
        q: "How does Luxury 5-Star service differ from VIP Escorts in Kanpur?",
        a: "VIP Escorts focus on private dinners and executive one-on-one appointments, whereas Luxury Escorts are tailored for 5-star hotel-suite stays, formal celebrations, and extended event companionship with runway-grade presentation.",
      },
      {
        q: "Which hotels in Kanpur are covered for Luxury suite bookings?",
        a: "We serve 4-star and 5-star properties across Mall Road, Civil Lines, and Swaroop Nagar, including The Landmark Hotel, Best Western Plus, and Hotel Royal Cliff.",
      },
      {
        q: "What service boundaries apply to Luxury bookings?",
        a: "All bookings are strictly for consenting adults (18+) and cover respectful social, event, and private companionship. Any unsafe, disrespectful, or unlawful request is declined.",
      },
      {
        q: "Is advance payment required for Luxury 5-Star escorts in Kanpur?",
        a: "No advance deposit or registration fee is required. Payment is settled in person upon arrival at your hotel suite.",
      },
    ],
    relatedAreas: [
      { name: "Mall Road", slug: "mall-road", context: "5-star hotel corridor" },
      { name: "Civil Lines", slug: "civil-lines", context: "Luxury suites & private clubs" },
      { name: "Swaroop Nagar", slug: "swaroop-nagar", context: "Boutique hotels & residences" },
      { name: "Kanpur Cantt", slug: "kanpur-cantt", context: "Formal event venues" },
    ],
  },
};

export default function ServiceDetail() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug || "";
  const service = servicesData[slug] || {
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    slug: slug,
    h1: `Escort Service in Kanpur — ${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
    title: `Escort Service in Kanpur | ${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} | Call +91 8398855626`,
    description: `Verified escort service in Kanpur. Genuine companion profiles, direct phone number +91 8398855626, zero advance payment, and Concierge discreet home & hotel delivery.`,
    keywords: `escort service kanpur, escorts in kanpur, kanpur escort`,
    content: `Experience premier escort companion services in Kanpur with 100% verified profiles and instant appointment delivery.`,
    longContent: `Our escort service in Kanpur provides verified companions for home and hotel visits across all major areas. Call +91 8398855626 for immediate booking.`,
    features: ["Verified profiles", "100% privacy", "Availability", "discreet outcall arrangements"],
    faqs: [
      {
        q: "How do I book this escort service in Kanpur?",
        a: "Call or WhatsApp +91 8398855626. We confirm and dispatch by scheduled appointment across Kanpur.",
      },
      {
        q: "Is advance payment required?",
        a: "No advance payment is required. You pay Private Enquiry.",
      },
    ],
    relatedAreas: [
      { name: "Civil Lines", slug: "civil-lines" },
      { name: "Swaroop Nagar", slug: "swaroop-nagar" },
    ],
  };

  const canonicalUrl = `https://kanpureliteservice.com/services/${service.slug}`;

  const serviceSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": service.h1,
      "provider": {
        "@type": "LocalBusiness",
        "name": "Kanpur Escorts — Escort Service in Kanpur",
        "telephone": "+91-8398855626",
        "url": "https://kanpureliteservice.com/",
      },
      "areaServed": { "@type": "City", "name": "Kanpur", "sameAs": "https://en.wikipedia.org/wiki/Kanpur" },
      "description": service.description,
      "url": canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanpureliteservice.com/" },
        { "@type": "ListItem", "position": 2, "name": "Escort Services Kanpur", "item": "https://kanpureliteservice.com/#profiles" },
        { "@type": "ListItem", "position": 3, "name": service.name, "item": canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": service.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": { "@type": "Answer", "text": faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#08070b] text-[#f6f3ee]">
      <SEOHead title={service.title} description={service.description} canonicalUrl={canonicalUrl} keywords={service.keywords} schema={serviceSchema} />
      <Header />

      {/* Breadcrumbs */}
      <nav className="mx-auto max-w-6xl px-4 py-4 text-xs w-full text-[#c4bdad]" aria-label="Breadcrumb">
        <ol style={{ listStyle: "none", display: "flex", gap: "0.25rem", padding: 0, margin: 0 }}>
          <li><Link href="/" className="hover:text-[#dfb76c] transition-colors">Home</Link></li>
          <li aria-hidden="true" style={{ margin: "0 4px" }}>›</li>
          <li><Link href="/services/vip-escorts" className="hover:text-[#dfb76c] transition-colors">Companion Categories</Link></li>
          <li aria-hidden="true" style={{ margin: "0 4px" }}>›</li>
          <li><span className="text-[#f6f3ee] font-semibold">{service.name}</span></li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-[#150f1e] via-[#0b0811] to-[#08070b] border-b border-[#282033]/60">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181220] text-[#dfb76c] border border-[#dfb76c]/40 shadow-lg">
            <Sparkles className="h-3.5 w-3.5" /> Premier Companion Category
          </div>
          <h1 className="mb-4 text-3xl sm:text-5xl font-bold uppercase text-[#f6f3ee]" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
            {service.name} in <span className="gradient-text-gold">Kanpur</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed text-[#c4bdad]">
            {service.content}
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 mt-8">
            <a href={`tel:${phoneNumber}`} className="btn-luxury-gold px-6 py-3 text-xs sm:text-sm">
              <Phone className="h-4 w-4" /> Call 1: +91 8398855626
            </a>
            <a href={`tel:${phoneNumber2}`} className="btn-luxury-burgundy px-6 py-3 text-xs sm:text-sm">
              <Phone className="h-4 w-4" /> Call 2: +91 8127690552
            </a>
            <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald px-6 py-3 text-xs sm:text-sm">
              <MessageCircle className="h-4 w-4" /> WhatsApp VIP Booking
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="flex-grow py-14 bg-[#08070b]">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">

            {/* About */}
            <div className="card-luxury p-7">
              <h2 className="text-xl sm:text-2xl font-bold text-[#f6f3ee] uppercase mb-4" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                {service.name} Services Overview
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed mb-4 text-[#c4bdad]">
                {service.content}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed mb-6 text-[#c4bdad]">
                {service.longContent}
              </p>
              <h3 className="text-sm sm:text-base font-bold text-[#dfb76c] uppercase mb-3" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Key Highlights &amp; Standards
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#c4bdad]">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to Book */}
            <div className="card-luxury p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#f6f3ee] uppercase mb-4" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                How to Book — {service.name}
              </h2>
              <ol className="space-y-3.5 text-xs sm:text-sm text-[#c4bdad]">
                <li className="flex items-start gap-3">
                  <span className="shrink-0 text-[#dfb76c] font-bold text-base" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>01</span>
                  <span>Call or WhatsApp <a href={`tel:${phoneNumber}`} className="text-[#dfb76c] font-bold hover:underline">+91 8398855626</a> and specify your interest in our {service.name} category.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 text-[#dfb76c] font-bold text-base" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>02</span>
                  <span>Share your location (area, luxury hotel, or residence) in Kanpur to browse current available companion profiles on WhatsApp.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 text-[#dfb76c] font-bold text-base" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>03</span>
                  <span>Confirm your choice. Your companion arrives at your suite or residence at your <strong className="text-[#dfb76c]">confirmed appointment time</strong>, with payment settled in person on arrival.</span>
                </li>
              </ol>
            </div>

            {service.extraSections && service.extraSections.map((sec) => (
              <div key={sec.heading} className="card-luxury p-7">
                <h2 className="text-lg sm:text-xl font-bold text-[#f6f3ee] uppercase mb-3" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                  {sec.heading}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#c4bdad]">
                  {sec.body}
                </p>
              </div>
            ))}

            {/* FAQ */}
            <div className="card-luxury p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#f6f3ee] uppercase mb-5" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="card-luxury p-4 cursor-pointer" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xs sm:text-sm font-bold text-[#f6f3ee] uppercase" style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>{faq.q}</h3>
                      <ChevronDown className={`h-4 w-4 text-[#dfb76c] shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                    </div>
                    {openFaq === idx && (
                      <p className="text-xs sm:text-sm leading-relaxed text-[#c4bdad] mt-3 pt-3 border-t border-[#2d2438]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Available areas */}
            <div className="card-luxury p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#f6f3ee] uppercase mb-3" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                {service.name} Available Across All Hubs
              </h2>
              <p className="text-xs sm:text-sm mb-4 text-[#c4bdad]">
                Our {service.name.toLowerCase()} service is available with discreet outcall arrangements across all major Kanpur areas:
              </p>
              <div className="flex flex-wrap gap-2">
                {service.relatedAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/kanpur/${area.slug}`}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[#181220] border border-[#2d2438] text-[#c4bdad] hover:text-[#dfb76c] transition-colors"
                  >
                    → {service.name} in {area.name}{area.context ? ` (${area.context})` : ""}
                  </Link>
                ))}
                <Link
                  href="/kanpur"
                  className="text-xs px-3 py-1.5 rounded-lg bg-[#181220] border border-[#dfb76c]/40 text-[#dfb76c] font-bold hover:underline"
                >
                  → Explore Kanpur Companion Hub
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card-luxury p-6 text-center border-[#dfb76c]/40 shadow-2xl">
              <div className="text-2xl mb-2 text-[#dfb76c]">👑</div>
              <h3 className="text-lg font-bold text-[#f6f3ee] uppercase mb-1" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>
                Book {service.name}
              </h3>
              <p className="text-xs mb-5 text-[#c4bdad]">
                Discreet outcall arrangements in Kanpur
              </p>
              <a href={`tel:${phoneNumber}`} className="btn-luxury-gold w-full py-3 text-xs mb-2.5 justify-center">
                <Phone className="h-3.5 w-3.5" /> Call Helpline 1: 8398855626
              </a>
              <a href={`tel:${phoneNumber2}`} className="btn-luxury-burgundy w-full py-3 text-xs mb-2.5 justify-center">
                <Phone className="h-3.5 w-3.5" /> Call Helpline 2: 8127690552
              </a>
              <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald w-full py-3 text-xs justify-center">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp VIP Booking
              </a>
            </div>

            <div className="card-luxury p-6">
              <h4 className="text-xs uppercase font-bold text-[#dfb76c] mb-3.5" style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>Our Guarantees</h4>
              <div className="space-y-2.5 text-xs text-[#c4bdad]">
                <div className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[#dfb76c]" /> Private Enquiry Policy</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> 18+ Adult Screening</div>
                <div className="flex items-center gap-2"><Star className="h-3.5 w-3.5 text-amber-400" /> Pay on Arrival</div>
              </div>
            </div>

            <div className="card-luxury p-6">
              <h4 className="text-xs uppercase font-bold text-[#dfb76c] mb-3.5" style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>Other Companion Categories</h4>
              <nav className="flex flex-col gap-2 text-xs text-[#c4bdad]" aria-label="Other escort services">
                <Link href="/services/vip-escorts" className="hover:text-[#dfb76c] transition-colors">• VIP Escorts</Link>
                <Link href="/services/college-models" className="hover:text-[#dfb76c] transition-colors">• College Model Escorts</Link>
                <Link href="/services/independent" className="hover:text-[#dfb76c] transition-colors">• Independent Companions</Link>
                <Link href="/services/luxury-escorts" className="hover:text-[#dfb76c] transition-colors">• Luxury 5-Star Escorts</Link>
                <Link href="/pricing" className="hover:text-[#dfb76c] transition-colors pt-1 border-t border-[#2d2438]">• Pricing &amp; Booking Terms</Link>
                <Link href="/faq" className="hover:text-[#dfb76c] transition-colors">• Frequently Asked Questions</Link>
                <Link href="/contact" className="hover:text-[#dfb76c] transition-colors">• Contact Booking Desk</Link>
              </nav>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
