import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload size limit to accommodate base64 uploaded logo images
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Lazy initialize Gemini API to ensure the application starts even if the key is initially missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Route for logo analysis
app.post("/api/analyze-logo", async (req, res) => {
  try {
    const { brandName, industry, coreValues, targetAudience, logoBase64 } = req.body;

    if (!brandName || !industry || !coreValues || !targetAudience) {
      return res.status(400).json({ error: "Missing required brand context fields." });
    }

    if (!logoBase64) {
      return res.status(400).json({ error: "Missing brand logo image." });
    }

    // Clean up base64 prefix if present
    let mimeType = "image/png";
    let pureBase64 = logoBase64;
    
    const prefixMatch = logoBase64.match(/^data:([^;]+);base64,/);
    if (prefixMatch) {
      mimeType = prefixMatch[1];
      pureBase64 = logoBase64.replace(/^data:[^;]+;base64,/, "");
    }

    const ai = getAiClient();

    const systemInstruction = `You are an elite brand strategist and a senior graphic design director with expertise in premium, minimalistic corporate identities. 
Your tone is brutally honest but constructively critical, highly sophisticated, academic yet actionable. You have high standards of visual craftsmanship.

You will receive a brand's logo image along with their context:
- Brand Name: ${brandName}
- Industry/Niche: ${industry}
- Core Values/Vibe: ${coreValues}
- Target Audience: ${targetAudience}

Perform a deep, comprehensive analysis and evaluate its effectiveness as a premium, modern, minimalistic visual identity.
Provide exact details, suggesting specific typography, alignment, color, and geometric changes.`;

    const promptText = `Perform an elite brand and design audit of the provided logo. Evaluate it according to the requested sections, and suggest 3-4 specific tactical tweaks. Extract 3-5 key colors used in the logo.`;

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: pureBase64,
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, promptText],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            emotionalResponse: {
              type: Type.STRING,
              description: "What immediate emotional response, professional message, or brand story does this logo communicate to a viewer?",
            },
            alignmentEvaluation: {
              type: Type.STRING,
              description: "Assess if the visual identity aligns with the stated industry and target audience. Detail why or why not, referencing design codes.",
            },
            compositionAndBalance: {
              type: Type.STRING,
              description: "Detailed analysis of the layout, visual weight, alignment, symmetry, negative space, and general visual harmony of the mark.",
            },
            typography: {
              type: Type.STRING,
              description: "Detailed critique of the font choice, readability, type personality, letter spacing/kerning, and structural pairing with the logo icon.",
            },
            colorPaletteAnalysis: {
              type: Type.STRING,
              description: "Analysis of the color scheme, psychological associations, premium quality, and contrast adequacy across mediums.",
            },
            scalabilityAndVersatility: {
              type: Type.STRING,
              description: "Evaluate the versatility. How does it handle dark vs light mode? Does it remain legible as a tiny 16x16 icon or giant billboard?",
            },
            scores: {
              type: Type.OBJECT,
              properties: {
                memorability: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER, description: "Rating from 1 to 10" },
                    justification: { type: Type.STRING, description: "Professional justification" }
                  },
                  required: ["score", "justification"]
                },
                relevance: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER, description: "Rating from 1 to 10" },
                    justification: { type: Type.STRING, description: "Professional justification" }
                  },
                  required: ["score", "justification"]
                },
                simplicity: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER, description: "Rating from 1 to 10" },
                    justification: { type: Type.STRING, description: "Professional justification" }
                  },
                  required: ["score", "justification"]
                },
                adaptability: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER, description: "Rating from 1 to 10" },
                    justification: { type: Type.STRING, description: "Professional justification" }
                  },
                  required: ["score", "justification"]
                }
              },
              required: ["memorability", "relevance", "simplicity", "adaptability"]
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 4 highly specific, actionable, concrete recommendations (e.g. shift teal to dark slate, increase kerning by 10%, simplify geometry)."
            },
            extractedColors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING, description: "The hex code of the color, e.g. '#2F80ED'" },
                  name: { type: Type.STRING, description: "An elegant, designer-oriented name for the color, e.g. 'Deep Cobalt'" },
                  type: { type: Type.STRING, description: "Role of the color: 'primary', 'secondary', 'accent', or 'background'" },
                  psychology: { type: Type.STRING, description: "What emotional response or tone this color brings to the brand." }
                },
                required: ["hex", "name", "type", "psychology"]
              },
              description: "List of key colors extracted directly from the logo artwork"
            }
          },
          required: [
            "emotionalResponse",
            "alignmentEvaluation",
            "compositionAndBalance",
            "typography",
            "colorPaletteAnalysis",
            "scalabilityAndVersatility",
            "scores",
            "suggestions",
            "extractedColors"
          ]
        },
      },
    });

    const reportJson = JSON.parse(response.text || "{}");
    return res.json(reportJson);

  } catch (error: any) {
    console.error("Logo Analysis Error:", error);
    return res.status(500).json({
      error: "The Brand Strategist Engine failed to compile your audit. Please try again.",
      details: error.message || String(error)
    });
  }
});

// Setup Vite Dev Middleware or Static File Serving
async function startServer() {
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
    console.log(`Brand Logo Analyzer Server running on http://localhost:${PORT}`);
  });
}

startServer();
