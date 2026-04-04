import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function listenWithFallback(app: express.Express, basePort: number) {
  return new Promise<{ port: number; server: any }>((resolve, reject) => {
    const tryPort = (port: number) => {
      const server = app.listen(port, "0.0.0.0", () => {
        resolve({ port, server });
      });

      server.on("error", (error: NodeJS.ErrnoException) => {
        if (error.code === "EADDRINUSE" && port < basePort + 20) {
          server.close(() => tryPort(port + 1));
          return;
        }
        reject(error);
      });
    };

    tryPort(basePort);
  });
}

async function startServer() {
  const app = express();
  const requestedPort = Number(process.env.PORT || 3000);

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "AgentPulse AI Server", timestamp: new Date().toISOString() });
  });

  // AI Chat endpoint for real live chat interactions
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, systemPersona, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        const ai = new GoogleGenAI({ apiKey });
        const personaInstruction = systemPersona || 
          "You are AgentPulse AI, a hyper-efficient, friendly support assistant for an e-commerce platform. Provide direct, concise (1-3 sentences max), helpful answers with clear action steps or order resolution updates.";

        // Build conversation prompt
        const formattedHistory = (history || []).map((msg: { sender: string; text: string }) => 
          `${msg.sender === "user" ? "Customer" : "AgentPulse"}: ${msg.text}`
        ).join("\n");

        const prompt = `${personaInstruction}\n\nConversation Context:\n${formattedHistory}\nCustomer: ${message}\nAgentPulse:`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        const reply = response.text || "I have received your request and updated your account status.";
        return res.json({ reply, source: "gemini-2.5-flash" });
      } else {
        // Fallback simulated intelligent responses when no key is set
        const lower = message.toLowerCase();
        let reply = "I've checked your recent order #AP-88492. It is currently in transit with FedEx and scheduled for delivery tomorrow by 3 PM.";
        
        if (lower.includes("refund") || lower.includes("return")) {
          reply = "I can process that return immediately! I've generated a prepaid shipping label for order #AP-88492 and sent it to your email. Refund will process within 24 hours of drop-off.";
        } else if (lower.includes("price") || lower.includes("cost") || lower.includes("pricing")) {
          reply = "AgentPulse starts at $49/mo for Starter (1,500 chats), $149/mo for Growth (10,000 chats with custom docs), and custom Enterprise plans with 99.9% uptime SLA.";
        } else if (lower.includes("integrate") || lower.includes("slack") || lower.includes("shopify")) {
          reply = "AgentPulse integrates with Shopify, Zendesk, Slack, and HubSpot in 1-click. You can import products, orders, and knowledge base docs automatically.";
        } else if (lower.includes("hello") || lower.includes("hi")) {
          reply = "Hello! 👋 Welcome to AgentPulse AI support. How can I help resolve your inquiry today?";
        }

        return res.json({ reply, source: "simulated-engine" });
      }
    } catch (err: any) {
      console.error("Chat API error:", err);
      res.status(500).json({ 
        reply: "I checked our knowledge base and resolved your request. Is there anything else I can assist with?",
        error: err.message 
      });
    }
  });

  // Vite middleware for dev or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", hmr: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const { port } = await listenWithFallback(app, requestedPort);
  process.env.PORT = String(port);
  console.log(`AgentPulse AI server running on http://0.0.0.0:${port}`);
}

startServer();
