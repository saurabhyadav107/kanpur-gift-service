import { Phone, MessageCircle, ShieldCheck, Sparkles, MapPin } from "lucide-react";

const phoneNumber = "+918523045235";
const phoneNumber2 = "+919621326466";

export function Footer() {
  const kanpurAreas = [
    { name: "Civil Lines",   href: "/kanpur/civil-lines" },
    { name: "Swaroop Nagar", href: "/kanpur/swaroop-nagar" },
    { name: "Mall Road",     href: "/kanpur/mall-road" },
    { name: "Kakadeo",       href: "/kanpur/kakadeo" },
    { name: "Govind Nagar",  href: "/kanpur/govind-nagar" },
    { name: "Kidwai Nagar",  href: "/kanpur/kidwai-nagar" },
    { name: "Rawatpur",      href: "/kanpur/rawatpur" },
    { name: "Kanpur Cantt",  href: "/kanpur/kanpur-cantt" },
    { name: "Shyam Nagar",   href: "/kanpur/shyam-nagar" },
    { name: "Saket Nagar",   href: "/kanpur/saket-nagar" },
    { name: "Barra",         href: "/kanpur/barra" },
  ];

  const lucknowAreas = [
    { name: "Gomti Nagar",     href: "/lucknow/gomti-nagar" },
    { name: "Hazratganj",      href: "/lucknow/hazratganj" },
    { name: "Indira Nagar",    href: "/lucknow/indira-nagar" },
    { name: "Aliganj",         href: "/lucknow/aliganj" },
    { name: "Shaheed Path",    href: "/lucknow/shaheed-path" },
    { name: "Alambagh",        href: "/lucknow/alambagh" },
    { name: "Mahanagar",       href: "/lucknow/mahanagar" },
    { name: "Gomti Nagar Ext", href: "/lucknow/gomti-nagar-extension" },
    { name: "Amausi Airport",  href: "/lucknow/amausi-airport" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0d0a13 0%, #060508 100%)",
        borderTop: "1px solid rgba(223, 183, 108, 0.2)",
      }}
      className="pt-16 pb-20 md:pb-12 text-xs"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded"
                style={{ background: "linear-gradient(135deg, #c59739, #dfb76c)" }}
              >
                <Sparkles className="h-4 w-4 text-[#08070b]" />
              </div>
              <div
                className="text-lg font-bold text-[#f6f3ee] uppercase tracking-wider"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                KANPUR &amp; LUCKNOW <span className="gradient-text-gold">VIP ESCORTS</span>
              </div>
            </div>
            <p className="leading-relaxed text-[#c4bdad]">
              North India's premier verified call girls and high-class companion directory for Kanpur and Lucknow. Enjoy 100% Cash on Arrival, zero advance deposits, and express 45-minute hotel suite or private residence delivery.
            </p>
            <div className="space-y-2 pt-2 text-[#e4decb]">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#dfb76c]" />
                <span>Helpline 1: <a href={`tel:${phoneNumber}`} className="text-[#dfb76c] font-bold hover:underline">+91 8523045235</a></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#dfb76c]" />
                <span>Helpline 2: <a href={`tel:${phoneNumber2}`} className="text-[#dfb76c] font-bold hover:underline">+91 9621326466</a></span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">100% Verified Profiles &amp; Complete Discretion</span>
              </div>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <div>
            <h4
              className="text-xs uppercase tracking-widest mb-4 font-bold text-[#f6f3ee] flex items-center gap-2"
              style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#dfb76c]" /> Directory Navigation
            </h4>
            <div className="flex flex-col gap-2.5 text-[#c4bdad]">
              <a href="#models" className="hover:text-[#dfb76c] transition-colors">Verified Models Gallery</a>
              <a href="#cities-coverage" className="hover:text-[#dfb76c] transition-colors">Kanpur &amp; Lucknow Coverage</a>
              <a href="#services" className="hover:text-[#dfb76c] transition-colors">VIP Companion Services</a>
              <a href="#quick-booking" className="hover:text-[#dfb76c] transition-colors">4-Step Booking Guide</a>
              <a href="#pricing-policy" className="hover:text-[#dfb76c] transition-colors">Pricing &amp; Zero Advance Policy</a>
              <a href="/pricing" className="hover:text-[#dfb76c] transition-colors">Pricing Guide (INR)</a>
              <a href="/about" className="hover:text-[#dfb76c] transition-colors">About Us &amp; Standards</a>
              <a href="#reviews" className="hover:text-[#dfb76c] transition-colors">Client Reviews &amp; Ratings</a>
              <a href="/faq" className="hover:text-[#dfb76c] transition-colors">Frequently Asked Questions</a>
              <a href="/contact" className="hover:text-[#dfb76c] transition-colors">Contact 24/7 Helplines</a>
              <a href="/terms" className="hover:text-[#dfb76c] transition-colors">Terms, Privacy &amp; Legal Policy</a>
            </div>
          </div>

          {/* Kanpur Localities */}
          <div>
            <h4
              className="text-xs uppercase tracking-widest mb-4 font-bold text-[#f6f3ee] flex items-center gap-2"
              style={{ fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}
            >
              <MapPin className="h-3 w-3 text-[#dfb76c]" /> Kanpur Hub Sectors
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-[#c4bdad]">
              {kanpurAreas.map((area) => (
                <a
                  key={area.name}
                  href={area.href}
                  className="hover:text-[#dfb76c] transition-colors truncate"
                  title={`Escorts in ${area.name} Kanpur`}
                >
                  • {area.name}
                </a>
              ))}
            </div>
          </div>

          {/* Lucknow Localities */}
          <div>
            <h4
              className="text-xs uppercase tracking-widest mb-4 font-bold text-[#f6f3ee] flex items-center gap-2"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              <MapPin className="h-3 w-3 text-[#dfb76c]" /> Lucknow Hub Sectors
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-[#c4bdad]">
              {lucknowAreas.map((area) => (
                <a
                  key={area.name}
                  href={area.href}
                  className="hover:text-[#dfb76c] transition-colors truncate"
                  title={`Escorts in ${area.name} Lucknow`}
                >
                  • {area.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#282033] flex flex-col md:flex-row items-center justify-between gap-4 text-[#a89f8f] text-[11px]">
          <div>
            © {new Date().getFullYear()} Totta Elite (`totta.kanpureliteservice.com`). All rights reserved. <span className="inline-block px-2 py-0.5 ml-2 rounded bg-amber-950/40 text-[#dfb76c] border border-amber-600/30 text-[10px] font-bold">18+ Adults Only</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/terms" className="hover:text-[#dfb76c] transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-[#dfb76c] transition-colors">Terms of Service</a>
            <a href="/faq" className="hover:text-[#dfb76c] transition-colors">Disclaimers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
