/**
 * prerender.mjs — Post-build static SEO injector (Enhanced v2)
 * Run after vite build:  node prerender.mjs
 *
 * Injects per-route <title>, <link rel="canonical">, <meta description>,
 * OG tags, Twitter tags AND a static HTML body with real text content
 * into a copy of dist/public/index.html for each of the 31 canonical routes.
 *
 * The static body content is placed in #seo-static which is visible to
 * Googlebot in both no-JS mode and first-paint, and gets hidden once
 * React mounts (#root becomes visible).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "dist", "public");
const BASE = "https://totta.kanpureliteservice.com";

// ─── Per-route SEO data ────────────────────────────────────────────────────
const routes = [
  {
    route: "/",
    title: "Kanpur & Lucknow Escorts — Verified | Totta Elite",
    description: "Premier escort directory for Kanpur & Lucknow. Verified VIP companions, 100% Cash on Arrival, zero advance deposit, 45-min hotel delivery. Call +91 8523045235.",
    h1: "Kanpur Escorts & Lucknow Escorts — Totta Elite",
    bodyType: "home",
  },
  {
    route: "/kanpur",
    title: "Kanpur Escorts & VIP Companion Service | Totta Elite",
    description: "Discreet 18+ companion and escort directory for Kanpur — Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, and South Kanpur. Cash on arrival, zero advance. Call +91 8523045235.",
    h1: "Kanpur Escorts & Call Girls Service",
    bodyType: "kanpur-hub",
  },
  {
    route: "/lucknow",
    title: "Lucknow Escorts & Executive Companion Directory | Totta Elite",
    description: "Discreet 18+ companion service across Lucknow — Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Shaheed Path, and Amausi Airport. Cash on arrival, private enquiry. Call +91 8523045235.",
    h1: "Lucknow Escorts & VIP Call Girls Service",
    bodyType: "lucknow-hub",
  },
  {
    route: "/about",
    title: "About Totta Elite | Kanpur & Lucknow Escort Agency",
    description: "About Totta Elite — premier verified escort agency in Kanpur & Lucknow. Zero advance deposit, 45-min hotel delivery, full privacy. Call +91 8523045235.",
    h1: "About Totta Elite — Kanpur & Lucknow Escorts Agency",
    bodyType: "about",
  },
  {
    route: "/contact",
    title: "Contact Totta Elite — 24/7 Escort Booking Helpline",
    description: "Reach Totta Elite 24/7. Call +91 8523045235 or +91 9621326466 for instant companion booking in Kanpur & Lucknow. WhatsApp available, 100% Cash on Arrival.",
    h1: "Contact Totta Elite — 24/7 Escort Booking Helpline",
    bodyType: "contact",
  },
  {
    route: "/reviews",
    title: "Client Reviews — Kanpur & Lucknow Escorts | Totta Elite",
    description: "Verified client reviews for Totta Elite. 4.9★ from 3,890+ clients on Kanpur & Lucknow escort services — punctuality, privacy & genuine profiles. Call +91 8523045235.",
    h1: "Client Reviews & Testimonials — Totta Elite Escorts",
    bodyType: "reviews",
  },
  {
    route: "/faq",
    title: "FAQ — Escort Service Kanpur & Lucknow | Totta Elite",
    description: "Answers on Kanpur & Lucknow escort bookings: zero advance deposit, 45-min hotel delivery, verified profiles, discretion guaranteed. Call +91 8523045235 anytime.",
    h1: "Frequently Asked Questions — Totta Elite Escorts",
    bodyType: "faq",
  },
  {
    route: "/pricing",
    title: "Pricing & Rates (INR) — Kanpur & Lucknow Escorts | Totta Elite",
    description: "Transparent INR rates for Kanpur & Lucknow companions: starting ₹5,000 (1-2 hrs), ₹10,000 (3-4 hrs), ₹18,000 (Full Night). 100% Cash on Arrival, zero advance.",
    h1: "Companion Pricing & Zero Advance Policy — Totta Elite",
    bodyType: "home",
  },
  {
    route: "/terms",
    title: "Terms, Privacy & Legal Policy | Totta Elite",
    description: "Terms of service, 18+ age verification, client privacy policy, and 100% Cash on Arrival rules for Totta Elite Kanpur & Lucknow.",
    h1: "Terms, Privacy & Legal Policy — Totta Elite",
    bodyType: "about",
  },
  {
    route: "/profiles",
    title: "Verified Companion Profiles — Kanpur & Lucknow | Totta Elite",
    description: "Browse verified companion profiles in Kanpur and Lucknow. 100% Cash on Arrival, zero advance deposit. Call +91 8523045235.",
    h1: "Verified Companion Profiles — Kanpur & Lucknow",
    bodyType: "home",
  },
  {
    route: "/services",
    title: "VIP Companion Services — Kanpur & Lucknow | Totta Elite",
    description: "VIP, Luxury, College Model, and Independent companion services in Kanpur and Lucknow. 100% Cash on Arrival. Call +91 8523045235.",
    h1: "VIP Companion Services — Kanpur & Lucknow",
    bodyType: "home",
  },
  {
    route: "/kanpur-escorts",
    title: "Kanpur Escorts — Verified Call Girls | Totta Elite",
    description: "Verified Kanpur escort service across Civil Lines, Swaroop Nagar, Kakadeo & Mall Road. 100% Cash on Arrival. Call +91 8523045235.",
    h1: "Kanpur Escorts — Verified Call Girls & Companions",
    bodyType: "kanpur-hub",
  },
  {
    route: "/lucknow-escorts",
    title: "Lucknow Escorts — Verified Call Girls | Totta Elite",
    description: "Verified Lucknow escort service across Gomti Nagar, Hazratganj, Indira Nagar & Aliganj. 100% Cash on Arrival. Call +91 8523045235.",
    h1: "Lucknow Escorts — Verified Call Girls & Companions",
    bodyType: "lucknow-hub",
  },
  {
    route: "/services/vip-escorts",
    title: "VIP Escort Service Kanpur & Lucknow | Totta Elite",
    description: "VIP escort service in Kanpur & Lucknow — verified companions for luxury hotel stays, private dinners & executive dates. Cash on Arrival. Call +91 8523045235.",
    h1: "VIP Escort Service — Kanpur & Lucknow",
    bodyType: "service",
    serviceType: "VIP",
  },
  {
    route: "/services/college-models",
    title: "College Girl Escorts Kanpur & Lucknow | Totta Elite",
    description: "Verified college model escorts in Kanpur & Lucknow for casual dates, hotel visits & home appointments. 100% Cash on Arrival, zero advance. Call +91 8523045235.",
    h1: "College Model Escorts — Kanpur & Lucknow",
    bodyType: "service",
    serviceType: "College Model",
  },
  {
    route: "/services/independent",
    title: "Independent Escorts Kanpur & Lucknow | Totta Elite",
    description: "Independent escorts in Kanpur & Lucknow — verified companions for private hotel and home dates. 100% Cash on Arrival. Call +91 8523045235.",
    h1: "Independent Escorts — Kanpur & Lucknow",
    bodyType: "service",
    serviceType: "Independent",
  },
  {
    route: "/services/luxury-escorts",
    title: "Luxury 5-Star Escorts Kanpur & Lucknow | Totta Elite",
    description: "Luxury 5-star escorts in Kanpur & Lucknow — elite supermodel companions for VIP hotel suites and events. Cash on Arrival. Call +91 8523045235.",
    h1: "Luxury 5-Star Escorts — Kanpur & Lucknow",
    bodyType: "service",
    serviceType: "Luxury",
  },
  // Kanpur Localities
  { route: "/kanpur/civil-lines",     title: "Civil Lines Escorts Kanpur | Call +91 8523045235",         description: "Civil Lines escorts & call girls in Kanpur — verified VIP companions, zero advance deposit, 45-minute hotel delivery. Call +91 8523045235.",      h1: "Civil Lines Escorts — Kanpur",     bodyType: "kanpur-area", area: "Civil Lines",     pincode: "208001" },
  { route: "/kanpur/swaroop-nagar",   title: "Swaroop Nagar Escorts Kanpur | Call +91 8523045235",       description: "Swaroop Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express 45-min home delivery. Call +91 8523045235.",    h1: "Swaroop Nagar Escorts — Kanpur",   pincode: "208002", bodyType: "kanpur-area", area: "Swaroop Nagar" },
  { route: "/kanpur/govind-nagar",    title: "Govind Nagar Escorts Kanpur | Call +91 8523045235",        description: "Govind Nagar escorts & call girls in Kanpur — verified companions, 100% Cash on Arrival, express 45-min hotel delivery. Call +91 8523045235.",   h1: "Govind Nagar Escorts — Kanpur",    pincode: "208006", bodyType: "kanpur-area", area: "Govind Nagar" },
  { route: "/kanpur/kakadeo",         title: "Kakadeo Escorts & Call Girls Kanpur | Totta Elite",         description: "Kakadeo escorts & call girls in Kanpur — verified college models, zero advance deposit, express 45-min home delivery. Call +91 8523045235.",    h1: "Kakadeo Escorts — Kanpur",         pincode: "208025", bodyType: "kanpur-area", area: "Kakadeo" },
  { route: "/kanpur/kidwai-nagar",    title: "Kidwai Nagar Escorts Kanpur | Call +91 8523045235",        description: "Kidwai Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.",   h1: "Kidwai Nagar Escorts — Kanpur",    pincode: "208011", bodyType: "kanpur-area", area: "Kidwai Nagar" },
  { route: "/kanpur/mall-road",       title: "Mall Road Escorts & Call Girls Kanpur | Totta Elite",       description: "Mall Road escorts & call girls in Kanpur — verified VIP companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.",   h1: "Mall Road Escorts — Kanpur",       pincode: "208001", bodyType: "kanpur-area", area: "Mall Road" },
  { route: "/kanpur/rawatpur",        title: "Rawatpur Escorts & Call Girls Kanpur | Totta Elite",        description: "Rawatpur escorts & call girls in Kanpur — verified companions, 100% Cash on Arrival, express 45-min hotel delivery. Call +91 8523045235.",      h1: "Rawatpur Escorts — Kanpur",        pincode: "208019", bodyType: "kanpur-area", area: "Rawatpur" },
  { route: "/kanpur/shyam-nagar",     title: "Shyam Nagar Escorts Kanpur | Call +91 8523045235",         description: "Shyam Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.",    h1: "Shyam Nagar Escorts — Kanpur",     pincode: "208013", bodyType: "kanpur-area", area: "Shyam Nagar" },
  { route: "/kanpur/saket-nagar",     title: "Saket Nagar Escorts Kanpur | Call +91 8523045235",         description: "Saket Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express 45-min home delivery. Call +91 8523045235.",     h1: "Saket Nagar Escorts — Kanpur",     pincode: "208014", bodyType: "kanpur-area", area: "Saket Nagar" },
  { route: "/kanpur/kanpur-cantt",    title: "Kanpur Cantt Escorts & Call Girls | Totta Elite",          description: "Kanpur Cantt escorts & call girls — verified companions, zero advance deposit, strict privacy, express 45-min delivery. Call +91 8523045235.",   h1: "Kanpur Cantt Escorts",             pincode: "208004", bodyType: "kanpur-area", area: "Kanpur Cantt" },
  { route: "/kanpur/barra",           title: "Barra Escorts & Call Girls Kanpur | Totta Elite",          description: "Barra escorts & call girls in Kanpur — verified companions, 100% Cash on Arrival, express 45-minute hotel delivery. Call +91 8523045235.",      h1: "Barra Escorts — Kanpur",           pincode: "208027", bodyType: "kanpur-area", area: "Barra" },
  // Lucknow Localities
  { route: "/lucknow/gomti-nagar",           title: "Gomti Nagar Escorts Lucknow | Call +91 8523045235",        description: "Gomti Nagar escorts & call girls in Lucknow — verified VIP companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.", h1: "Gomti Nagar Escorts — Lucknow",           pincode: "226010", bodyType: "lucknow-area", area: "Gomti Nagar" },
  { route: "/lucknow/hazratganj",            title: "Hazratganj Escorts Lucknow | Call +91 8523045235",         description: "Hazratganj escorts & call girls in Lucknow — verified VIP companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.",  h1: "Hazratganj Escorts — Lucknow",            pincode: "226001", bodyType: "lucknow-area", area: "Hazratganj" },
  { route: "/lucknow/indira-nagar",          title: "Indira Nagar Escorts Lucknow | Call +91 8523045235",       description: "Indira Nagar escorts & call girls in Lucknow — verified companions, zero advance deposit, express 45-min home delivery. Call +91 8523045235.",      h1: "Indira Nagar Escorts — Lucknow",          pincode: "226016", bodyType: "lucknow-area", area: "Indira Nagar" },
  { route: "/lucknow/aliganj",               title: "Aliganj Escorts & Call Girls Lucknow | Totta Elite",        description: "Aliganj escorts & call girls in Lucknow — verified companions, 100% Cash on Arrival, express 45-minute hotel delivery. Call +91 8523045235.",     h1: "Aliganj Escorts — Lucknow",               pincode: "226024", bodyType: "lucknow-area", area: "Aliganj" },
  { route: "/lucknow/alambagh",              title: "Alambagh Escorts & Call Girls Lucknow | Totta Elite",       description: "Alambagh escorts & call girls in Lucknow — verified companions near Charbagh, 100% Cash on Arrival, 45-min delivery. Call +91 8523045235.",  h1: "Alambagh Escorts — Lucknow",              pincode: "226005", bodyType: "lucknow-area", area: "Alambagh" },
  { route: "/lucknow/shaheed-path",          title: "Shaheed Path Escorts Lucknow | Call +91 8523045235",       description: "Shaheed Path escorts & call girls in Lucknow — verified luxury companions near Phoenix Palassio, 45-min hotel delivery. Call +91 8523045235.",      h1: "Shaheed Path Escorts — Lucknow",          pincode: "226002", bodyType: "lucknow-area", area: "Shaheed Path" },
  { route: "/lucknow/mahanagar",             title: "Mahanagar Escorts & Call Girls Lucknow | Totta Elite",      description: "Mahanagar escorts & call girls in Lucknow — verified companions, zero advance deposit, express 45-min hotel delivery. Call +91 8523045235.",      h1: "Mahanagar Escorts — Lucknow",             pincode: "226006", bodyType: "lucknow-area", area: "Mahanagar" },
  { route: "/lucknow/gomti-nagar-extension", title: "Gomti Nagar Extension Escorts | Call +91 8523045235",      description: "Gomti Nagar Extension escorts in Lucknow — verified VIP companions, 100% Cash on Arrival, express 45-minute delivery. Call +91 8523045235.",       h1: "Gomti Nagar Extension Escorts — Lucknow", pincode: "226010", bodyType: "lucknow-area", area: "Gomti Nagar Extension" },
  { route: "/lucknow/amausi-airport",        title: "Amausi Airport Escorts Lucknow | Call +91 8523045235",     description: "Amausi Airport escorts in Lucknow — rapid 45-minute hotel room delivery for airport transit guests, Cash on Arrival. Call +91 8523045235.",        h1: "Amausi Airport Escorts — Lucknow",        pincode: "226009", bodyType: "lucknow-area", area: "Amausi Airport" },
];

// ─── Static body HTML generators ──────────────────────────────────────────
function bodyHome() {
  return `<main>
  <header>
    <h1>Kanpur Escorts &amp; Lucknow Escorts — Premier VIP Companion Service</h1>
    <p>Verified companions across Kanpur &amp; Lucknow with <strong>100% Cash on Arrival</strong>, zero advance deposit, and 45-minute hotel delivery.</p>
    <p>Helpline 1: <a href="tel:+918523045235">+91 8523045235</a> | Helpline 2: <a href="tel:+919621326466">+91 9621326466</a> | <a href="https://wa.me/918523045235">WhatsApp</a></p>
    <nav aria-label="Primary Links">
      <a href="/kanpur">Kanpur Escorts</a> | <a href="/lucknow">Lucknow Escorts</a> | <a href="/pricing">Pricing (INR)</a> | <a href="/about">About Us</a> | <a href="/contact">Contact</a> | <a href="/terms">Terms &amp; Legal</a> | <a href="/faq">FAQ</a> | <a href="/reviews">Reviews</a>
    </nav>
    <form toolname="search_companions" tooldescription="Search verified companions in Kanpur or Lucknow by city, locality, or category." action="/profiles" method="get">
      <input type="search" name="query" placeholder="Search Kanpur or Lucknow locality..." aria-label="Search companions" />
      <button type="submit">Search</button>
    </form>
  </header>
  <section>
    <h2>Transparent Pricing (100% Cash on Arrival)</h2>
    <ul>
      <li><strong>Short Time (1–2 Hours):</strong> ₹5,000 INR</li>
      <li><strong>Dinner &amp; Evening Date (3–4 Hours):</strong> ₹10,000 INR</li>
      <li><strong>Full Night Stay (8–10 Hours):</strong> ₹18,000 INR</li>
    </ul>
  </section>
  <section>
    <h2>Service Categories</h2>
    <ul>
      <li><a href="/services/vip-escorts">VIP Escorts</a> — Executive hotel suites &amp; private events</li>
      <li><a href="/services/luxury-escorts">Luxury 5-Star Escorts</a> — Landmark Kanpur, Hyatt Regency, Taj Lucknow</li>
      <li><a href="/services/college-models">College Models</a> — Swaroop Nagar, Kakadeo, Indira Nagar, Hazratganj</li>
      <li><a href="/services/independent">Independent Companions</a> — Direct private appointments</li>
    </ul>
  </section>
  <section>
    <h2>Coverage: Kanpur &amp; Lucknow</h2>
    <p><strong>Kanpur (208001–208027):</strong> Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Rawatpur, Kanpur Cantt, Shyam Nagar, Saket Nagar, Barra.</p>
    <p><strong>Lucknow (226001–226024):</strong> Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Shaheed Path, Alambagh, Mahanagar, Gomti Nagar Extension, Amausi Airport.</p>
  </section>
  <footer>
    <p>Totta Elite • Civil Lines, Kanpur • 24/7 Helpline: +91 8523045235 • 18+ Adults Only</p>
  </footer>
</main>`;
}

function bodyKanpurHub() {
  return `<main>
  <h1>Kanpur Escorts &amp; Call Girls Service</h1>
  <p>Discreet 18+ companion directory for Kanpur, Uttar Pradesh — covering Civil Lines, Mall Road, Swaroop Nagar, Kakadeo, and South Kanpur. 100% Cash on Arrival with zero advance deposit. Call <a href="tel:+918523045235">+91 8523045235</a> or <a href="https://wa.me/918523045235">WhatsApp</a>.</p>
  <h2>Kanpur Service Localities</h2>
  <ul>
    <li><a href="/kanpur/civil-lines">Civil Lines Escorts</a> (208001)</li>
    <li><a href="/kanpur/swaroop-nagar">Swaroop Nagar Escorts</a> (208002)</li>
    <li><a href="/kanpur/govind-nagar">Govind Nagar Escorts</a> (208006)</li>
    <li><a href="/kanpur/kakadeo">Kakadeo Escorts</a> (208025)</li>
    <li><a href="/kanpur/kidwai-nagar">Kidwai Nagar Escorts</a> (208011)</li>
    <li><a href="/kanpur/mall-road">Mall Road Escorts</a> (208001)</li>
    <li><a href="/kanpur/rawatpur">Rawatpur Escorts</a> (208019)</li>
    <li><a href="/kanpur/shyam-nagar">Shyam Nagar Escorts</a> (208013)</li>
    <li><a href="/kanpur/saket-nagar">Saket Nagar Escorts</a> (208014)</li>
    <li><a href="/kanpur/kanpur-cantt">Kanpur Cantt Escorts</a> (208004)</li>
    <li><a href="/kanpur/barra">Barra Escorts</a> (208027)</li>
  </ul>
  <h2>Services, Booking &amp; Privacy</h2>
  <p>Choose from <a href="/services/vip-escorts">VIP Escorts</a>, <a href="/services/luxury-escorts">Luxury 5-Star Escorts</a>, <a href="/services/college-models">College Models</a>, and <a href="/services/independent">Independent Companions</a>. All bookings are strictly for consenting adults (18+) and paid in cash or UPI upon meeting.</p>
  <p><a href="/pricing">Pricing (INR)</a> | <a href="/reviews">Reviews</a> | <a href="/faq">FAQ</a> | <a href="/contact">Contact</a> | <a href="/terms">Terms &amp; Privacy</a></p>
  <p>Enquire now: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a> | <a href="https://wa.me/918523045235">WhatsApp Kanpur Desk</a></p>
</main>`;
}

function bodyLucknowHub() {
  return `<main>
  <h1>Lucknow Escorts &amp; VIP Call Girls Service</h1>
  <p>Executive and private 18+ companion directory across Lucknow — serving Gomti Nagar, Hazratganj, Shaheed Path, Indira Nagar, Aliganj, and Amausi Airport with Cash on Arrival. Call <a href="tel:+918523045235">+91 8523045235</a> or <a href="https://wa.me/918523045235">WhatsApp</a>.</p>
  <h2>Lucknow Service Localities</h2>
  <ul>
    <li><a href="/lucknow/gomti-nagar">Gomti Nagar Escorts</a> (226010)</li>
    <li><a href="/lucknow/hazratganj">Hazratganj Escorts</a> (226001)</li>
    <li><a href="/lucknow/indira-nagar">Indira Nagar Escorts</a> (226016)</li>
    <li><a href="/lucknow/aliganj">Aliganj Escorts</a> (226024)</li>
    <li><a href="/lucknow/alambagh">Alambagh Escorts</a> (226005)</li>
    <li><a href="/lucknow/shaheed-path">Shaheed Path Escorts</a> (226002)</li>
    <li><a href="/lucknow/mahanagar">Mahanagar Escorts</a> (226006)</li>
    <li><a href="/lucknow/gomti-nagar-extension">Gomti Nagar Extension Escorts</a> (226010)</li>
    <li><a href="/lucknow/amausi-airport">Amausi Airport Escorts</a> (226009)</li>
  </ul>
  <h2>Services, Discretion &amp; Enquiry</h2>
  <p>Available categories include <a href="/services/luxury-escorts">Luxury 5-Star Escorts</a>, <a href="/services/vip-escorts">VIP Escorts</a>, <a href="/services/independent">Independent Escorts</a>, and <a href="/services/college-models">College Models</a>. Strictly 18+ adults only; zero advance payment required.</p>
  <p><a href="/pricing">Pricing (INR)</a> | <a href="/reviews">Reviews</a> | <a href="/faq">FAQ</a> | <a href="/contact">Contact</a> | <a href="/terms">Terms &amp; Privacy</a></p>
  <p>Enquire now: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a> | <a href="https://wa.me/918523045235">WhatsApp Lucknow Desk</a></p>
</main>`;
}

function bodyAbout() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>About Totta Elite — Kanpur &amp; Lucknow Escorts Agency</h1>
  <p>Totta Elite is North India's most trusted premium escort and companion agency, serving clients across <strong>Kanpur</strong> and <strong>Lucknow</strong> since inception. We operate on a strict <strong>100% Cash on Arrival</strong> policy — you never pay in advance. Our mission is to connect verified, genuine companions with discerning clients in a fully discreet and professional manner.</p>
  <h2>Our Commitment</h2>
  <ul>
    <li><strong>Zero Advance Payment</strong> — Pay only after meeting your companion in person.</li>
    <li><strong>Verified Profiles</strong> — Every companion is personally verified with genuine photos.</li>
    <li><strong>Complete Discretion</strong> — We maintain zero client records. All bookings are strictly confidential.</li>
    <li><strong>45-Minute Express Delivery</strong> — Companions arrive at your hotel room or residence within 45 minutes of booking confirmation.</li>
    <li><strong>24/7 Availability</strong> — Our concierge team is available round the clock, every day of the year.</li>
  </ul>
  <h2>Coverage Areas</h2>
  <p>We serve <a href="/kanpur">Kanpur</a> (Civil Lines, Swaroop Nagar, Govind Nagar, Kakadeo, Mall Road, Kidwai Nagar, Rawatpur, Shyam Nagar, Saket Nagar, Kanpur Cantt, Barra) and <a href="/lucknow">Lucknow</a> (Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Alambagh, Shaheed Path, Mahanagar, Gomti Nagar Extension, Amausi Airport area).</p>
  <p>Contact us: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a></p>
</main>`;
}

function bodyContact() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Contact Totta Elite — 24/7 Escort Booking Helpline</h1>
  <p>Reach Totta Elite's VIP concierge team any time of the day or night to book verified companions in Kanpur and Lucknow.</p>
  <h2>Booking Helplines</h2>
  <ul>
    <li>Helpline 1: <a href="tel:+918523045235">+91 8523045235</a></li>
    <li>Helpline 2: <a href="tel:+919621326466">+91 9621326466</a></li>
    <li>WhatsApp 1: <a href="https://wa.me/918523045235">WhatsApp +91 8523045235</a></li>
    <li>WhatsApp 2: <a href="https://wa.me/919621326466">WhatsApp +91 9621326466</a></li>
  </ul>
  <h2>Service Areas</h2>
  <p>Kanpur: <a href="/kanpur/civil-lines">Civil Lines</a>, <a href="/kanpur/swaroop-nagar">Swaroop Nagar</a>, <a href="/kanpur/govind-nagar">Govind Nagar</a>, <a href="/kanpur/kakadeo">Kakadeo</a>, <a href="/kanpur/mall-road">Mall Road</a></p>
  <p>Lucknow: <a href="/lucknow/gomti-nagar">Gomti Nagar</a>, <a href="/lucknow/hazratganj">Hazratganj</a>, <a href="/lucknow/indira-nagar">Indira Nagar</a>, <a href="/lucknow/aliganj">Aliganj</a></p>
  <p>Available 24 hours a day, 7 days a week. 100% Cash on Arrival — no advance payment.</p>
</main>`;
}

function bodyReviews() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Client Reviews &amp; Testimonials — Totta Elite Escorts</h1>
  <p>Read authentic feedback from verified clients of Totta Elite's escort and companion services across Kanpur and Lucknow. We have served over 3,890 satisfied clients with an average rating of 4.9 out of 5.</p>
  <h2>What Clients Say</h2>
  <ul>
    <li><strong>Punctuality</strong> — Companions arrive within the promised 45-minute window.</li>
    <li><strong>Genuine Profiles</strong> — Profile photos match the companion exactly.</li>
    <li><strong>Cash on Arrival</strong> — Zero advance scam risk — clients only pay in person.</li>
    <li><strong>Discretion</strong> — Staff maintain complete professionalism and confidentiality.</li>
    <li><strong>Service Quality</strong> — VIP, luxury, college model, and independent companion categories.</li>
  </ul>
  <p>Book your experience: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a></p>
</main>`;
}

function bodyFaq() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Frequently Asked Questions — Totta Elite Escorts</h1>
  <dl>
    <dt><strong>How can I book an escort service in Kanpur or Lucknow?</strong></dt>
    <dd>Call <a href="tel:+918523045235">+91 8523045235</a> or <a href="tel:+919621326466">+91 9621326466</a>, or send a WhatsApp message. Our 24/7 concierge shares verified profile previews and arranges express 45-minute delivery.</dd>
    <dt><strong>Is advance payment required?</strong></dt>
    <dd>No. Totta Elite operates on a strict 100% Cash on Arrival policy. You pay nothing until meeting your companion in person.</dd>
    <dt><strong>Which areas do you cover in Kanpur?</strong></dt>
    <dd>Civil Lines, Swaroop Nagar, Govind Nagar, Kidwai Nagar, Kakadeo, Rawatpur, Mall Road, Shyam Nagar, Saket Nagar, Kanpur Cantt, Barra.</dd>
    <dt><strong>Which areas do you cover in Lucknow?</strong></dt>
    <dd>Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Alambagh, Shaheed Path, Gomti Nagar Extension, Mahanagar, Amausi Airport.</dd>
    <dt><strong>How fast will the companion arrive?</strong></dt>
    <dd>Companions typically arrive within 35–45 minutes of booking confirmation.</dd>
    <dt><strong>How is client privacy protected?</strong></dt>
    <dd>All bookings are strictly confidential. We maintain zero client records and companions arrive in discreet civilian attire.</dd>
  </dl>
  <p>More questions? Call <a href="tel:+918523045235">+91 8523045235</a> anytime.</p>
</main>`;
}

function bodyService(type) {
  const descriptions = {
    "VIP":          { desc: "Our VIP escort service provides high-class verified companions for luxury hotel stays, private dinners, and exclusive business appointments. All VIP companions are personally verified, professionally trained, and available for incall and outcall bookings.", tags: "VIP Escort, 5-Star Hotel Escort, Executive Companion, High-Profile Companion" },
    "College Model":{ desc: "Our college model escort service features verified young companions for casual dates, party outings, and home visits. All profiles are genuine with real photographs, available for incall and outcall at zero advance payment.", tags: "College Girl Escort, Young Companion, Party Escort, Casual Date Escort" },
    "Independent":  { desc: "Our independent escort category features self-managed verified companions who accept direct bookings for private hotel visits, home dates, and overnight stays. Zero middleman, genuine direct contact at zero advance.", tags: "Independent Escort, Direct Booking, Self-Managed Companion" },
    "Luxury":       { desc: "Our luxury 5-star escort service features elite high-profile companions for executive hotel suites, corporate events, black-tie dinners, and exclusive private bookings. The highest tier of companionship available in Kanpur and Lucknow.", tags: "Luxury Escort, 5-Star Escort, Elite Companion, Supermodel Escort" },
  };
  const info = descriptions[type] || descriptions["VIP"];
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>${type} Escort Service — Kanpur &amp; Lucknow</h1>
  <p>${info.desc}</p>
  <h2>Available In</h2>
  <ul>
    <li><a href="/kanpur">${type} Escorts Kanpur</a> — Civil Lines, Swaroop Nagar, Govind Nagar, Kakadeo, Mall Road</li>
    <li><a href="/lucknow">${type} Escorts Lucknow</a> — Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Shaheed Path</li>
  </ul>
  <h2>Service Features</h2>
  <ul>
    <li>100% Cash on Arrival — zero advance payment</li>
    <li>Verified genuine profiles</li>
    <li>45-minute hotel and home delivery</li>
    <li>24/7 booking concierge</li>
    <li>Complete discretion guaranteed</li>
  </ul>
  <p>Book now: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a></p>
</main>`;
}

function bodyKanpurArea(area, pincode) {
  // Per-locality unique content — landmarks, character, delivery context
  const areaContent = {
    "Civil Lines": {
      intro: "Civil Lines is Kanpur's prestigious administrative and hotel district, home to The Landmark Hotel on The Mall Road, Hotel Royal Cliff, Best Western Plus, and the historic Green Park Cricket Stadium. The area draws corporate executives, government officials, and high-profile visitors who rely on discreet 5-star companion services.",
      landmarks: "The Landmark Hotel, VIP Road, Green Park Stadium, Civil Lines Post Office, Mega Mall, Café Coffee Day Civil Lines",
      character: "VIP hotel strip with excellent road connectivity and 24/7 security — ideal for same-day hotel suite bookings requiring strict discretion.",
    },
    "Swaroop Nagar": {
      intro: "Swaroop Nagar is Kanpur's most sought-after upscale residential enclave, situated near GSVM Medical College, fine dining restaurants, and high-end shopping complexes. The locality's tree-lined avenues and gated apartment blocks provide an ideal environment for private home-visit companion bookings.",
      landmarks: "GSVM Medical College, Swaroop Nagar Market, Hotel Crystal Inn, Gumti No. 5, Naveen Market",
      character: "High-end residential neighborhood with educated, affluent residents — bookings here are typically home-visit or hotel-room, emphasising absolute privacy.",
    },
    "Mall Road": {
      intro: "Mall Road is Kanpur's prime commercial and hospitality corridor — the stretch runs alongside the Ganga Canal and connects Civil Lines to the corporate business district. Premier hotels including Best Western Plus, Hotel Regenta Central, and several corporate guesthouses line this avenue, making it Kanpur's top destination for executive escort bookings.",
      landmarks: "Best Western Plus Kanpur, Regenta Central The Crystal, Ganga Canal View, Kanpur Central Kiosk area, The Mall Road shops",
      character: "Business-grade hotel corridor with round-the-clock footfall — companions delivered here maintain strict discretion and hotel-check-in etiquette.",
    },
    "Kakadeo": {
      intro: "Kakadeo is a dynamic, youthful hub adjacent to Kanpur's coaching institute belt and Mandakini Colony. With numerous paying-guest accommodations, student hostels, and modern apartment complexes, the area has the highest density of college model escort bookings in the city. Fast 45-minute doorstep delivery is routinely achieved in this well-connected sector.",
      landmarks: "Yatharth Hospital, Kakadeo Market, Mandakini Colony, SN Sen Boys Inter College nearby, Coaching cluster",
      character: "Young, energetic student belt — college model companions are the most requested here, with casual dating, dinner outings, and room visits predominating.",
    },
    "Govind Nagar": {
      intro: "Govind Nagar is Kanpur's extensive South-West commercial and residential sector, housing the city's largest textile and garment trading community. The area's mix of commercial establishments and upscale bungalow colonies creates demand for mature, independent companions available for both home visits and hotel dates.",
      landmarks: "Govind Nagar Market, RK Hospital, Juhi Crossing, GT Road access, Naya Purwa",
      character: "Active commercial-residential hybrid zone — mature independent companions and VIP escorts with incall accommodations are the most requested service here.",
    },
    "Kidwai Nagar": {
      intro: "Kidwai Nagar is a planned residential township developed with organised block layouts and wide internal roads, offering a quiet and confidential atmosphere for private companion meetings. The area is particularly popular among working professionals and government employees who prioritise complete discretion.",
      landmarks: "Kidwai Nagar Market, Kanpur Race Course nearby, Kanpur Zoological Park (Nana Rao), GT Road access",
      character: "Calm, planned residential colony — private home visits are the standard booking format; companions arrive in civilian attire without drawing attention.",
    },
    "Rawatpur": {
      intro: "Rawatpur is a fast-growing residential and transit zone located near Rawatpur Railway Station and the scenic Moti Jheel lake. The locality sees high transit visitor traffic, making same-day and short-notice companion bookings particularly common. Hotels and guesthouses near the station provide quick-access venues for outcall services.",
      landmarks: "Rawatpur Railway Station, Moti Jheel (Lake), BSNL Office, Rawatpur Crossing, Barracks area",
      character: "Transit-friendly locality — railway travellers, long-distance visitors, and transit guests constitute a major share of bookings here, requiring rapid 30-45 minute delivery.",
    },
    "Shyam Nagar": {
      intro: "Shyam Nagar is a well-established residential corridor running along the Grand Trunk Road (NH 19), providing excellent connectivity to all parts of Kanpur. The locality's mix of middle-class residential blocks and small commercial establishments makes it a popular location for confidential home-visit escort appointments.",
      landmarks: "GT Road (NH 19) access, Shyam Nagar Market, Nirala Nagar proximity, Saket Industries area",
      character: "GT Road residential corridor — accessible from all parts of the city, making it a common delivery zone for both incall and outcall companion bookings.",
    },
    "Saket Nagar": {
      intro: "Saket Nagar is a peaceful, upmarket suburban colony in South Kanpur characterised by wide roads, low-rise residential buildings, and a family-oriented atmosphere that paradoxically makes it ideal for completely discreet private companion dates. The quiet surroundings ensure total privacy for home-visit bookings.",
      landmarks: "Saket Nagar Park, Kanpur Memorial Church proximity, South Kanpur ring road access, nearby Panki Power Plant area",
      character: "Quiet suburban colony — bookings here are overwhelmingly home-visit with emphasis on unhurried, romantic companionship in a discreet residential setting.",
    },
    "Kanpur Cantt": {
      intro: "Kanpur Cantonment is among the largest and most prestigious military cantonments in Uttar Pradesh, encompassing the Army Area, Golf Club, Cantonment Board offices, and the Officers' Mess. The green, security-patrolled environment demands absolute discretion. Companion bookings here strictly require civilian attire and advance arrangement.",
      landmarks: "Army Area Cantonment, Kanpur Golf Club, Cantt Board Office, Cantonment Railway Station, Lal Imli area",
      character: "High-security military zone — companion delivery here requires advance planning and strict discretion; companions are dispatched in plain, unbranded civilian clothing.",
    },
    "Barra": {
      intro: "Barra is Kanpur's largest South-side township, spanning sectors Barra 1 through Barra 8 with a combined population exceeding 500,000 residents. The sprawling locality is home to major hospitals (Regency Hospital), the Central Jail Road corridor, and numerous modern apartment complexes. Its size and 24/7 activity make it one of Totta Elite's highest-volume delivery zones.",
      landmarks: "Regency Hospital Barra, Barra Bypass, Central Jail Road, Barra 6 Market, Sai Mandir complex",
      character: "Kanpur's largest southern township — 24/7 doorstep and hotel delivery available across all 8 sub-sectors; high volume of repeat-client and overnight bookings.",
    },
  };

  const info = areaContent[area] || {
    intro: `Totta Elite provides premium verified escort and companion services in ${area}, Kanpur (Pincode ${pincode}). We operate 24/7 with 100% Cash on Arrival and express 45-minute hotel and home delivery.`,
    landmarks: `${area} market, nearby localities`,
    character: `Active residential zone — verified companions available for same-day hotel and home bookings.`,
  };

  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>${area} Escorts — Kanpur</h1>
  <p>${info.intro}</p>
  <p>Totta Elite provides premium verified escort and companion services across <strong>${area}, Kanpur</strong> (Pincode ${pincode}). Our strict <strong>100% Cash on Arrival</strong> policy means you pay <em>only after</em> meeting your companion in person — zero advance deposit, zero registration fee, zero risk.</p>
  <h2>Local Area & Key Landmarks Near ${area}</h2>
  <p>Our companions are familiar with all major hotels, guesthouses, and residential addresses near: <strong>${info.landmarks}</strong>. Express 45-minute delivery is consistently achieved across this sector.</p>
  <p><em>${info.character}</em></p>
  <h2>Services Available in ${area} Kanpur</h2>
  <ul>
    <li><a href="/services/vip-escorts">VIP Escort Service ${area} Kanpur</a> — 5-star hotel companions for executive visitors</li>
    <li><a href="/services/luxury-escorts">Luxury 5-Star Escort ${area} Kanpur</a> — elite supermodel-class companions</li>
    <li><a href="/services/college-models">College Model Escort ${area} Kanpur</a> — youthful companions for casual dates</li>
    <li><a href="/services/independent">Independent Escort ${area} Kanpur</a> — self-managed companions, direct booking</li>
  </ul>
  <h2>Why Choose Totta Elite in ${area}?</h2>
  <ul>
    <li><strong>100% Genuine Profiles</strong> — Every companion is personally verified with real recent photographs</li>
    <li><strong>Zero Advance Deposit</strong> — Cash or UPI paid only after meeting your companion in ${area}</li>
    <li><strong>Express 45-Minute Delivery</strong> — Companions dispatched directly to your hotel or home in ${area}</li>
    <li><strong>Complete Privacy</strong> — Zero client records maintained; civilian-attire discreet arrival</li>
    <li><strong>24/7 Concierge</strong> — Booking helpline active round-the-clock, every day</li>
  </ul>
  <h2>Nearby Kanpur Areas</h2>
  <p><a href="/kanpur">All Kanpur Escort Services</a> | <a href="/kanpur/civil-lines">Civil Lines</a> | <a href="/kanpur/swaroop-nagar">Swaroop Nagar</a> | <a href="/kanpur/govind-nagar">Govind Nagar</a> | <a href="/kanpur/kakadeo">Kakadeo</a> | <a href="/kanpur/mall-road">Mall Road</a></p>
  <p>Book: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a> | <a href="https://wa.me/918523045235">WhatsApp</a></p>
</main>`;
}

function bodyLucknowArea(area, pincode) {
  // Per-locality unique content — landmarks, character, delivery context
  const areaContent = {
    "Gomti Nagar": {
      intro: "Gomti Nagar is Lucknow's premier corporate and luxury hospitality district, anchored by the Hyatt Regency, Novotel, Hilton Garden Inn, and Fairfield by Marriott along Vibhuti Khand and Gomti Nagar's main boulevard. The area is the city's business capital, hosting Fortune 500 companies, state government secretariats, and the Lucknow IT Park — resulting in constant demand for sophisticated VIP escort companionship.",
      landmarks: "Hyatt Regency Lucknow, Novotel Gomti Nagar, Hilton Garden Inn, Vibhuti Khand, Hazratganj–Gomti Nagar expressway, IT Park, Sahara Ganj proximity",
      character: "Lucknow's premium corporate hub — VIP escorts and 5-star hotel companions are the most requested service; clients are predominantly business executives, NRIs, and diplomatic visitors.",
    },
    "Hazratganj": {
      intro: "Hazratganj is Lucknow's historic heart — the Connaught Place of the City of Nawabs. The iconic Hazratganj Market, Taj Mahal Lucknow Hotel, State Government secretariat buildings, and the historic GPO define this heritage precinct. Visiting dignitaries, heritage tourists, lawyers, and government officials frequently request discreet companion services near Hazratganj's grand hotels.",
      landmarks: "Taj Mahal Lucknow (Hazratganj), Hazratganj Market, UP Government Secretariat, GPO Hazratganj, Vidhan Sabha area, Lulu Mall (nearby)",
      character: "Heritage commercial district with premium hotel presence — the Taj Hotel outcall corridor makes Hazratganj a flagship delivery zone for luxury and VIP companion bookings.",
    },
    "Indira Nagar": {
      intro: "Indira Nagar is Asia's largest planned residential colony, spanning over 15 sectors with a population of nearly one million residents. The colony hosts prominent educational institutions, hospitals (Medanta Lucknow, Sahara Hospital nearby), and a thriving retail ecosystem. Its sheer scale and residential density make home-visit escort bookings both extremely common and naturally discreet.",
      landmarks: "Medanta Hospital Lucknow (proximity), Sahara Hospital, Indira Nagar Market Sector C, Fun Republic Mall, SGPGI proximity",
      character: "Asia's largest residential colony — home-visit companion bookings are the predominant format here, benefiting from the anonymity of a densely populated urban residential setting.",
    },
    "Aliganj": {
      intro: "Aliganj is a major commercial and residential hub in North Lucknow, home to the Kapoorthala commercial complex, Lucknow's IT Crossing, and several prominent universities. The area blends student-quarter energy with established residential zones, creating demand for both college model companions and independent escort bookings.",
      landmarks: "Kapoorthala Complex, IT Crossing Aliganj, Lucknow University proximity, Aliganj Market, Lucknow Metro (Aliganj station), Nirala Nagar overlap",
      character: "Commercial-educational hybrid zone — college model and independent escort bookings predominate; the IT Crossing hotels see frequent executive overnight stays.",
    },
    "Alambagh": {
      intro: "Alambagh is Lucknow's southern transit gateway, adjacent to Charbagh Railway Station — one of the busiest railway junctions in North India — and the Lucknow Bus Terminal. The area serves as an entry point for inter-city travellers, making short-time hotel-room companion bookings the primary demand format here. Several mid-range hotels and transit lodges ring the Charbagh complex.",
      landmarks: "Charbagh Railway Station (Lucknow Junction), Lucknow Bus Terminal, Hotel Grand Heritage, Hotel City Centre, Alambagh Market",
      character: "High-traffic transit hub — railway and bus travellers constitute the majority of bookings; short-time 1-2 hour hotel visits are the standard format, with rapid 30-minute delivery regularly achieved.",
    },
    "Shaheed Path": {
      intro: "Shaheed Path is Lucknow's most aspirational luxury real estate corridor, running alongside the Shaheed Path Expressway from Amar Shaheed Path to the Golf City. Phoenix Palassio Mall — Lucknow's largest shopping destination — and Sushant Golf City villas define the luxury character of this corridor. High-net-worth individuals, corporate C-suite executives, and celebrity visitors residing in this precinct request only the most elite companion services.",
      landmarks: "Phoenix Palassio Mall, Sushant Golf City Villas, Omaxe Mahotsav, Lucknow Golf City, Renaissance Lucknow (nearby), Ekana Cricket Stadium",
      character: "Luxury lifestyle expressway corridor — ultra-premium VIP and luxury 5-star companion bookings dominate; the private villa and penthouse setting demands the highest tier of discretion.",
    },
    "Mahanagar": {
      intro: "Mahanagar is Lucknow's classical high-status residential neighbourhood, characterised by the wide avenues near Gole Market, the iconic Mahanagar police precinct, and long-established bungalow colonies. The area's old-money residential character attracts a clientele that values mature, independent companion bookings with complete privacy and zero risk.",
      landmarks: "Gole Market Lucknow, Mahanagar Market, Mahanagar Police Line, Nishatganj Bridge proximity, RDSO Colony",
      character: "Classic high-status residential neighbourhood — mature independent companions for private home and hotel visits are the most requested; discretion and repeat-client trust are paramount.",
    },
    "Gomti Nagar Extension": {
      intro: "Gomti Nagar Extension is Lucknow's newest luxury residential frontier — a rapidly developing riverfront district featuring modern high-rise apartment towers, the scenic Janeshwar Mishra Park (one of Asia's largest city parks), and premium commercial complexes. The area attracts young professionals, software engineers, and NRI investors, generating high demand for contemporary companion experiences.",
      landmarks: "Janeshwar Mishra Park, Gomti Riverfront Park, Rishita Manhattan, Supertech Cape Town towers, Gomti Nagar Extension commercial strip",
      character: "Modern riverfront luxury district — contemporary VIP and college model companion bookings are highly popular; apartment-block home visits and nearby hotel visits are the standard format.",
    },
    "Amausi Airport": {
      intro: "The Amausi Airport area encompasses the Chaudhary Charan Singh International Airport and the surrounding Bakshi Ka Talab locality. Transit hotels, airport layover lodges, and business guesthouses along the airport approach road see constant turnover of domestic and international travellers requiring rapid, confidential companion services. Totta Elite consistently delivers companions within 35-45 minutes to airport-area hotels.",
      landmarks: "Chaudhary Charan Singh International Airport (LKO), airport transit hotels, Bakshi Ka Talab area, Airport Road guesthouses, Outer Ring Road access",
      character: "Airport transit zone — short-time and overnight hotel bookings for airline crew, business travellers, and transit passengers; 35-45 minute rapid delivery is standard; companions understand airline-crew-style discretion.",
    },
  };

  const info = areaContent[area] || {
    intro: `Totta Elite provides premium verified escort and companion services in ${area}, Lucknow (Pincode ${pincode}). We operate 24/7 with 100% Cash on Arrival and express 45-minute hotel and home delivery.`,
    landmarks: `${area} market and surrounding localities`,
    character: `Active residential zone — verified companions available for same-day hotel and home bookings.`,
  };

  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>${area} Escorts — Lucknow</h1>
  <p>${info.intro}</p>
  <p>Totta Elite provides premium verified escort and companion services across <strong>${area}, Lucknow</strong> (Pincode ${pincode}). Our strict <strong>100% Cash on Arrival</strong> policy means you pay <em>only after</em> meeting your companion in person — zero advance deposit, zero registration fee, zero risk.</p>
  <h2>Local Area & Key Landmarks Near ${area}</h2>
  <p>Our companions are familiar with all major hotels, guesthouses, and residential addresses near: <strong>${info.landmarks}</strong>. Express 45-minute delivery is consistently achieved across this sector.</p>
  <p><em>${info.character}</em></p>
  <h2>Services Available in ${area} Lucknow</h2>
  <ul>
    <li><a href="/services/vip-escorts">VIP Escort Service ${area} Lucknow</a> — 5-star hotel companions for executive visitors</li>
    <li><a href="/services/luxury-escorts">Luxury 5-Star Escort ${area} Lucknow</a> — elite supermodel-class companions</li>
    <li><a href="/services/college-models">College Model Escort ${area} Lucknow</a> — youthful companions for casual dates</li>
    <li><a href="/services/independent">Independent Escort ${area} Lucknow</a> — self-managed companions, direct booking</li>
  </ul>
  <h2>Why Choose Totta Elite in ${area}?</h2>
  <ul>
    <li><strong>100% Genuine Profiles</strong> — Every companion is personally verified with real recent photographs</li>
    <li><strong>Zero Advance Deposit</strong> — Cash or UPI paid only after meeting your companion in ${area}</li>
    <li><strong>Express 45-Minute Delivery</strong> — Companions dispatched directly to your hotel or home in ${area}</li>
    <li><strong>Complete Privacy</strong> — Zero client records maintained; civilian-attire discreet arrival</li>
    <li><strong>24/7 Concierge</strong> — Booking helpline active round-the-clock, every day</li>
  </ul>
  <h2>Nearby Lucknow Areas</h2>
  <p><a href="/lucknow">All Lucknow Escort Services</a> | <a href="/lucknow/gomti-nagar">Gomti Nagar</a> | <a href="/lucknow/hazratganj">Hazratganj</a> | <a href="/lucknow/indira-nagar">Indira Nagar</a> | <a href="/lucknow/aliganj">Aliganj</a> | <a href="/lucknow/shaheed-path">Shaheed Path</a></p>
  <p>Book: <a href="tel:+918523045235">+91 8523045235</a> | <a href="tel:+919621326466">+91 9621326466</a> | <a href="https://wa.me/918523045235">WhatsApp</a></p>
</main>`;
}

function getStaticBody(page) {
  switch (page.bodyType) {
    case "home":         return bodyHome();
    case "kanpur-hub":   return bodyKanpurHub();
    case "lucknow-hub":  return bodyLucknowHub();
    case "about":        return bodyAbout();
    case "contact":      return bodyContact();
    case "reviews":      return bodyReviews();
    case "faq":          return bodyFaq();
    case "service":      return bodyService(page.serviceType || "VIP");
    case "kanpur-area":  return bodyKanpurArea(page.area, page.pincode);
    case "lucknow-area": return bodyLucknowArea(page.area, page.pincode);
    default:             return "";
  }
}

// ─── HTML injection helpers ────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildRouteKeywords(page) {
  if (page.bodyType === "kanpur-area" && page.area) {
    const a = page.area.toLowerCase();
    return `${a} escorts kanpur, ${a} call girls kanpur, escort in ${a} kanpur, ${a} kanpur ${page.pincode || ""} escort, cash on arrival escort ${a}, verified call girl ${a}`;
  }
  if (page.bodyType === "lucknow-area" && page.area) {
    const a = page.area.toLowerCase();
    return `${a} escorts lucknow, ${a} call girls lucknow, escort in ${a} lucknow, ${a} lucknow ${page.pincode || ""} escort, cash on arrival escort ${a}, verified call girl ${a}`;
  }
  if (page.bodyType === "kanpur-hub") {
    return "kanpur escorts, escort in kanpur, kanpur call girls, kanpur escort service, civil lines escort kanpur, swaroop nagar call girls, kakadeo escorts, mall road escort kanpur, cash on arrival escort kanpur";
  }
  if (page.bodyType === "lucknow-hub") {
    return "lucknow escorts, escort in lucknow, lucknow call girls, lucknow escort service, gomti nagar escort, hazratganj call girls, indira nagar escort lucknow, shaheed path escort, cash on arrival escort lucknow";
  }
  if (page.bodyType === "service" && page.serviceType) {
    const s = page.serviceType.toLowerCase();
    return `${s} escorts kanpur, ${s} escorts lucknow, ${s} call girls kanpur, ${s} companion service, verified ${s} escort, cash on arrival ${s} escort`;
  }
  return null;
}

function buildBreadcrumbSchema(page) {
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
  ];
  if (page.bodyType === "kanpur-area" && page.area) {
    items.push({ "@type": "ListItem", position: 2, name: "Kanpur Escorts", item: `${BASE}/kanpur` });
    items.push({ "@type": "ListItem", position: 3, name: `${page.area} Escorts`, item: `${BASE}${page.route}` });
  } else if (page.bodyType === "lucknow-area" && page.area) {
    items.push({ "@type": "ListItem", position: 2, name: "Lucknow Escorts", item: `${BASE}/lucknow` });
    items.push({ "@type": "ListItem", position: 3, name: `${page.area} Escorts`, item: `${BASE}${page.route}` });
  } else if (page.route !== "/") {
    items.push({ "@type": "ListItem", position: 2, name: page.h1, item: `${BASE}${page.route}` });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

const ANCHOR_REDIRECT_ROUTES = new Set(["/about", "/contact", "/reviews", "/pricing", "/terms", "/profiles", "/services", "/kanpur-escorts", "/lucknow-escorts"]);

function injectSEO(html, page) {
  const { route, title, description } = page;
  const isAnchorRedirect = ANCHOR_REDIRECT_ROUTES.has(route);
  const canonical = isAnchorRedirect ? `${BASE}/` : `${BASE}${route}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanonical = escapeHtml(canonical);

  // Title tag
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
  // Meta description
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/,  `$1${safeDesc}$2`);
  // Anchor-redirect routes: mark noindex, follow so GSC does not report duplicate/canonical mismatch
  if (isAnchorRedirect) {
    html = html.replace(
      /(<meta\s+name="robots"\s+content=")[^"]*(")/,
      `$1noindex, follow$2`
    );
  }
  // Route-specific Meta keywords
  const routeKeywords = buildRouteKeywords(page);
  if (routeKeywords) {
    html = html.replace(
      /(<meta\s+name="keywords"\s+content=")[^"]*(")/s,
      `$1${escapeHtml(routeKeywords)}$2`
    );
  }
  // Canonical — remove existing, inject fresh before </head>
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/g, "");
  const breadcrumbTag =
    route !== "/" && !isAnchorRedirect
      ? `\n  <script type="application/ld+json">${JSON.stringify(buildBreadcrumbSchema(page))}</script>`
      : "";
  html = html.replace("</head>", `  <link rel="canonical" href="${canonical}" />${breadcrumbTag}\n</head>`);
  // Open Graph
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/g,       `$1${safeTitle}$2`);
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/g, `$1${safeDesc}$2`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/g,         `$1${safeCanonical}$2`);
  // Twitter
  html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/g,       `$1${safeTitle}$2`);
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/g, `$1${safeDesc}$2`);

  // ── Static body content ──────────────────────────────────────────────────
  // Insert semantic HTML BEFORE the SPA root div so Googlebot reads real
  // content even in a no-JS / first-paint scenario. A tiny inline script
  // hides the static block and shows the React root once JS loads.
  const staticBody = getStaticBody(page);
  if (staticBody) {
    const seoBlock =
      `<div id="seo-content">${staticBody}</div>\n` +
      `  <script>` +
      `(function(){function h(){` +
      `var s=document.getElementById('seo-content');` +
      `if(s)s.style.display='none';}` +
      `if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',h);}` +
      `else{h();}` +
      `})();` +
      `</script>\n  `;
    // Insert seo block right before <div id="root">
    html = html.replace('<div id="root">', seoBlock + '<div id="root">');
  }

  return html;
}

// ─── Main build loop ───────────────────────────────────────────────────────
const shellPath = path.join(DIST, "index.html");
if (!fs.existsSync(shellPath)) {
  console.error(`[prerender] ERROR: ${shellPath} not found. Run pnpm build first.`);
  process.exit(1);
}
const shellHtml = fs.readFileSync(shellPath, "utf8");
let ok = 0, fail = 0;

for (const page of routes) {
  try {
    const html = injectSEO(shellHtml, page);
    const outDir = page.route === "/" ? DIST : path.join(DIST, ...page.route.split("/").filter(Boolean));
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, "index.html");
    fs.writeFileSync(outFile, html, "utf8");
    const written = fs.readFileSync(outFile, "utf8");
    const expectedCanonical = ANCHOR_REDIRECT_ROUTES.has(page.route) ? `${BASE}/` : BASE + page.route;
    if (written.includes(`href="${expectedCanonical}"`) && written.includes(escapeHtml(page.title.substring(0, 30)))) {
      console.log(`[prerender] OK  ${page.route}`); ok++;
    } else {
      console.warn(`[prerender] WARN incomplete: ${page.route}`); fail++;
    }
  } catch (e) {
    console.error(`[prerender] ERROR ${page.route}: ${e.message}`); fail++;
  }
}
// Generate static 404.html for real HTTP 404 responses
try {
  let notFoundHtml = shellHtml.replace(/<title>[^<]*<\/title>/, "<title>404 Page Not Found | Totta Elite</title>");
  notFoundHtml = notFoundHtml.replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, "$1noindex, nofollow$2");
  notFoundHtml = notFoundHtml.replace(
    '<div id="root">',
    '<div id="seo-content"><main style="padding:48px 24px;text-align:center;color:#f6f3ee;background:#08070b"><h1>404 — Page Not Found</h1><p>The page you requested does not exist. <a href="/" style="color:#dfb76c">Return to Home</a></p></main></div>\n  <div id="root">'
  );
  fs.writeFileSync(path.join(DIST, "404.html"), notFoundHtml, "utf8");
  console.log("[prerender] OK  /404.html");
} catch (e) {
  console.error(`[prerender] ERROR /404.html: ${e.message}`);
}

console.log(`\n[prerender] ${ok} OK, ${fail} failed.`);
if (fail > 0) process.exit(1);
