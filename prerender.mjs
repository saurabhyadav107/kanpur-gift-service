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
const BASE = "https://kanpureliteservice.com";

// ─── Per-route SEO data ────────────────────────────────────────────────────
const routes = [
  {
    route: "/",
    title: "Totta Elite — Kanpur Companion Directory & Private Enquiry",
    description: "Adult (18+) companion directory in Kanpur with private phone and WhatsApp enquiry, transparent pay-on-arrival pricing, and hotel or residential outcall scheduling.",
    h1: "Kanpur Companion Directory — Totta Elite",
    bodyType: "home",
  },
  {
    route: "/kanpur",
    title: "Kanpur Escorts & VIP Companion Service | Totta Elite",
    description: "Discreet 18+ companion and escort directory for Kanpur — Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, and South Kanpur. Private Enquiry, zero advance. Call +91 8398855626.",
    h1: "Kanpur Escorts & Call Girls Service",
    bodyType: "kanpur-hub",
  },
  {
    route: "/about",
    title: "About Totta Elite | Kanpur Companion Directory Standards",
    description: "Learn about Totta Elite in Kanpur — operating standards, 18+ adult screening, private enquiry communication, and pay-on-arrival booking policy.",
    h1: "About Totta Elite — Kanpur Companion Directory",
    bodyType: "about",
  },
  {
    route: "/contact",
    title: "Contact Totta Elite Kanpur | Booking & Issue Reporting Helpline",
    description: "Contact Totta Elite in Kanpur at +91 8398855626 or +91 8127690552 for private booking enquiries, arrival timing confirmation, or issue reporting.",
    h1: "Contact Totta Elite — Kanpur Booking Helpline",
    bodyType: "contact",
  },
  {
    route: "/reviews",
    title: "Client Feedback — Kanpur | Totta Elite",
    description: "Read recent client feedback on Totta Elite companion bookings in Kanpur — communication, punctuality, and pay-on-arrival policy.",
    h1: "Client Feedback — Totta Elite Kanpur",
    bodyType: "reviews",
  },
  {
    route: "/faq",
    title: "FAQ — Companion Booking Kanpur | Totta Elite",
    description: "Answers on Kanpur companion bookings: pay-on-arrival policy, arrival timing, 18+ eligibility, privacy practices, and cancellation expectations.",
    h1: "Frequently Asked Questions — Totta Elite Kanpur",
    bodyType: "faq",
  },
  {
    route: "/pricing",
    title: "Pricing & Booking Terms (INR) — Kanpur | Totta Elite",
    description: "Transparent INR rates for Kanpur companions: starting ₹5,000 (1-2 hrs), ₹10,000 (3-4 hrs), ₹18,000 (Full Night), with pay-on-arrival Private Enquiry terms.",
    h1: "Companion Pricing & Booking Terms — Totta Elite",
    bodyType: "home",
  },
  {
    route: "/terms",
    title: "Terms, Privacy & Safety Policy | Totta Elite",
    description: "Terms of service, 18+ adult consent requirements, privacy practices, safety screening, and issue-reporting details for Totta Elite Kanpur.",
    h1: "Terms, Privacy & Safety Policy — Totta Elite",
    bodyType: "about",
  },
  {
    route: "/profiles",
    title: "Verified Companion Profiles — Kanpur | Totta Elite",
    description: "Browse verified companion profiles in Kanpur. private enquiry and discreet scheduling. Call +91 8398855626.",
    h1: "Verified Companion Profiles — Kanpur",
    bodyType: "home",
  },
  {
    route: "/services",
    title: "VIP Companion Services — Kanpur | Totta Elite",
    description: "VIP, Luxury, College Model, and Independent companion services in Kanpur. Private Enquiry. Call +91 8398855626.",
    h1: "VIP Companion Services — Kanpur",
    bodyType: "home",
  },
  {
    route: "/kanpur-escorts",
    title: "Kanpur Escorts — Verified Call Girls | Totta Elite",
    description: "Verified Kanpur escort service across Civil Lines, Swaroop Nagar, Kakadeo & Mall Road. Private Enquiry. Call +91 8398855626.",
    h1: "Kanpur Escorts — Verified Call Girls & Companions",
    bodyType: "kanpur-hub",
  },
  {
    route: "/services/vip-escorts",
    title: "VIP Escort Service Kanpur | Totta Elite",
    description: "VIP escort service in Kanpur — verified companions for luxury hotel stays, private dinners & executive dates. Private Enquiry. Call +91 8398855626.",
    h1: "VIP Escort Service — Kanpur",
    bodyType: "service",
    serviceType: "VIP",
  },
  {
    route: "/services/college-models",
    title: "College Girl Escorts Kanpur | Totta Elite",
    description: "Verified college model escorts in Kanpur for casual dates, hotel visits & home appointments. private enquiry and discreet scheduling. Call +91 8398855626.",
    h1: "College Model Escorts — Kanpur",
    bodyType: "service",
    serviceType: "College Model",
  },
  {
    route: "/services/independent",
    title: "Independent Escorts Kanpur | Totta Elite",
    description: "Independent escorts in Kanpur — verified companions for private hotel and home dates. Private Enquiry. Call +91 8398855626.",
    h1: "Independent Escorts — Kanpur",
    bodyType: "service",
    serviceType: "Independent",
  },
  {
    route: "/services/luxury-escorts",
    title: "Luxury 5-Star Escorts Kanpur | Totta Elite",
    description: "Luxury 5-star escorts in Kanpur — elite supermodel companions for VIP hotel suites and events. Private Enquiry. Call +91 8398855626.",
    h1: "Luxury 5-Star Escorts — Kanpur",
    bodyType: "service",
    serviceType: "Luxury",
  },
  // Kanpur Localities
  { route: "/kanpur/civil-lines",     title: "Civil Lines Escorts Kanpur | Call +91 8398855626",         description: "Civil Lines escorts & call girls in Kanpur — verified VIP companions, zero advance deposit, scheduled hotel delivery. Call +91 8398855626.",      h1: "Civil Lines Escorts — Kanpur",     bodyType: "kanpur-area", area: "Civil Lines",     pincode: "208001" },
  { route: "/kanpur/swaroop-nagar",   title: "Swaroop Nagar Escorts Kanpur | Call +91 8398855626",       description: "Swaroop Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express scheduled home delivery. Call +91 8398855626.",    h1: "Swaroop Nagar Escorts — Kanpur",   pincode: "208002", bodyType: "kanpur-area", area: "Swaroop Nagar" },
  { route: "/kanpur/govind-nagar",    title: "Govind Nagar Escorts Kanpur | Call +91 8398855626",        description: "Govind Nagar escorts & call girls in Kanpur — verified companions, Private Enquiry, express scheduled hotel delivery. Call +91 8398855626.",   h1: "Govind Nagar Escorts — Kanpur",    pincode: "208006", bodyType: "kanpur-area", area: "Govind Nagar" },
  { route: "/kanpur/kakadeo",         title: "Kakadeo Escorts & Call Girls Kanpur | Totta Elite",         description: "Kakadeo escorts & call girls in Kanpur — verified college models, zero advance deposit, express scheduled home delivery. Call +91 8398855626.",    h1: "Kakadeo Escorts — Kanpur",         pincode: "208025", bodyType: "kanpur-area", area: "Kakadeo" },
  { route: "/kanpur/kidwai-nagar",    title: "Kidwai Nagar Escorts Kanpur | Call +91 8398855626",        description: "Kidwai Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express scheduled hotel delivery. Call +91 8398855626.",   h1: "Kidwai Nagar Escorts — Kanpur",    pincode: "208011", bodyType: "kanpur-area", area: "Kidwai Nagar" },
  { route: "/kanpur/mall-road",       title: "Mall Road Escorts & Call Girls Kanpur | Totta Elite",       description: "Mall Road escorts & call girls in Kanpur — verified VIP companions, zero advance deposit, express scheduled hotel delivery. Call +91 8398855626.",   h1: "Mall Road Escorts — Kanpur",       pincode: "208001", bodyType: "kanpur-area", area: "Mall Road" },
  { route: "/kanpur/rawatpur",        title: "Rawatpur Escorts & Call Girls Kanpur | Totta Elite",        description: "Rawatpur escorts & call girls in Kanpur — verified companions, Private Enquiry, express scheduled hotel delivery. Call +91 8398855626.",      h1: "Rawatpur Escorts — Kanpur",        pincode: "208019", bodyType: "kanpur-area", area: "Rawatpur" },
  { route: "/kanpur/shyam-nagar",     title: "Shyam Nagar Escorts Kanpur | Call +91 8398855626",         description: "Shyam Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express scheduled hotel delivery. Call +91 8398855626.",    h1: "Shyam Nagar Escorts — Kanpur",     pincode: "208013", bodyType: "kanpur-area", area: "Shyam Nagar" },
  { route: "/kanpur/saket-nagar",     title: "Saket Nagar Escorts Kanpur | Call +91 8398855626",         description: "Saket Nagar escorts & call girls in Kanpur — verified companions, zero advance deposit, express scheduled home delivery. Call +91 8398855626.",     h1: "Saket Nagar Escorts — Kanpur",     pincode: "208014", bodyType: "kanpur-area", area: "Saket Nagar" },
  { route: "/kanpur/kanpur-cantt",    title: "Kanpur Cantt Escorts & Call Girls | Totta Elite",          description: "Kanpur Cantt escorts & call girls — verified companions, zero advance deposit, strict privacy, discreet hotel and residential outcalls. Call +91 8398855626.",   h1: "Kanpur Cantt Escorts",             pincode: "208004", bodyType: "kanpur-area", area: "Kanpur Cantt" },
  { route: "/kanpur/barra",           title: "Barra Escorts & Call Girls Kanpur | Totta Elite",          description: "Barra escorts & call girls in Kanpur — verified companions, Private Enquiry, express scheduled hotel delivery. Call +91 8398855626.",      h1: "Barra Escorts — Kanpur",           pincode: "208027", bodyType: "kanpur-area", area: "Barra" },
];

