import { SEOHead } from "@/components/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Sparkles, Lock, Clock, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Link } from "wouter";

const phoneNumber = "+918398855626";
const phoneNumber2 = "+918127690552";
const whatsappUrl2 = "https://wa.me/918398855626?text=Hello%20Totta%20Elite,%20I%20want%20to%20inquire%20about%20booking%20a%20companion.";

export default function About() {
  const pageTitle = "About Totta Elite | Kanpur Companion Directory Standards";
  const pageDesc = "Learn about Totta Elite in Kanpur — operating standards, 18+ adult screening, private enquiry communication, and pay-on-arrival booking policy.";
  const canonicalUrl = "https://kanpureliteservice.com/about";

  const aboutSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://kanpureliteservice.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Kanpur Escorts",
          "item": canonicalUrl
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "Organization",
        "name": "Kanpur VIP Escorts",
        "url": "https://kanpureliteservice.com/",
        "logo": "https://kanpureliteservice.com/images/banner-2.avif",
      },
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#08070b] text-[#f6f3ee]">
      <SEOHead title={pageTitle} description={pageDesc} canonicalUrl={canonicalUrl} keywords="about totta elite, kanpur escorts agency, kanpur escorts agency, verified escorts up" schema={aboutSchema} />
      <Header />

      {/* Breadcrumbs */}
      <nav className="mx-auto max-w-6xl px-4 py-3.5 text-xs w-full text-[#c4bdad]" aria-label="Breadcrumb">
        <ol style={{ listStyle: "none", display: "flex", gap: "0.25rem", padding: 0, margin: 0 }}>
          <li><Link href="/" className="hover:text-[#dfb76c] transition-colors">Home</Link></li>
          <li aria-hidden="true" style={{ margin: "0 4px" }}>›</li>
          <li><span className="text-[#dfb76c] font-semibold">About Agency</span></li>
        </ol>
      </nav>

      {/* Hero Banner */}
      <section className="py-20 bg-gradient-to-b from-[#180f22] via-[#0d0914] to-[#08070b] border-b border-[#282033]/60 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 bg-[#181220] text-[#dfb76c] border border-[#dfb76c]/40 shadow-lg">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="uppercase tracking-wider font-bold">OPERATING STANDARDS &amp; IDENTITY — KANPUR</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-bold text-[#f6f3ee] mb-6 uppercase"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            ABOUT <span className="gradient-text-gold">TOTTA ELITE KANPUR</span>
          </h1>
          <p className="text-xs sm:text-base leading-relaxed text-[#c4bdad] max-w-2xl mx-auto">
            An adult (18+) companion directory in Kanpur focused on transparent private-enquiry communication, pay-on-arrival bookings, and respectful hotel or residential outcalls.
          </p>
        </div>
      </section>

      {/* Our 4 Core Pillars */}
      <section className="py-16 bg-[#0c0911] border-b border-[#282033]/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#dfb76c] mb-2 block">
              OUR FOUNDATION
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#f6f3ee] uppercase"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              Our Four Guiding <span className="gradient-text-gold">Pillars</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Age & Profile Screening", desc: "Profiles are screened for adult age (18+) and presentation before listing. Confirm current availability via WhatsApp before booking." },
              { icon: CheckCircle2, title: "Pay-on-Arrival Policy", desc: "We enforce a Private Enquiry policy with no advance deposit. Payment is settled in person upon arrival." },
              { icon: Lock, title: "Private Communication", desc: "Enquiries are handled directly over phone or WhatsApp. We do not publish client identities, and companions arrive in everyday civilian attire." },
              { icon: Clock, title: "Scheduled Outcalls", desc: "Available across Kanpur localities, with expected arrival timing confirmed individually before booking." },
            ].map((pillar, i) => (
              <div key={i} className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <pillar.icon className="h-8 w-8 text-[#dfb76c] mb-4" />
                  <h3 className="text-base font-bold text-[#f6f3ee] uppercase mb-2" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>{pillar.title}</h3>
                  <p className="text-xs leading-relaxed text-[#c4bdad]">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Brand Story */}
      <section className="py-16 bg-[#08070b]">
        <div className="mx-auto max-w-4xl px-4 space-y-6 text-xs sm:text-sm leading-relaxed text-[#c4bdad]">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#f6f3ee] uppercase text-center mb-6"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Operating Standards &amp; <span className="gradient-text-gold">Communication</span>
          </h2>
          <p>
            Totta Elite serves consenting adult guests (18+) in Kanpur across Civil Lines, Mall Road, Swaroop Nagar, Kakadeo, and surrounding localities. Whether you are visiting for business or staying at a local hotel, enquiries are handled directly by phone or WhatsApp.
          </p>
          <p>
            We do not charge registration fees or advance deposits, and we expect mutual respect and lawful conduct from both guests and companions. If you have any concern or issue to report, please contact our helpline directly.
          </p>

          <div className="pt-8 flex flex-wrap justify-center gap-4 text-center">
            <Link href="/kanpur" className="btn-luxury-gold text-xs px-6 py-3.5">
              Kanpur City Overview
            </Link>
            <Link href="/pricing" className="btn-luxury-burgundy text-xs px-6 py-3.5">
              View Pricing &amp; Terms
            </Link>
            <Link href="/faq" className="btn-luxury-gold text-xs px-6 py-3.5">
              Read FAQ
            </Link>
            <a href={whatsappUrl2} target="_blank" rel="noreferrer" className="btn-luxury-emerald text-xs px-6 py-3.5">
              <MessageCircle className="h-4 w-4 inline mr-1.5" /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
