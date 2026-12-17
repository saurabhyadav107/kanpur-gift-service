import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = "https://totta.kanpureliteservice.com";

// ── Cache for file lastmod dates from git ──────────────────────────────────
const dateCache = new Map();

function getLastMod(filePath) {
  if (!filePath) return "2026-08-31";
  if (dateCache.has(filePath)) return dateCache.get(filePath);

  let date = "";
  try {
    const fullPath = path.resolve(__dirname, filePath);
    const gitDate = execSync(`git log -1 --format=%cs -- "${fullPath}"`, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
      date = gitDate;
    }
  } catch {
    // Git not available or file uncommitted
  }

  if (!date) {
    try {
      const fullPath = path.resolve(__dirname, filePath);
      const stat = fs.statSync(fullPath);
      date = stat.mtime.toISOString().split("T")[0];
    } catch {
      date = "2026-08-31";
    }
  }

  dateCache.set(filePath, date);
  return date;
}

// ── Escape XML text ────────────────────────────────────────────────────────
function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// ── 27 Canonical Indexable Routes ──────────────────────────────────────────
// NOTE: Anchor-only routes (/about, /contact, /reviews, /faq, /profiles)
// are intentionally excluded because they redirect to anchors on the homepage.
const sitemapRoutes = [
  // 1. Home
  {
    path: "/",
    sourceFile: "client/src/pages/Home.tsx",
    changefreq: "weekly",
    priority: "1.0",
    images: [
      { loc: "/images/301.jpg", title: "Kanpur & Lucknow Escorts — Totta Elite" },
      { loc: "/images/banner-2.avif", title: "Totta Elite VIP Companion Directory" },
    ],
  },

  // 2. City Hubs
  {
    path: "/faq",
    sourceFile: "client/src/pages/FAQ.tsx",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/kanpur",
    sourceFile: "client/src/pages/KanpurHub.tsx",
    changefreq: "weekly",
    priority: "0.9",
    images: [
      { loc: "/images/301.jpg", title: "Kanpur Escorts — Verified Call Girls | Totta Elite" },
    ],
  },
  {
    path: "/lucknow",
    sourceFile: "client/src/pages/LucknowHub.tsx",
    changefreq: "weekly",
    priority: "0.9",
    images: [
      { loc: "/images/lucknow-401.jpg", title: "Lucknow Escorts — Verified Call Girls | Totta Elite" },
    ],
  },

  // 3. Service Category Pages
  {
    path: "/services/vip-escorts",
    sourceFile: "client/src/pages/ServiceDetail.tsx",
    changefreq: "weekly",
    priority: "0.8",
    images: [
      { loc: "/images/301.jpg", title: "VIP Escort Service Kanpur & Lucknow — Luxury Hotel Companions" },
    ],
  },
  {
    path: "/services/college-models",
    sourceFile: "client/src/pages/ServiceDetail.tsx",
    changefreq: "weekly",
    priority: "0.8",
    images: [
      { loc: "/images/302.jpg", title: "College Girl Escorts Kanpur & Lucknow — Young Dating Companions" },
    ],
  },
  {
    path: "/services/independent",
    sourceFile: "client/src/pages/ServiceDetail.tsx",
    changefreq: "weekly",
    priority: "0.8",
    images: [
      { loc: "/images/304.jpg", title: "Independent Escorts Kanpur & Lucknow — Direct Booking Models" },
    ],
  },
  {
    path: "/services/luxury-escorts",
    sourceFile: "client/src/pages/ServiceDetail.tsx",
    changefreq: "weekly",
    priority: "0.8",
    images: [
      { loc: "/images/305.webp", title: "Luxury 5-Star Escorts Kanpur & Lucknow — Executive Suite Companions" },
    ],
  },

  // 4. Kanpur Localities
  {
    path: "/kanpur/civil-lines",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/301.jpg", title: "Civil Lines Escorts Kanpur — Aarohi VIP Companion" }],
  },
  {
    path: "/kanpur/swaroop-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/302.jpg", title: "Swaroop Nagar Escorts Kanpur — Riya College Model" }],
  },
  {
    path: "/kanpur/govind-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/307.jpg", title: "Govind Nagar Escorts Kanpur — Komal VIP Escort" }],
  },
  {
    path: "/kanpur/kakadeo",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/304.jpg", title: "Kakadeo Escorts Kanpur — Simran Independent Escort" }],
  },
  {
    path: "/kanpur/kidwai-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/308.jpg", title: "Kidwai Nagar Escorts Kanpur — Shreya College Model" }],
  },
  {
    path: "/kanpur/mall-road",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/305.webp", title: "Mall Road Escorts Kanpur — Tanya Luxury Escort" }],
  },
  {
    path: "/kanpur/rawatpur",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/309.jpg", title: "Rawatpur Escorts Kanpur — Ananya Transit Companion" }],
  },
  {
    path: "/kanpur/shyam-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/310.jpg", title: "Shyam Nagar Escorts Kanpur — Pooja GT Road Companion" }],
  },
  {
    path: "/kanpur/saket-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/301.jpg", title: "Saket Nagar Escorts Kanpur — Megha Suburban Companion" }],
  },
  {
    path: "/kanpur/kanpur-cantt",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/305.webp", title: "Kanpur Cantt Escorts — Divya Cantonment VIP Companion" }],
  },
  {
    path: "/kanpur/barra",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/307.jpg", title: "Barra Escorts Kanpur — Sneha South Kanpur Model" }],
  },

  // 5. Lucknow Localities
  {
    path: "/lucknow/gomti-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-401.jpg", title: "Gomti Nagar Escorts Lucknow — Priya VIP Call Girl" }],
  },
  {
    path: "/lucknow/hazratganj",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-402.jpg", title: "Hazratganj Escorts Lucknow — Aanya Independent Escort" }],
  },
  {
    path: "/lucknow/indira-nagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-403.jpg", title: "Indira Nagar Escorts Lucknow — Nisha College Model" }],
  },
  {
    path: "/lucknow/aliganj",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-404.jpg", title: "Aliganj Escorts Lucknow — Kavya Luxury Escort" }],
  },
  {
    path: "/lucknow/alambagh",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-405.jpg", title: "Alambagh Escorts Lucknow — Ritika Transit Escort" }],
  },
  {
    path: "/lucknow/shaheed-path",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-406.jpg", title: "Shaheed Path Escorts Lucknow — Meera Independent" }],
  },
  {
    path: "/lucknow/mahanagar",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-user-1.jpg", title: "Mahanagar Escorts Lucknow — Shanaya VIP Escort" }],
  },
  {
    path: "/lucknow/gomti-nagar-extension",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-user-2.jpg", title: "Gomti Nagar Extension Escorts Lucknow — Kritika Model" }],
  },
  {
    path: "/lucknow/amausi-airport",
    sourceFile: "client/src/pages/AreaDetail.tsx",
    changefreq: "monthly",
    priority: "0.7",
    images: [{ loc: "/images/lucknow-user-3.jpg", title: "Amausi Airport Escorts Lucknow — Tanvi Airport Transit Companion" }],
  },
];