// ─── Static body HTML generators ──────────────────────────────────────────
function bodyHome() {
  return `<main>
  <header>
    <h1>Kanpur Escorts — Premier VIP Companion Service</h1>
    <p>Verified companions across Kanpur with <strong>Private Enquiry</strong>, zero advance deposit, and scheduled hotel delivery.</p>
    <p>Helpline 1: <a href="tel:+918398855626">+91 8398855626</a> | Helpline 2: <a href="tel:+918127690552">+91 8127690552</a> | <a href="https://wa.me/918398855626">WhatsApp</a></p>
    <nav aria-label="Primary Links">
      <a href="/kanpur">Kanpur Escorts</a> | <a href="/pricing">Pricing (INR)</a> | <a href="/about">About Us</a> | <a href="/contact">Contact</a> | <a href="/terms">Terms &amp; Legal</a> | <a href="/faq">FAQ</a> | <a href="/reviews">Reviews</a>
    </nav>
    <form toolname="search_companions" tooldescription="Search verified companions in Kanpur by city, locality, or category." action="/profiles" method="get">
      <input type="search" name="query" placeholder="Search Kanpur locality..." aria-label="Search companions" />
      <button type="submit">Search</button>
    </form>
  </header>
  <section>
    <h2>Transparent Pricing (Private Enquiry)</h2>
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
      <li><a href="/services/luxury-escorts">Luxury 5-Star Escorts</a> — Landmark Kanpur, Best Western Plus, Royal Cliff</li>
      <li><a href="/services/college-models">College Models</a> — Swaroop Nagar, Kakadeo, Indira Nagar, Hazratganj</li>
      <li><a href="/services/independent">Independent Companions</a> — Direct private appointments</li>
    </ul>
  </section>
  <section>
    <h2>Coverage: Kanpur</h2>
    <p><strong>Kanpur (208001–208027):</strong> Civil Lines, Swaroop Nagar, Mall Road, Kakadeo, Govind Nagar, Kidwai Nagar, Rawatpur, Kanpur Cantt, Shyam Nagar, Saket Nagar, Barra.</p>
  </section>
  <footer>
    <p>Totta Elite • Civil Lines, Kanpur • Helpline: +91 8398855626 • 18+ Adults Only</p>
  </footer>
</main>`;
}

