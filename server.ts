import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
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

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "5mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      server: "AnimStory Maker Fullstack Engine",
      runtime: "Cloudflare Workers / Node Compatibility Engine",
      model: "gemini-2.5-flash",
    });
  });

  // Code inspection endpoint: Shows the Astro + Cloudflare Workers runtime implementation
  app.get("/api/astro-code", (_req, res) => {
    res.json({
      framework: "Astro v4.x + Cloudflare Workers Adapter",
      runtime: "@astrojs/cloudflare (Edge Workers / Node Compatibility)",
      endpoints: [
        {
          path: "src/pages/api/generate-storyboard.ts",
          code: `import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

export const prerender = false; // SSR route in Astro
export const runtime = 'cloudflare-workers'; // Cloudflare edge / worker runtime

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { premise, styleName, shotCount, targetAiModel, aspectRatio, language } = body;

    // In Cloudflare Workers, environment variables are bound to runtime locals or process.env
    const apiKey = (locals as any)?.runtime?.env?.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: \`Break down this story into \${shotCount} animation shots: \${premise}\` }]
        }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: { /* JSON Schema Definition */ }
      }
    });

    return new Response(response.text, {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};`
        }
      ]
    });
  });

  // Storyboard Generation API Endpoint
  app.post("/api/generate-storyboard", async (req, res) => {
    try {
      const {
        premise,
        styleName = "3D Pixar / Disney Style",
        customStyleDetails = "",
        shotCount = 6,
        targetAiModel = "Kling AI / Runway Gen-3",
        aspectRatio = "16:9",
        language = "id"
      } = req.body;

      if (!premise || typeof premise !== "string" || premise.trim().length === 0) {
        return res.status(400).json({ error: "Story premise is required." });
      }

      const clampedShotCount = Math.max(5, Math.min(10, Number(shotCount) || 6));
      const ai = getGenAI();

      const langInstruction = language === "id"
        ? "Wajib tulis Narasi/Dialog, Deskripsi Visual, Kamera/Lighting, Audio/SFX, Title, Logline, Director Notes dalam Bahasa Indonesia yang sangat deskriptif dan ekspresif. Namun untuk 'imageToVideoPrompt' gunakan Bahasa Inggris yang dioptimasi khusus untuk AI Video generator internasional (Runway Gen-3, Kling AI, Luma Dream Machine, Sora, Veo) dengan keyword sinematik tingkat profesional."
        : "Write Narration/Dialogue, Visual Description, Camera/Lighting, Audio/SFX, Title, Logline, and Director Notes in English. Optimize the 'imageToVideoPrompt' for AI Video generators.";

      const systemPrompt = `You are a master animation director and lead storyboard artist specializing in cinematic storytelling, shot design, and AI video prompt engineering.
Your task is to transform a story premise into a fully realized, professional ${clampedShotCount}-scene animation storyboard breakdown.

Style Requirements:
- Animation Visual Style: "${styleName}"
- Custom Style Nuances: "${customStyleDetails || 'Emphasize high cinematic craftsmanship, lighting consistency, and expressive character acting'}"
- Aspect Ratio: "${aspectRatio}"
- Target Video AI Generator: "${targetAiModel}"

${langInstruction}

Key Breakdown Guidelines for each of the ${clampedShotCount} shots:
1. shotNumber: 1 to ${clampedShotCount} in strict sequential order.
2. shotTitle: Punchy, evocative title for the shot.
3. timestamp: Continuous realistic pacing (e.g. Shot 1: "00:00 - 00:04", Shot 2: "00:04 - 00:09", etc.).
4. durationSeconds: Integer between 3 and 7 seconds per shot.
5. narrationDialogue: Spoken lines, voiceover narration, or character gasps/dialogue with character name tags (e.g., "NARRATOR: ...", "KAI (berbisik): ..."). Include emotional tone cue.
6. visualDescription: Deep visual direction covering character anatomy & costume, exact pose, primary action, secondary movement (hair/fabric/particles), foreground/background depth, set dressing, color harmony.
7. cameraLighting: Exact framing (Extreme Wide, Low Angle Hero, Close Up), Camera Movement vector ([Slow Push-In], [Dynamic Dolly Zoom], [360 Orbit], [Crane Down]), Lens focal length (e.g. 24mm, 50mm f/1.4, 85mm anamorphic), and Lighting & Atmosphere (e.g. volumetric God rays, soft golden hour bounce, neon rim highlights).
8. imageToVideoPrompt: An ultra-optimized prompt ready to copy-paste directly into ${targetAiModel}. Must follow optimal syntax:
   [Style Tags & Engine Render Quality] + [Main Subject Action & Expression] + [Environment & Volumetric Lighting] + [Camera Movement Directive, e.g., 'Camera slowly dollies forward in low angle tracking shot'] + [Motion weight: smooth fluid animation, 8k render, masterpiece, octane render].
9. audioSFX: Foley sounds (e.g., "Suara derak kayu terbakar, hembusan angin laut dingin"), musical score transitions, sound stingers.`;

      const userContent = `Premise / Cerita:
"""
${premise}
"""

Generate exactly ${clampedShotCount} connected scenes that tell a complete mini-story arc (Introduction/Inciting Incident -> Rising Action -> Climax -> Resolution/Punchline).`;

      // Use gemini-2.5-flash as requested by user
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemPrompt}\n\n${userContent}` }],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "Judul animasi / storyboard yang menarik dan artistik",
              },
              logline: {
                type: Type.STRING,
                description: "Satu kalimat ringkasan premis cerita",
              },
              genre: {
                type: Type.STRING,
                description: "Genre animasi (e.g. Fantasy Adventure, Sci-Fi Comedy)",
              },
              targetAudience: {
                type: Type.STRING,
                description: "Target audiens",
              },
              colorPalette: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "4-5 kode warna hex atau nama warna utama",
              },
              moodTheme: {
                type: Type.STRING,
                description: "Tema emosi dan atmosfer cerita",
              },
              totalDuration: {
                type: Type.STRING,
                description: "Total estimasi durasi (contoh: 32 detik)",
              },
              suggestedBGM: {
                type: Type.STRING,
                description: "Rekomendasi musik latar / instrumen",
              },
              directorNotes: {
                type: Type.STRING,
                description: "Catatan sutradara untuk kontinuitas visual dan pencahayaan",
              },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    shotNumber: {
                      type: Type.INTEGER,
                      description: "Nomor urut shot (1 sampai N)",
                    },
                    shotTitle: {
                      type: Type.STRING,
                      description: "Nama adegan/shot",
                    },
                    timestamp: {
                      type: Type.STRING,
                      description: "Rentang waktu (e.g. 00:00 - 00:05)",
                    },
                    durationSeconds: {
                      type: Type.INTEGER,
                      description: "Durasi shot dalam detik (contoh: 4)",
                    },
                    narrationDialogue: {
                      type: Type.STRING,
                      description: "Narasi voiceover, dialog karakter, atau efek vokal",
                    },
                    visualDescription: {
                      type: Type.STRING,
                      description: "Deskripsi visual adegan yang mendalam (karakter, aksi, properti, lingkungan)",
                    },
                    cameraLighting: {
                      type: Type.STRING,
                      description: "Tipe framing kamera, pergerakan kamera, lensa, dan tata cahaya/lighting",
                    },
                    imageToVideoPrompt: {
                      type: Type.STRING,
                      description: "Prompt Image-to-Video AI siap copy-paste dioptimasi untuk AI Video tool",
                    },
                    audioSFX: {
                      type: Type.STRING,
                      description: "Detail foley sound effect dan ambient audio",
                    },
                  },
                  required: [
                    "shotNumber",
                    "shotTitle",
                    "timestamp",
                    "durationSeconds",
                    "narrationDialogue",
                    "visualDescription",
                    "cameraLighting",
                    "imageToVideoPrompt",
                    "audioSFX",
                  ],
                },
              },
            },
            required: [
              "title",
              "logline",
              "genre",
              "targetAudience",
              "colorPalette",
              "moodTheme",
              "totalDuration",
              "suggestedBGM",
              "directorNotes",
              "scenes",
            ],
          },
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response returned from Gemini API");
      }

      const parsedData = JSON.parse(text);
      res.json({
        success: true,
        data: parsedData,
      });
    } catch (error: any) {
      console.error("Error generating storyboard:", error);
      res.status(500).json({
        error: error.message || "Failed to generate storyboard. Please try again.",
      });
    }
  });

  // Single Shot AI Refinement Endpoint
  app.post("/api/refine-shot", async (req, res) => {
    try {
      const {
        premise,
        styleName,
        shotNumber,
        currentShot,
        instruction,
        targetAiModel = "Kling AI",
        language = "id"
      } = req.body;

      const ai = getGenAI();

      const prompt = `You are an expert animation director. Revise and enhance this specific shot #${shotNumber} from a storyboard.
Story Premise: "${premise}"
Animation Style: "${styleName}"
Target Video AI: "${targetAiModel}"
User's Revision Instruction: "${instruction || 'Make the camera movement more dynamic and enhance visual details.'}"

Current Shot Data:
${JSON.stringify(currentShot, null, 2)}

Provide the revised shot with improved Narration/Dialogue, detailed Visual Description, Camera & Lighting movement, optimized ready-to-use Image-to-Video prompt, and Audio SFX. Follow JSON schema.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              shotNumber: { type: Type.INTEGER },
              shotTitle: { type: Type.STRING },
              timestamp: { type: Type.STRING },
              durationSeconds: { type: Type.INTEGER },
              narrationDialogue: { type: Type.STRING },
              visualDescription: { type: Type.STRING },
              cameraLighting: { type: Type.STRING },
              imageToVideoPrompt: { type: Type.STRING },
              audioSFX: { type: Type.STRING },
            },
            required: [
              "shotNumber",
              "shotTitle",
              "timestamp",
              "durationSeconds",
              "narrationDialogue",
              "visualDescription",
              "cameraLighting",
              "imageToVideoPrompt",
              "audioSFX",
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ success: true, data: parsed });
    } catch (error: any) {
      console.error("Error refining shot:", error);
      res.status(500).json({ error: error.message || "Failed to refine shot." });
    }
  });

  // Premise Generator / Brainstormer Endpoint
  app.post("/api/suggest-premises", async (req, res) => {
    try {
      const { styleName, genre = "Any" } = req.body;
      const ai = getGenAI();

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            parts: [
              {
                text: `Brainstorm 4 creative, highly visual animation story premises tailored for style: "${styleName}" with genre: "${genre}". Write in Indonesian with catchy titles and recommended shot count (between 5-10). Return JSON array of objects with 'title', 'premise', 'recommendedShots', 'genreTag'.`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                premise: { type: Type.STRING },
                recommendedShots: { type: Type.INTEGER },
                genreTag: { type: Type.STRING },
              },
              required: ["title", "premise", "recommendedShots", "genreTag"],
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || "[]");
      res.json({ success: true, suggestions: parsed });
    } catch (error: any) {
      console.error("Error generating premise suggestions:", error);
      res.status(500).json({ error: error.message || "Failed to suggest premises." });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AnimStory Maker Server running on http://localhost:${PORT}`);
  });
}

startServer();
