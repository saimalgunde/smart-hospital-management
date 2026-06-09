import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK with telemetry header as instructed
let ai: GoogleGenAI | null = null;
let apiLockoutUntil = 0;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.log("[Gemini] GEMINI_API_KEY is not defined. AI features will fallback to client-side rule models.");
  }
} catch (error) {
  console.log("[Gemini] Failed to initialize GoogleGenAI:", error);
}

// 1. Live Chat Assistant Endpoint
app.post("/api/chat-assistant", async (req, res) => {
  const { messages } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array provided." });
  }

  const latestMessage = messages[messages.length - 1]?.content || "";

  if (!ai || Date.now() < apiLockoutUntil) {
    // Elegant fallback simulation if API Key is not set, missing, or rate-limited
    const genericAnswers = [
      "I am your ApexCare AI Co-pilot. For general assistance, I recommend contacting our desk at extension #400.",
      "The Cardiology department currently has a queue of 3 patients with a projected wait time of 15 minutes.",
      "You can book appointments under the 'Appointment Booking' portal instantly. You can choose Dr. Elizabeth Vance or Dr. Marcus Sterling.",
      "General health tips: Remember to stay hydrated, walk daily, and schedule regular checkups at ApexCare Hospital.",
      "Our diagnostic and oncology wings are open from 8:00 AM to 8:00 PM for premium routine screening."
    ];
    const fallbackAnswer = genericAnswers[Math.floor(Math.random() * genericAnswers.length)];
    const stateMsg = Date.now() < apiLockoutUntil ? "[Local Mode (Rate-Limited)] " : "[Simulation Mode] ";
    return res.json({ text: `${stateMsg}${fallbackAnswer}` });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: latestMessage,
      config: {
        systemInstruction: `You are dynamic AI Healthcare Virtual Assistant named ApexCare Co-pilot for a modern, state-of-the-art futuristic hospital.
Your goal is to answer patient's medical and administrative booking queries concisely and professionally.
You can help guide patients on wait times, suggest what department handles their search (e.g. skin rash -> Dermatology, chest pain -> Cardiology, bone fracture -> Orthopedics),
and respond in an extremely polite, comforting, high-end SaaS tones. Keep responses under 3-4 sentences. Include bullet points if explaining steps.`,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "I was unable to compile a recommendation. Please ask again or contact a clinician." });
  } catch (error: any) {
    const isRateLimit = error?.status === "RESOURCE_EXHAUSTED" || 
                        error?.statusCode === 429 || 
                        (error?.message && (error.message.includes("quota") || error.message.includes("limits") || error.message.includes("429") || error.message.includes("RESOURCE_EXHAUSTED")));
                        
    if (isRateLimit) {
      apiLockoutUntil = Date.now() + 65 * 1000; // 65 seconds lock
      console.log("[Gemini] Rate-limit detected during chat. Switched to offline local fallback for 65s.");
    } else {
      console.log("[Gemini] API error during chat assistant generateContent:", error?.message || error);
    }

    // Generate a smart response locally matching the user's latestMessage keywords
    const msg = (latestMessage || "").toLowerCase();
    let fallbackText = "I am currently running in ApexCare Local Advisor Mode. ";
    if (msg.includes("vance") || msg.includes("elizabeth")) {
      fallbackText += "Dr. Elizabeth Vance typically consults in the Cardiology department. Her wait times are estimated at 15 minutes.";
    } else if (msg.includes("rash") || msg.includes("skin") || msg.includes("dermatology")) {
      fallbackText += "Skin rashes are treated at the Dermatology department. You can book an appointment with Dr. Marcus Sterling on the portal.";
    } else if (msg.includes("neuro") || msg.includes("neurology") || msg.includes("brain")) {
      fallbackText += "The Neurology department has 1 doctor in line and a moderate queue wait time of 25 minutes.";
    } else if (msg.includes("admin") || msg.includes("performance") || msg.includes("rating")) {
      fallbackText += "Doctor ratings and clinical statistics are strictly confidential for administrators only.";
    } else if (msg.includes("schedule") || msg.includes("appointment") || msg.includes("book")) {
      fallbackText += "You can instantly schedule or check open appointment slots by navigating to the Appointment Booking tab on the sidebar.";
    } else {
      fallbackText += "The clinical departments (Cardiology, Orthopedics, Pediatrics, Dermatology, Neurology) are fully staffed and operating normally. Please let me know how I can guide your care.";
    }
    res.json({ text: fallbackText });
  }
});