function bodyKanpurHub() {
  return `<main>
  <h1>Kanpur Escorts &amp; Call Girls Service</h1>
  <p>Discreet 18+ companion directory for Kanpur, Uttar Pradesh — covering Civil Lines, Mall Road, Swaroop Nagar, Kakadeo, and South Kanpur. Private Enquirywith zero advance deposit. Call <a href="tel:+918398855626">+91 8398855626</a> or <a href="https://wa.me/918398855626">WhatsApp</a>.</p>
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
  <p>Enquire now: <a href="tel:+918398855626">+91 8398855626</a> | <a href="tel:+918127690552">+91 8127690552</a> | <a href="https://wa.me/918398855626">WhatsApp Kanpur Desk</a></p>
</main>`;
}


function bodyAbout() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>About Totta Elite — Kanpur Escorts Agency</h1>
  <p>Totta Elite is North India's most trusted premium escort and companion agency, serving clients across <strong>Kanpur</strong> since inception. We operate on a strict <strong>Private Enquiry</strong> policy — you never pay in advance. Our mission is to connect verified, genuine companions with discerning clients in a fully discreet and professional manner.</p>
  <h2>Our Commitment</h2>
  <ul>
    <li><strong>Zero Advance Payment</strong> — Pay only after meeting your companion in person.</li>
    <li><strong>Verified Profiles</strong> — Every companion is personally verified with genuine photos.</li>
    <li><strong>Complete Discretion</strong> — We maintain zero client records. All bookings are strictly confidential.</li>
    <li><strong>discreet outcall arrangements</strong> — Companions arrive at your hotel room or residence by scheduled appointment.</li>
    <li><strong>Availability</strong> — Our concierge team is available round the clock, every day of the year.</li>
  </ul>
  <h2>Coverage Areas</h2>
  <p>We serve <a href="/kanpur">Kanpur</a> (Civil Lines, Swaroop Nagar, Govind Nagar, Kakadeo, Mall Road, Kidwai Nagar, Rawatpur, Shyam Nagar, Saket Nagar, Kanpur Cantt, Barra).</p>
  <p>Contact us: <a href="tel:+918398855626">+91 8398855626</a> | <a href="tel:+918127690552">+91 8127690552</a></p>
