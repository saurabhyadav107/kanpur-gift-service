interface WebMCPTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContextAPI {
  registerTool: (tool: WebMCPTool) => void;
}

const SERVICE_AREAS = {
  kanpur: [
    { name: "Civil Lines", pincode: "208001", url: "/kanpur/civil-lines" },
    { name: "Swaroop Nagar", pincode: "208002", url: "/kanpur/swaroop-nagar" },
    { name: "Mall Road", pincode: "208001", url: "/kanpur/mall-road" },
    { name: "Kakadeo", pincode: "208025", url: "/kanpur/kakadeo" },
    { name: "Govind Nagar", pincode: "208006", url: "/kanpur/govind-nagar" },
    { name: "Kidwai Nagar", pincode: "208011", url: "/kanpur/kidwai-nagar" },
    { name: "Rawatpur", pincode: "208019", url: "/kanpur/rawatpur" },
    { name: "Kanpur Cantt", pincode: "208004", url: "/kanpur/kanpur-cantt" },
    { name: "Shyam Nagar", pincode: "208013", url: "/kanpur/shyam-nagar" },
    { name: "Saket Nagar", pincode: "208014", url: "/kanpur/saket-nagar" },
    { name: "Barra", pincode: "208027", url: "/kanpur/barra" },
  ],
  lucknow: [
    { name: "Gomti Nagar", pincode: "226010", url: "/lucknow/gomti-nagar" },
    { name: "Hazratganj", pincode: "226001", url: "/lucknow/hazratganj" },
    { name: "Indira Nagar", pincode: "226016", url: "/lucknow/indira-nagar" },
    { name: "Aliganj", pincode: "226024", url: "/lucknow/aliganj" },
    { name: "Shaheed Path", pincode: "226002", url: "/lucknow/shaheed-path" },
    { name: "Alambagh", pincode: "226005", url: "/lucknow/alambagh" },
    { name: "Mahanagar", pincode: "226006", url: "/lucknow/mahanagar" },
    { name: "Gomti Nagar Extension", pincode: "226010", url: "/lucknow/gomti-nagar-extension" },
    { name: "Amausi Airport", pincode: "226009", url: "/lucknow/amausi-airport" },
  ],
};

let toolsRegistered = false;

function tryRegisterTools(): boolean {
  if (toolsRegistered || typeof navigator === "undefined") return toolsRegistered;
  try {
    const nav = navigator as Navigator & { modelContext?: ModelContextAPI };
    if (!nav.modelContext || typeof nav.modelContext.registerTool !== "function") {
      return false;
    }

    nav.modelContext.registerTool({
      name: "search_companions",
      description:
        "Search verified companions in Kanpur or Lucknow by city, locality, or category.",
      inputSchema: {
        type: "object",
        properties: {
          city: {
            type: "string",
            enum: ["Kanpur", "Lucknow"],
            description: "Target city",
          },
          category: {
            type: "string",
            enum: ["VIP", "College Model", "Independent", "Luxury Escort"],
            description: "Companion category",
          },
          query: {
            type: "string",
            description: "Locality or keyword query (e.g. Civil Lines, Gomti Nagar)",
          },
        },
      },
      execute: async (args) => {
        const city = typeof args.city === "string" ? args.city : "Kanpur & Lucknow";
        const category = typeof args.category === "string" ? args.category : "All Categories";
        const query = typeof args.query === "string" ? args.query : "";
        return {
          city,
          category,
          query,
          directoryUrl: "https://totta.kanpureliteservice.com/#models",
          bookingPhone: "+918523045235",
          whatsappUrl: "https://wa.me/918523045235",
          paymentPolicy: "100% Cash on Arrival, Zero Advance Deposit",
        };
      },
    });

    nav.modelContext.registerTool({
      name: "get_service_areas",
      description: "Get covered localities and PIN codes in Kanpur and Lucknow.",
      inputSchema: {
        type: "object",
        properties: {
          city: {
            type: "string",
            enum: ["kanpur", "lucknow", "all"],
            description: "City to list localities for",
          },
        },
      },
      execute: async (args) => {
        const city = typeof args.city === "string" ? args.city.toLowerCase() : "all";
        if (city === "kanpur") return { kanpur: SERVICE_AREAS.kanpur };
        if (city === "lucknow") return { lucknow: SERVICE_AREAS.lucknow };
        return SERVICE_AREAS;
      },
    });

    nav.modelContext.registerTool({
      name: "get_booking_info",
      description: "Get 24/7 booking helplines, pricing tiers in INR, and cash-on-arrival policy.",
      inputSchema: {
        type: "object",
        properties: {},
      },
      execute: async () => ({
        helpline1: "+918523045235",
        helpline2: "+919621326466",
        whatsapp1: "https://wa.me/918523045235",
        whatsapp2: "https://wa.me/919621326466",
        pricingINR: [
          { tier: "Short Time (1-2 Hours)", startingPriceINR: 5000 },
          { tier: "Dinner & Evening Date (3-4 Hours)", startingPriceINR: 10000 },
          { tier: "Full Night Stay (8-10 Hours)", startingPriceINR: 18000 },
        ],
        policy: "100% Cash on Arrival, zero advance deposit",
      }),
    });
    toolsRegistered = true;
    return true;
  } catch {
    return false;
  }
}

export function registerWebMCPTools(): void {
  if (tryRegisterTools()) return;
  if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => {
      tryRegisterTools();
    }, { once: true });
    window.addEventListener("load", () => {
      tryRegisterTools();
    }, { once: true });
  }
}