// 2. AI Queue Predictive Analytics Endpoint
app.post("/api/predict-queue", async (req, res) => {
  const { department, queueLength, averageWait, activeDoctors, timeOfDay } = req.body;

  if (!department) {
    return res.status(400).json({ error: "Department is required." });
  }

  const prompt = `Department: ${department}, Live Queue Count: ${queueLength}, Average Service Time per doctor: ${averageWait} mins, Active Duty Doctors: ${activeDoctors}, Time of Day: ${timeOfDay || "10:30 AM"}.
Generate a predictive JSON analytics report containing:
- "estimatedWaitTimeMinutes" (number, logic: calculate based on inputs e.g. queueLength * averageWait / activeDoctors, but adjust for busy hours),
- "congestionLevel" ("Low" | "Moderate" | "Critical"),
- "bottleneckFactor" (string, explanation of what is slowing or speeding up the flow),
- "optimizationAction" (string, short healthcare operational tip to smooth patient flow),
- "predictiveTrafficCurve" (array of 4 numbers represents hourly patient traffic multiplier for next 4 hours).
Ensure it returns ONLY the valid JSON matching this schema.`;

  if (!ai || Date.now() < apiLockoutUntil) {
    // High-fidelity fallback model if API Key is missing or rate limited
    const calculatedWait = Math.max(5, Math.round((queueLength * averageWait) / Math.max(1, activeDoctors)));
    const congestion = queueLength > 10 ? "Critical" : queueLength > 5 ? "Moderate" : "Low";
    const bottleneck = queueLength > 8 
      ? "Peak mid-morning walk-ins are putting pressure on diagnostic imaging support."
      : "Streamlined pre-registration is keeping patient hand-offs rapid.";
    const optimization = activeDoctors < 3 
      ? "Onboard on-call clinician to Orthopedics immediately to clear high queue spike."
      : "Maintain current nurse-to-patient triage ratio. Operations flowing optimally.";
    
    return res.json({
      estimatedWaitTimeMinutes: calculatedWait,
      congestionLevel: congestion,
      bottleneckFactor: `[Simulation API] ${bottleneck}`,
      optimizationAction: `[Simulation API] ${optimization}`,
      predictiveTrafficCurve: [1.2, 1.5, 1.1, 0.8],
      isFallback: true
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT" as any,
          properties: {
            estimatedWaitTimeMinutes: { type: "INTEGER" as any },
            congestionLevel: { type: "STRING" as any },
            bottleneckFactor: { type: "STRING" as any },
            optimizationAction: { type: "STRING" as any },
            predictiveTrafficCurve: {
              type: "ARRAY" as any,
              items: { type: "NUMBER" as any }
            }
          },
          required: ["estimatedWaitTimeMinutes", "congestionLevel", "bottleneckFactor", "optimizationAction", "predictiveTrafficCurve"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    const isRateLimit = error?.status === "RESOURCE_EXHAUSTED" || 
                        error?.statusCode === 429 || 
                        (error?.message && (error.message.includes("quota") || error.message.includes("limits") || error.message.includes("429") || error.message.includes("RESOURCE_EXHAUSTED")));
                        
    if (isRateLimit) {
      apiLockoutUntil = Date.now() + 65 * 1000; // 65 seconds lock
      console.log("[Gemini] Rate-limit detected during queue prediction. Switched to offline local fallback for 65s.");
    } else {
      console.log("[Gemini] API error during queue prediction generateContent:", error?.message || error);
    }

    // Return high quality calculated fallback in case of error
    const calculatedWait = Math.max(5, Math.round((queueLength * averageWait) / Math.max(1, activeDoctors)));
    res.json({
      estimatedWaitTimeMinutes: calculatedWait,
      congestionLevel: queueLength > 8 ? "Moderate" : "Low",
      bottleneckFactor: "Manual statistical queue projection active due to heavy temporary portal traffic.",
      optimizationAction: "Re-balance nurse triage stations and optimize scheduling pacing.",
      predictiveTrafficCurve: [1.0, 1.2, 1.1, 0.9],
      isFallback: true
    });
  }
});

// Setup Vite Dev Server
async function main() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ApexCare Server] Listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Critical server bootstrap failure:", err);
});