</main>`;
}

function bodyContact() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Contact Totta Elite — Concierge Escort Booking Helpline</h1>
  <p>Reach Totta Elite's VIP concierge team any time of the day or night to book verified companions in Kanpur.</p>
  <h2>Booking Helplines</h2>
  <ul>
    <li>Helpline 1: <a href="tel:+918398855626">+91 8398855626</a></li>
    <li>Helpline 2: <a href="tel:+918127690552">+91 8127690552</a></li>
    <li>WhatsApp 1: <a href="https://wa.me/918398855626">WhatsApp +91 8398855626</a></li>
    <li>WhatsApp 2: <a href="https://wa.me/918398855626">WhatsApp +91 8127690552</a></li>
  </ul>
  <h2>Service Areas</h2>
  <p>Kanpur: <a href="/kanpur/civil-lines">Civil Lines</a>, <a href="/kanpur/swaroop-nagar">Swaroop Nagar</a>, <a href="/kanpur/govind-nagar">Govind Nagar</a>, <a href="/kanpur/kakadeo">Kakadeo</a>, <a href="/kanpur/mall-road">Mall Road</a></p>
  <p>Available 24 hours a day, 7 days a week. Private Enquiry— no advance payment.</p>
</main>`;
}

function bodyReviews() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Client Reviews &amp; Testimonials — Totta Elite Escorts</h1>
  <p>Read authentic feedback from verified clients of Totta Elite's escort and companion services across Kanpur. We have served over 3,890 satisfied clients with an average rating of 4.9 out of 5.</p>
  <h2>What Clients Say</h2>
  <ul>
    <li><strong>Punctuality</strong> — Companions arrive within the promised scheduled window.</li>
    <li><strong>Genuine Profiles</strong> — Profile photos match the companion exactly.</li>
    <li><strong>Private Enquiry</strong> — Zero advance scam risk — clients only pay in person.</li>
    <li><strong>Discretion</strong> — Staff maintain complete professionalism and confidentiality.</li>
    <li><strong>Service Quality</strong> — VIP, luxury, college model, and independent companion categories.</li>
  </ul>
  <p>Book your experience: <a href="tel:+918398855626">+91 8398855626</a> | <a href="tel:+918127690552">+91 8127690552</a></p>
