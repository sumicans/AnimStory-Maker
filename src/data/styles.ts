import { StylePreset } from '../types';

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: '3d_pixar',
    name: '3D Pixar / Disney 3D',
    badge: '3D CGI',
    description: 'Subsurface scattering, expressive character eyes, volumetric lighting, rich Disney/Pixar cinematic textures.',
    icon: 'Sparkles',
    promptModifier: 'Pixar 3D animation style, Disney RenderMan quality, vibrant expressive characters, soft subsurface scattering skin, stylized proportions, cinematic raytraced volumetric lighting, 8k render, masterpiece.',
    sampleKeywords: ['Subsurface scattering', 'Expressive eyes', 'Soft volumetric glow', 'Stylized 3D geometry'],
    gradient: 'from-amber-500 to-rose-500',
    accentColor: '#f59e0b'
  },
  {
    id: 'anime_ghibli',
    name: 'Studio Ghibli / Makoto Shinkai Anime',
    badge: '2D Anime',
    description: 'Hand-painted lush watercolor backgrounds, nostalgic atmospheric clouds, evocative cel-shading and wind motion.',
    icon: 'Feather',
    promptModifier: 'Studio Ghibli aesthetic, Hayao Miyazaki inspired, hand-drawn anime animation, lush painted background, Makoto Shinkai dramatic sky lighting, vibrant pastel tones, emotional anime cinematic composition, detailed 2D cel animation.',
    sampleKeywords: ['Hand-painted clouds', 'Lush foliage', 'Warm sunbeams', 'Cel-shaded lineart'],
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: '#10b981'
  },
  {
    id: 'claymation',
    name: 'Claymation / Aardman Stop-Motion',
    badge: 'Stop-Motion',
    description: 'Tactile plasticine texture, visible artisan fingerprints, tactile depth of field, handcrafted charming micro-movements.',
    icon: 'Smile',
    promptModifier: 'Claymation stop-motion style, Aardman animations aesthetic, handcrafted plasticine clay model, visible clay fingerprint textures, shallow depth of field, physical miniature studio lighting, 12fps tactile motion feel, Coraline and Wallace and Gromit vibe.',
    sampleKeywords: ['Plasticine texture', 'Fingerprint details', 'Miniature lighting', '12fps tactile jitter'],
    gradient: 'from-orange-500 to-amber-700',
    accentColor: '#ea580c'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 3D / Neo-Tokyo Sci-Fi',
    badge: 'Sci-Fi 3D',
    description: 'Bioluminescent neon reflections, holographic UI glitch, atmospheric rain on chrome, futuristic high-tech grit.',
    icon: 'Zap',
    promptModifier: 'Cyberpunk stylized 3D anime cinematic, unreal engine 5 render, neon drenched chromatic aberration, rainy reflective asphalt, holographic overlays, moody teal and magenta rim lighting, anamorphic lens flare.',
    sampleKeywords: ['Neon rim lighting', 'Hologram particles', 'Reflective wet chrome', 'Anamorphic streaks'],
    gradient: 'from-fuchsia-600 to-cyan-500',
    accentColor: '#d946ef'
  },
  {
    id: 'vintage_2d',
    name: '1930s Vintage Rubber Hose / Cuphead',
    badge: 'Retro 2D',
    description: 'Sepia film grain, bouncy rubbery limbs, ink-and-paint grain, halftone vintage cel-animation nostalgic charm.',
    icon: 'Radio',
    promptModifier: '1930s vintage rubber hose animation style, Fleischer studios and Cuphead style, black and white sepia ink wash, film grain, jittery hand-drawn line boil, bouncing rhythmic exaggerated physics, authentic vintage film reel patina.',
    sampleKeywords: ['Rubber hose limbs', 'Film grain & scratches', 'Sepia ink wash', 'Exaggerated squash & stretch'],
    gradient: 'from-amber-800 to-yellow-600',
    accentColor: '#b45309'
  },
  {
    id: 'stop_motion',
    name: 'Papercraft Stop-Motion & Origami',
    badge: 'Craft Motion',
    description: 'Layered textured craft paper, cardboard shadowbox aesthetics, geometric folds, warm tactile studio illumination.',
    icon: 'Scissors',
    promptModifier: 'Papercraft cutout stop-motion animation, layered cardboard shadowbox dioramas, tactile watercolor textured paper edges, clean geometric origami folds, soft overhead studio spotlight with casting shadows, whimsical storybook craft.',
    sampleKeywords: ['Cardboard layers', 'Textured paper edges', 'Shadowbox depth', 'Stop-motion shutter feel'],
    gradient: 'from-lime-600 to-emerald-700',
    accentColor: '#65a30d'
  },
  {
    id: 'dark_noir',
    name: 'Comic Noir / Spider-Verse Graphic Style',
    badge: 'Stylized Comic',
    description: 'Halftone dot shading, stark chiaroscuro shadows, dynamic ink crosshatching, bold graphic novel visual punch.',
    icon: 'Eye',
    promptModifier: 'Spider-Verse dynamic stylized comic book animation, visible Ben-Day dots and halftone textures, high-contrast chiaroscuro shadows, sharp ink linework, chromatic RGB separation, bold dramatic comic framing, vivid stylized color accents.',
    sampleKeywords: ['Ben-Day halftone dots', 'RGB chromatic offset', 'Heavy ink shadows', 'Comic panel dynamic angles'],
    gradient: 'from-violet-900 to-pink-600',
    accentColor: '#8b5cf6'
  },
  {
    id: 'watercolor',
    name: 'Dreamy Watercolor & Ink Wash',
    badge: 'Painterly',
    description: 'Flowing wet-on-wet pigments, bleeding paint gradients, gentle poetic brushstrokes, ethereal impressionistic atmosphere.',
    icon: 'Palette',
    promptModifier: 'Impressionistic painterly watercolor animation, wet-on-wet pigment bleeding, textured Arches cold-press watercolor paper canvas, ethereal pastel color washes, spontaneous ink splatters, lyrical poetic light and motion.',
    sampleKeywords: ['Wet-on-wet bleeding', 'Visible brush strokes', 'Pastel color wash', 'Paper grain texture'],
    gradient: 'from-sky-400 to-indigo-600',
    accentColor: '#0284c7'
  },
  {
    id: 'low_poly',
    name: 'Isometric Low-Poly Stylized 3D',
    badge: 'Indie 3D',
    description: 'Clean faceted polygonal geometry, pastel gradient lighting, tilt-shift miniature camera feel, cozy diorama charm.',
    icon: 'Box',
    promptModifier: 'Low-poly 3D stylized art style, Monument Valley aesthetic, clean geometric polygon facets, soft ambient occlusion, pastel flat shading with warm sunlight, tilt-shift miniature diorama perspective, clean isometric composition.',
    sampleKeywords: ['Faceted polygon faces', 'Tilt-shift miniature DOF', 'Pastel flat shading', 'Isometric framing'],
    gradient: 'from-teal-500 to-blue-600',
    accentColor: '#0d9488'
  },
  {
    id: 'chibi_cute',
    name: 'Chibi Kawaii 3D / Pop Mart Toy',
    badge: 'Kawaii 3D',
    description: 'Adorable oversized head proportions, smooth vinyl toy finish, soft candy pastel tones, ultra-cute joyful vibes.',
    icon: 'Heart',
    promptModifier: 'Chibi 3D vinyl collectible toy style, Pop Mart and blind box figurine aesthetic, smooth matte plastic texture, oversized head and cute mini body, candy pastel studio lighting, soft glossy reflections, ultra-adorable expressions.',
    sampleKeywords: ['Vinyl toy matte finish', 'Chibi cute proportions', 'Candy pastel palette', 'Soft warm bounce light'],
    gradient: 'from-pink-400 to-rose-500',
    accentColor: '#ec4899'
  }
];

