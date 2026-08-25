import React, { useState } from 'react';
import { Code2, Copy, Check, X, Terminal, Server, Cpu, ExternalLink, Layers } from 'lucide-react';
import { copyTextToClipboard } from '../utils/exportUtils';

interface AstroCodeModalProps {
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export const AstroCodeModal: React.FC<AstroCodeModalProps> = ({ onClose, onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'endpoint' | 'astroConfig' | 'wrangler' | 'architecture'>('endpoint');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const astroEndpointCode = `// src/pages/api/generate-storyboard.ts
// Astro Endpoint with Cloudflare Workers Edge Runtime & Gemini 2.5 Flash
import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

// 1. Configure Cloudflare Workers Edge Execution
export const prerender = false; // Server-rendered on-demand in Astro
export const runtime = 'cloudflare-workers';

// 2. Structured Outputs JSON Schema for Gemini 2.5 Flash
const storyboardResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Catchy animation storyboard title' },
    logline: { type: Type.STRING, description: 'One-sentence story summary' },
    genre: { type: Type.STRING, description: 'Animation genre' },
    targetAudience: { type: Type.STRING, description: 'Audience segment' },
    colorPalette: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '4-5 primary color codes for visual continuity'
    },
    moodTheme: { type: Type.STRING, description: 'Emotional mood arc' },
    totalDuration: { type: Type.STRING, description: 'Estimated total video duration' },
    suggestedBGM: { type: Type.STRING, description: 'Musical score recommendation' },
    directorNotes: { type: Type.STRING, description: 'Directorial continuity guidelines' },
    scenes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          shotNumber: { type: Type.INTEGER, description: 'Shot sequence number (1-10)' },
          shotTitle: { type: Type.STRING, description: 'Dramatic shot name' },
          timestamp: { type: Type.STRING, description: 'Time range (e.g. 00:00 - 00:04)' },
          durationSeconds: { type: Type.INTEGER, description: 'Shot length in seconds' },
          narrationDialogue: { 
            type: Type.STRING, 
            description: 'VO voiceover narration or character dialogue' 
          },
          visualDescription: { 
            type: Type.STRING, 
            description: 'In-depth visual staging, character acting, props, background' 
          },
          cameraLighting: { 
            type: Type.STRING, 
            description: 'Camera framing, movement vector, lens, and lighting atmosphere' 
          },
          imageToVideoPrompt: { 
            type: Type.STRING, 
            description: 'Optimized ready-to-use prompt for Kling AI / Runway / Luma' 
          },
          audioSFX: { 
            type: Type.STRING, 
            description: 'Foley sound design and audio cues' 
          }
        },
        required: [
          'shotNumber',
          'shotTitle',
          'timestamp',
          'durationSeconds',
          'narrationDialogue',
          'visualDescription',
          'cameraLighting',
          'imageToVideoPrompt',
          'audioSFX'
        ]
      }
    }
  },
  required: [
    'title',
    'logline',
    'genre',
    'targetAudience',
    'colorPalette',
    'moodTheme',
    'totalDuration',
    'suggestedBGM',
    'directorNotes',
    'scenes'
  ]
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { 
      premise, 
      styleName = '3D Pixar', 
      customStyleDetails = '', 
      shotCount = 7, 
      targetAiModel = 'Kling AI', 
      aspectRatio = '16:9',
      language = 'id' 
    } = body;

    if (!premise) {
      return new Response(JSON.stringify({ error: 'Premise is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Access Cloudflare Workers runtime environment variables
    const apiKey = (locals as any)?.runtime?.env?.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const systemPrompt = \`You are an expert animation storyboard director.
Transform this premise into exactly \${shotCount} connected animation shots.
Visual Style: \${styleName}. Target AI: \${targetAiModel}. Aspect Ratio: \${aspectRatio}.
Ensure each shot has dialogue, visual description, camera/lighting, and an ultra-optimized image-to-video AI prompt ready to paste.\`;

    // Execute Gemini 2.5 Flash with Structured Outputs
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: \`\${systemPrompt}\\n\\nPremise: "\${premise}"\` }]
        }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: storyboardResponseSchema,
      }
    });

    return new Response(JSON.stringify({ success: true, data: JSON.parse(response.text!) }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};`;

  const astroConfigCode = `// astro.config.mjs
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  output: 'server', // Full SSR Mode
  adapter: cloudflare({
    mode: 'advanced', // Cloudflare Workers runtime
    runtime: {
      mode: 'local'
    }
  }),
  integrations: [react(), tailwind()]
});`;

  const wranglerConfigCode = `# wrangler.toml - Cloudflare Workers Configuration
name = "animstory-maker"
main = "dist/_worker.js"
compatibility_date = "2026-08-25"
compatibility_flags = ["nodejs_compat"]

[vars]
ENVIRONMENT = "production"

# Secret configured via: npx wrangler secret put GEMINI_API_KEY
# GEMINI_API_KEY = "AIzaSy..."`;

  const architectureExplanation = `### 🌟 Arsitektur Astro + Cloudflare Workers + Gemini 2.5 Flash

1. **Astro SSR (Server-Side Rendering)**:
   - Endpoint \`/src/pages/api/generate-storyboard.ts\` didefinisikan dengan \`export const prerender = false;\` dan \`export const runtime = 'cloudflare-workers'\`.
   - Menggunakan format modern \`APIRoute\` dari Astro untuk menerima payload JSON dari form interaktif.

2. **Cloudflare Workers Edge Compatibility**:
   - Di Cloudflare Workers, \`@google/genai\` berjalan lancar dengan flag \`nodejs_compat\`.
   - Environment variables diinjeksi via \`locals.runtime.env.GEMINI_API_KEY\` pada Cloudflare Pages / Workers context.

3. **Gemini 2.5 Flash dengan Structured Outputs (JSON Schema)**:
   - Model \`gemini-2.5-flash\` menghasilkan output JSON yang 100% valid dan sesuai schema \`Type.OBJECT\` & \`Type.ARRAY\`.
   - Menjamin setiap scene memiliki: **Narasi/Dialog**, **Deskripsi Visual**, **Kamera/Lighting**, **Optimized Image-to-Video AI Prompt**, dan **Audio SFX**.

4. **Multi-Format Video Engine Ready**:
   - Prompt video yang dihasilkan disesuaikan dengan parameter gerak kamera untuk Kling AI, Runway Gen-3 Alpha, Luma Dream Machine, Google Veo 2, dan Sora.`;

  const activeCode = 
    activeTab === 'endpoint' ? astroEndpointCode :
    activeTab === 'astroConfig' ? astroConfigCode :
    activeTab === 'wrangler' ? wranglerConfigCode :
    architectureExplanation;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(activeCode);
    if (ok) {
      setIsCopied(true);
      onShowToast('Kode berhasil disalin ke clipboard!');
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Astro & Cloudflare Workers Runtime Blueprint
              </h3>
              <p className="text-xs text-slate-400">
                Backend Implementation with Gemini 2.5 Flash Structured Outputs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('endpoint')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'endpoint'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              src/pages/api/generate-storyboard.ts
            </button>

            <button
              onClick={() => setActiveTab('astroConfig')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'astroConfig'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              astro.config.mjs
            </button>

            <button
              onClick={() => setActiveTab('wrangler')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'wrangler'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              wrangler.toml
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'architecture'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📖 Arsitektur
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? 'Tersalin!' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Code Content View */}
        <div className="flex-1 overflow-y-auto bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 leading-relaxed scrollbar-thin">
          <pre className="whitespace-pre-wrap select-all">{activeCode}</pre>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Astro v4.x • Cloudflare Workers Edge Adapter • Gemini 2.5 Flash</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
