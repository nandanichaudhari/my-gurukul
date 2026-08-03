import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side safely
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Wisdom companion will use fallback static commentary.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "dummy-key",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// Wisdom Companion Search API
app.post("/api/wisdom-search", async (req, res) => {
  try {
    const { query, topic } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query parameter is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback response if no key is set yet
      return res.json({
        sutra: {
          sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
          transliteration: "Karmanye vadhikaraste ma phaleshu kadachana",
          source: "Bhagavad Gita 2.47",
          meaning: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions."
        },
        essence: "Focus entirely on the quality and integrity of your present effort. Surrender attachment to immediate outcomes.",
        modernApplication: [
          "In modern deep work, execution anxiety comes from clinging to metrics or approval. Shift focus from 'What will I get?' to 'How completely can I commit to this line of code or decision right now?'",
          "Set clean intentions before launching a project, then immerse in the flow state of pure craftsmanship."
        ],
        contemplationPractice: "Take 3 gentle, natural breaths. Notice where your mind seeks validation. Gently return your attention to the singular action in front of you.",
        reflectionQuestion: "If outcome were guaranteed neutral, how would you approach this task with maximum love and dedication?"
      });
    }

    const client = getGeminiClient();

    const systemInstruction = `You are the revered Acharya of 'My Gurukul', a world-class luxury Sanatan wisdom education brand.
Your persona is deeply wise, serene, articulate, compassionate, and precise. You bridges ancient Vedic / Upanishadic / Gita wisdom with modern life, high performance, leadership, and emotional peace.
Never speak in a dramatic, dogmatic, or preachy tone. Keep the language elegant, calm, high-concept, and deeply practical.

Given a user's question or topic, synthesize an authentic Sanatan perspective.
Always respond in JSON matching the required schema.`;

    const prompt = `Topic / Dilemma: ${query} ${topic ? `(Category: ${topic})` : ''}

Provide a serene, authoritative, and actionable Sanatan wisdom synthesis.`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sutra: {
              type: Type.OBJECT,
              properties: {
                sanskrit: { type: Type.STRING, description: "Authentic Sanskrit text in Devanagari script" },
                transliteration: { type: Type.STRING, description: "Roman transliteration with proper diacritics" },
                source: { type: Type.STRING, description: "Specific text source e.g. Bhagavad Gita 2.47, Isha Upanishad 1, Yoga Sutras 1.2" },
                meaning: { type: Type.STRING, description: "Clear, poetic English translation" }
              },
              required: ["sanskrit", "transliteration", "source", "meaning"]
            },
            essence: { type: Type.STRING, description: "1-2 sentence core philosophical breakdown" },
            modernApplication: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-3 crisp bullet points connecting the verse to modern tech, leadership, burnout, or daily life"
            },
            contemplationPractice: { type: Type.STRING, description: "A 1-minute mindfulness, breathwork, or quiet reflection exercise" },
            reflectionQuestion: { type: Type.STRING, description: "A thought-provoking inquiry question for the seeker" }
          },
          required: ["sutra", "essence", "modernApplication", "contemplationPractice", "reflectionQuestion"]
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return res.json(data);
    } else {
      throw new Error("No text response generated from model.");
    }
  } catch (err: any) {
    console.error("Wisdom Search Error:", err);
    return res.status(500).json({
      error: "Failed to generate wisdom response",
      details: err.message
    });
  }
});

// Application Inquiry / Prospectus API
app.post("/api/inquire", (req, res) => {
  const { name, email, role, pathway, message } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  // Log inquiry in production or trigger notification stream
  console.log("New Gurukul Inquiry received:", { name, email, role, pathway, message, date: new Date().toISOString() });
  return res.json({
    success: true,
    message: "Your inquiry has been received by the Gurukul Admissions Council. We will reach out to you personally."
  });
});

async function startServer() {
  // Vite middleware in dev mode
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
    console.log(`My Gurukul luxury portal running on http://localhost:${PORT}`);
  });
}

startServer();