export function buildSitemapXml() {
  const lines = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`,
    `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
  ];

  for (const r of sitemapRoutes) {
    const loc = r.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${r.path}`;
    const lastmod = getLastMod(r.sourceFile);

    lines.push(`  <url>`);
    lines.push(`    <loc>${escapeXml(loc)}</loc>`);
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push(`    <changefreq>${r.changefreq}</changefreq>`);
    lines.push(`    <priority>${r.priority}</priority>`);

    if (r.images && r.images.length > 0) {
      for (const img of r.images) {
        const imgLoc = `${BASE_URL}${img.loc}`;
        lines.push(`    <image:image>`);
        lines.push(`      <image:loc>${escapeXml(imgLoc)}</image:loc>`);
        if (img.title) {
          lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
        }
        lines.push(`    </image:image>`);
      }
    }

    lines.push(`  </url>`);
  }

  lines.push(`</urlset>`);
  return lines.join("\n") + "\n";
}

// ── Generate and write sitemap ─────────────────────────────────────────────
const xml = buildSitemapXml();

const clientPublicPath = path.resolve(__dirname, "client/public/sitemap.xml");
fs.writeFileSync(clientPublicPath, xml, "utf8");
console.log(`[sitemap] Written to ${clientPublicPath} (${sitemapRoutes.length} URLs)`);

const distPublicPath = path.resolve(__dirname, "dist/public/sitemap.xml");
if (fs.existsSync(path.dirname(distPublicPath))) {
  fs.writeFileSync(distPublicPath, xml, "utf8");
  console.log(`[sitemap] Written to ${distPublicPath}`);
}