</main>`;
}

function bodyFaq() {
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>Frequently Asked Questions — Totta Elite Escorts</h1>
  <dl>
    <dt><strong>How can I book an escort service in Kanpur?</strong></dt>
    <dd>Call <a href="tel:+918398855626">+91 8398855626</a> or <a href="tel:+918127690552">+91 8127690552</a>, or send a WhatsApp message. Our Concierge shares verified profile previews and arranges discreet hotel and residential outcalls.</dd>
    <dt><strong>Is advance payment required?</strong></dt>
    <dd>No. Totta Elite operates on a strict Private Enquirypolicy. You pay nothing until meeting your companion in person.</dd>
    <dt><strong>Which areas do you cover in Kanpur?</strong></dt>
    <dd>Civil Lines, Swaroop Nagar, Govind Nagar, Kidwai Nagar, Kakadeo, Rawatpur, Mall Road, Shyam Nagar, Saket Nagar, Kanpur Cantt, Barra.</dd>
    <dt><strong>How fast will the companion arrive?</strong></dt>
    <dd>Companions typically arrive within promptly upon booking confirmation of booking confirmation.</dd>
    <dt><strong>How is client privacy protected?</strong></dt>
    <dd>All bookings are strictly confidential. We maintain zero client records and companions arrive in discreet civilian attire.</dd>
  </dl>
  <p>More questions? Call <a href="tel:+918398855626">+91 8398855626</a> anytime.</p>
</main>`;
}

