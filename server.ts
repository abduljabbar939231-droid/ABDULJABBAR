import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import { GoogleGenerativeAI } from "@google/generative-ai";
import rateLimit from "express-rate-limit";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per window
  message: { error: "Too many requests, please try again after 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON middleware for potential POST requests
  app.use(express.json());

  // Initialize Gemini (Lazy)
  let genAI: GoogleGenerativeAI | null = null;
  const getGenAI = () => {
    if (!genAI) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing from environment.");
      }
      genAI = new GoogleGenerativeAI(apiKey);
    }
    return genAI;
  };

  // API Route for health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "SolveDial Server Operational" });
  });

  // Contact Form Endpoint
  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const { name, email, type, message, honeypot } = req.body;

      // Honeypot check
      if (honeypot) {
        return res.status(200).json({ status: "success", message: "Transmission accepted." });
      }

      // Basic Validation
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields." });
      }

      // In a real app, you'd send an email here. 
      // For now, we simulate success and log the transmission.
      console.log(`[CONTACT] Transmission from ${name} (${email}) - ${type}: ${message}`);

      res.status(200).json({ 
        status: "success", 
        message: "Your message has been received by the Registry Core." 
      });
    } catch (error) {
      console.error("Contact Error:", error);
      res.status(500).json({ error: "Transmission failed. Systems overloaded." });
    }
  });

  // Structural Diagnostic Endpoint (AI Solver)
  app.post("/api/diagnostics/solve", async (req, res) => {
    try {
      const { problem, context } = req.body;
      if (!problem) {
        return res.status(400).json({ error: "Problem description is required." });
      }

      const ai = getGenAI();
      const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });
      
      const prompt = `
        You are the SolveDial Master Diagnostic Agent. Your role is to provide structural, high-fidelity protocols for fixing technical, mechanical, or digital problems.
        
        User Problem: ${problem}
        Context: ${context || "General household/digital environment"}
        
        Format your response as a professional SolveDial Diagnostic Protocol.
        Use these sections (as bold headers):
        1. PROBLEM ID (Granular identification)
        2. STRUCTURAL CAUSE (The logical point of failure)
        3. RESOLUTION PROTOCOL (Step-by-step logic gates to fix it)
        4. PREVENTION SYNC (How to avoid recurring failure)
        
        Keep it concise, authoritative, and clinical. Avoid fluff. Response should be in Markdown.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      res.json({ solution: text });
    } catch (error) {
      console.error("Diagnostic Error:", error);
      res.status(500).json({ error: "Failed to generate structural diagnostic." });
    }
  });

  // API Proxy for Amazon Product Data (Placeholder for actual integration)
  // This ensures secrets like AMAZON_SECRET_KEY never reach the client
  app.get("/api/products/amazon", async (req, res) => {
    try {
      const accessKey = process.env.AMAZON_ACCESS_KEY;
      const secretKey = process.env.AMAZON_SECRET_KEY;
      const associateTag = process.env.AMAZON_ASSOCIATE_TAG;

      if (!accessKey || !secretKey || !associateTag) {
        return res.status(400).json({ 
          error: "Amazon API credentials missing. Please configure them in the Secrets panel." 
        });
      }

      // Logic to fetch from Amazon PA-API would go here
      // For now, returning a success message indicating the backend is ready
      res.json({ 
        message: "Amazon API configured on backend.",
        status: "ready"
      });
    } catch (error) {
      console.error("Amazon API Relay Error:", error);
      res.status(500).json({ error: "Failed to communicate with Amazon API" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Support for Express v4 (current version in package.json)
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SolveDial Server running on http://localhost:${PORT}`);
  });
}

startServer();