export const SAMPLE_PREMISES = [
  {
    title: 'Mercusuar & Bayi Paus Cahaya',
    premise: 'Seorang penjaga mercusuar tua yang kesepian di pulau terpencil menemukan bayi paus bercahaya kosmis yang terdampar saat badai malam. Mereka bekerja sama memperbaiki lentera mercusuar yang padam sebelum kapal kargo besar menabrak karang tajam.',
    style: '3d_pixar' as const,
    shots: 7
  },
  {
    title: 'Koki Robot vs Raja Street Food Neo-Tokyo',
    premise: 'Sebuah robot pembersih rongsokan bercita-cita menjadi master ramen di pasar malam Neo-Tokyo. Dia menantang koki manusia legendaris dalam duel memasak menggunakan bahan bakar roket cair dan resep kuno nenek moyang.',
    style: 'cyberpunk' as const,
    shots: 8
  },
  {
    title: 'Naga Tanah Liat Peniup Gelembung',
    premise: 'Seekor naga mungil dari tanah liat tidak bisa menyemburkan api seperti saudara-saudaranya. Namun ketika desa terancam oleh serangga kristal raksasa, dia menyadari napasnya bisa meniup gelembung kaca pelindung yang ajaib.',
    style: 'claymation' as const,
    shots: 6
  },
  {
    title: 'Surat Terakhir Kurir Burung Pipit',
    premise: 'Di era pra-elektronik desa pedesaan berangin, seekor burung pipit pos mengemban misi terakhir: mengantarkan surat lamaran yang terlambat 50 tahun melintasi badai salju ke nenek tua di puncak bukit.',
    style: 'anime_ghibli' as const,
    shots: 8
  }
];

export const TARGET_AI_MODELS = [
  {
    name: 'Kling AI (v1.5 / v1.6)',
    tag: 'Camera Motion & Realism',
    promptSyntaxHint: 'Best with explicit camera movements: [Pan Right], [Dolly In], [Orbit 360], high motion score (5-8).'
  },
  {
    name: 'Runway Gen-3 Alpha',
    tag: 'Cinematic Lighting & Depth',
    promptSyntaxHint: 'Best with prompt structure: [Camera Shot] + [Subject Action] + [Lighting / Environment] + [Style Modifier].'
  },
  {
    name: 'Luma Dream Machine',
    tag: 'Dynamic Physics & Action',
    promptSyntaxHint: 'Excels at continuous fluid transitions, fluid dynamics, character motion with directional speed.'
  },
  {
    name: 'Google Veo 2 / OpenAI Sora',
    tag: 'Long Shot Coherence',
    promptSyntaxHint: 'Understands complex cinematic natural language descriptions, 3D physics, exact lens sizes (35mm/50mm/85mm).'
  },
  {
    name: 'Hailuo AI / Minimax',
    tag: 'Expressive Characters & Anime',
    promptSyntaxHint: 'High fidelity face consistency, expressive emotion changes, smooth stylized animation pacing.'
  }
];

export const ASPECT_RATIOS = [
  { label: '16:9 Landscape (YouTube / Cinema)', value: '16:9', icon: 'Tv' },
  { label: '9:16 Vertical (TikTok / Reels / Shorts)', value: '9:16', icon: 'Smartphone' },
  { label: '1:1 Square (Instagram Post)', value: '1:1', icon: 'Square' },
  { label: '2.39:1 CinemaScope (Anamorphic Epic)', value: '2.39:1', icon: 'Film' }
];