function bodyService(type) {
  const descriptions = {
    "VIP":          { desc: "Our VIP escort service provides high-class verified companions for luxury hotel stays, private dinners, and exclusive business appointments. All VIP companions are personally verified, professionally trained, and available for incall and outcall bookings.", tags: "VIP Escort, 5-Star Hotel Escort, Executive Companion, High-Profile Companion" },
    "College Model":{ desc: "Our college model escort service features verified young companions for casual dates, party outings, and home visits. All profiles are genuine with real photographs, available for incall and outcall at zero advance payment.", tags: "College Girl Escort, Young Companion, Party Escort, Casual Date Escort" },
    "Independent":  { desc: "Our independent escort category features self-managed verified companions who accept direct bookings for private hotel visits, home dates, and overnight stays. Zero middleman, genuine direct contact at zero advance.", tags: "Independent Escort, Direct Booking, Self-Managed Companion" },
    "Luxury":       { desc: "Our luxury 5-star escort service features elite high-profile companions for executive hotel suites, corporate events, black-tie dinners, and exclusive private bookings. The highest tier of companionship available in Kanpur.", tags: "Luxury Escort, 5-Star Escort, Elite Companion, Supermodel Escort" },
  };
  const info = descriptions[type] || descriptions["VIP"];
  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>${type} Escort Service — Kanpur</h1>
  <p>${info.desc}</p>
  <h2>Available In</h2>
  <ul>
    <li><a href="/kanpur">${type} Escorts Kanpur</a> — Civil Lines, Swaroop Nagar, Govind Nagar, Kakadeo, Mall Road</li>
  </ul>
  <h2>Service Features</h2>
  <ul>
    <li>Private Enquiry— zero advance payment</li>
    <li>Verified genuine profiles</li>
    <li>discreet outcall arrangements</li>
    <li>Booking concierge</li>
    <li>Complete discretion guaranteed</li>
  </ul>
  <p>Book now: <a href="tel:+918398855626">+91 8398855626</a> | <a href="tel:+918127690552">+91 8127690552</a></p>
</main>`;
}

function bodyKanpurArea(area, pincode) {
  // Per-locality unique content — landmarks, character, delivery context
  const areaContent = {
    "Civil Lines": {
      intro: "Civil Lines is Kanpur's prestigious administrative and hotel district, home to The Landmark Hotel on The Mall Road, Hotel Royal Cliff, Best Western Plus, and the historic Green Park Cricket Stadium. The area draws corporate executives, government officials, and high-profile visitors who rely on discreet 5-star companion services.",
      landmarks: "The Landmark Hotel, VIP Road, Green Park Stadium, Civil Lines Post Office, Mega Mall, Café Coffee Day Civil Lines",
      character: "VIP hotel strip with excellent road connectivity and Concierge security — ideal for same-day hotel suite bookings requiring strict discretion.",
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
      intro: "Kakadeo is a dynamic, youthful hub adjacent to Kanpur's coaching institute belt and Mandakini Colony. With numerous paying-guest accommodations, student hostels, and modern apartment complexes, the area has the highest density of college model escort bookings in the city. Fast discreet outcall arrangements is routinely achieved in this well-connected sector.",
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
      character: "Transit-friendly locality — railway travellers, long-distance visitors, and transit guests constitute a major share of bookings here, requiring rapid 30-discreet outcall arrangements.",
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
      intro: "Barra is Kanpur's largest South-side township, spanning sectors Barra 1 through Barra 8 with a combined population exceeding 500,000 residents. The sprawling locality is home to major hospitals (Regency Hospital), the Central Jail Road corridor, and numerous modern apartment complexes. Its size and Concierge activity make it one of Totta Elite's highest-volume delivery zones.",
      landmarks: "Regency Hospital Barra, Barra Bypass, Central Jail Road, Barra 6 Market, Sai Mandir complex",
      character: "Kanpur's largest southern township — Concierge doorstep and hotel delivery available across all 8 sub-sectors; high volume of repeat-client and overnight bookings.",
    },
  };

  const info = areaContent[area] || {
    intro: `Totta Elite provides premium verified escort and companion services in ${area}, Kanpur (Pincode ${pincode}). We operate Concierge with Private Enquiryand discreet hotel and residential outcalls.`,
    landmarks: `${area} market, nearby localities`,
    character: `Active residential zone — verified companions available for same-day hotel and home bookings.`,
  };

  return `
<main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px">
  <h1>${area} Escorts — Kanpur</h1>
  <p>${info.intro}</p>
  <p>Totta Elite provides premium verified escort and companion services across <strong>${area}, Kanpur</strong> (Pincode ${pincode}). Our strict <strong>Private Enquiry</strong> policy means you pay <em>only after</em> meeting your companion in person — zero advance deposit, zero registration fee, zero risk.</p>
  <h2>Local Area & Key Landmarks Near ${area}</h2>
  <p>Our companions are familiar with all major hotels, guesthouses, and residential addresses near: <strong>${info.landmarks}</strong>. discreet hotel and residential outcalls is consistently achieved across this sector.</p>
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
    <li><strong>discreet hotel and residential outcalls</strong> — Companions dispatched directly to your hotel or home in ${area}</li>
    <li><strong>Complete Privacy</strong> — Zero client records maintained; civilian-attire discreet arrival</li>
    <li><strong>Concierge</strong> — Booking helpline active round-the-clock, every day</li>
  </ul>
  <h2>Nearby Kanpur Areas</h2>
  <p><a href="/kanpur">All Kanpur Escort Services</a> | <a href="/kanpur/civil-lines">Civil Lines</a> | <a href="/kanpur/swaroop-nagar">Swaroop Nagar</a> | <a href="/kanpur/govind-nagar">Govind Nagar</a> | <a href="/kanpur/kakadeo">Kakadeo</a> | <a href="/kanpur/mall-road">Mall Road</a></p>
  <p>Book: <a href="tel:+918398855626">+91 8398855626</a> | <a href="tel:+918127690552">+91 8127690552</a> | <a href="https://wa.me/918398855626">WhatsApp</a></p>
</main>`;
}

function getStaticBody(page) {
  switch (page.bodyType) {
    case "home":         return bodyHome();
    case "kanpur-hub":   return bodyKanpurHub();
    case "about":        return bodyAbout();
    case "contact":      return bodyContact();
    case "reviews":      return bodyReviews();
    case "faq":          return bodyFaq();
    case "service":      return bodyService(page.serviceType || "VIP");
    case "kanpur-area":  return bodyKanpurArea(page.area, page.pincode);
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
    return `${a} escorts kanpur, ${a} call girls kanpur, escort in ${a} kanpur, ${a} kanpur ${page.pincode || ""} escort, Private Enquiry escort ${a}, verified call girl ${a}`;
  }
  if (page.bodyType === "kanpur-hub") {
    return "kanpur escorts, escort in kanpur, kanpur call girls, kanpur escort service, civil lines escort kanpur, swaroop nagar call girls, kakadeo escorts, mall road escort kanpur, Private Enquiry escort kanpur";
  }
  if (page.bodyType === "service" && page.serviceType) {
    const s = page.serviceType.toLowerCase();
    return `${s} escorts kanpur, ${s} call girls kanpur, ${s} companion service, verified ${s} escort, Private Enquiry ${s} escort`;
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
  } else if (page.route !== "/") {
    items.push({ "@type": "ListItem", position: 2, name: page.h1, item: `${BASE}${page.route}` });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

const ANCHOR_REDIRECT_ROUTES = new Set(["/about", "/contact", "/reviews", "/pricing", "/terms", "/profiles", "/services", "/kanpur-escorts"]);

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
