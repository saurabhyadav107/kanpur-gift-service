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
        "Search verified companions in Kanpur by locality or category.",
      inputSchema: {
        type: "object",
        properties: {
          city: {
            type: "string",
            enum: ["Kanpur"],
            description: "Target city",
          },
          category: {
            type: "string",
            enum: ["VIP", "College Model", "Independent", "Luxury Escort"],
            description: "Companion category",
          },
          query: {
            type: "string",
            description: "Locality or keyword query (e.g. Civil Lines, Swaroop Nagar)",
          },
        },
      },
      execute: async (args) => {
        const city = typeof args.city === "string" ? args.city : "Kanpur";
        const category = typeof args.category === "string" ? args.category : "All Categories";
        const query = typeof args.query === "string" ? args.query : "";
        return {
          city,
          category,
          query,
          directoryUrl: "https://kanpureliteservice.com/#models",
          bookingPhone: "+918398855626",
          whatsappUrl: "https://wa.me/918398855626",
          paymentPolicy: "private enquiry and discreet scheduling",
        };
      },
    });

    nav.modelContext.registerTool({
      name: "get_service_areas",
      description: "Get covered localities and PIN codes in Kanpur.",
      inputSchema: {
        type: "object",
        properties: {
          city: {
            type: "string",
            enum: ["kanpur"],
            description: "City to list localities for",
          },
        },
      },
      execute: async () => SERVICE_AREAS,
    });

    nav.modelContext.registerTool({
      name: "get_booking_info",
      description: "Get Booking helplines, pricing tiers in INR, and private-enquiry policy.",
      inputSchema: {
        type: "object",
        properties: {},
      },
      execute: async () => ({
        helpline1: "+918398855626",
        helpline2: "+918127690552",
        whatsapp1: "https://wa.me/918398855626",
        whatsapp2: "https://wa.me/918398855626",
        pricingINR: [
          { tier: "Short Time (1-2 Hours)", startingPriceINR: 5000 },
          { tier: "Dinner & Evening Date (3-4 Hours)", startingPriceINR: 10000 },
          { tier: "Full Night Stay (8-10 Hours)", startingPriceINR: 18000 },
        ],
        policy: "private enquiry and discreet scheduling",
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
