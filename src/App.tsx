import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Film, 
  Sparkles, 
  Layers, 
  Download, 
  Code2, 
  ChevronRight, 
  RotateCcw,
  CheckCircle2,
  Wand2,
  Video,
  Info
} from 'lucide-react';
import { StoryboardProject, SceneShot, GenerateStoryboardRequest } from './types';
import { generateStoryboard } from './services/api';
import { Navbar } from './components/Navbar';
import { StoryPremiseInput } from './components/StoryPremiseInput';
import { StoryMetadataBanner } from './components/StoryMetadataBanner';
import { StoryboardTable } from './components/StoryboardTable';
import { ShotEditModal } from './components/ShotEditModal';
import { AstroCodeModal } from './components/AstroCodeModal';
import { PromptBatchDrawer } from './components/PromptBatchDrawer';
import { Toast } from './components/Toast';

// Pre-seeded high quality sample project for instant preview
const INITIAL_DEMO_PROJECT: StoryboardProject = {
  id: 'proj_demo_lighthouse_whale',
  premise: 'Seorang penjaga mercusuar tua yang kesepian di pulau terpencil menemukan bayi paus bercahaya kosmis yang terdampar saat badai malam. Mereka bekerja sama memperbaiki lentera mercusuar yang padam sebelum kapal kargo besar menabrak karang tajam.',
  styleId: '3d_pixar',
  styleName: '3D Pixar / Disney 3D',
  shotCount: 7,
  targetAiModel: 'Kling AI (v1.5 / v1.6)',
  aspectRatio: '16:9',
  language: 'id',
  createdAt: new Date().toISOString(),
  metadata: {
    title: 'Lentera Samudra & Paus Kosmik',
    logline: 'Di puncak tebing karang badai, persahabatan mustahil antara penjaga mercusuar dan paus kosmis menyelamatkan ratusan nyawa pelaut.',
    genre: 'Emotional Fantasy Adventure',
    targetAudience: 'Family & Animation Lovers',
    colorPalette: ['#0f172a', '#38bdf8', '#fbbf24', '#f43f5e', '#6366f1'],
    moodTheme: 'Nostalgic, Heartwarming, & High-Stakes Climax',
    totalDuration: '32s',
    suggestedBGM: 'Orchestral strings with gentle accordion leading into grand brass crescendo and celestial harp chimes',
    directorNotes: 'Pertahankan kontras dramatis antara badai gelap gulita dan pancaran cahaya biru bioluminescent dari kulit bayi paus. Gunakan lensa 35mm untuk keintiman karakter dan 24mm untuk skala luas tebing laut.',
  },
  scenes: [
    {
      shotNumber: 1,
      shotTitle: 'Mercusuar di Tengah Badai Amuk',
      timestamp: '00:00 - 00:05',
      durationSeconds: 5,
      narrationDialogue: 'NARATOR: "Di ujung dunia yang sunyi, Kakek Bram selalu percaya setiap lentera punya jiwa pelindung..."',
      visualDescription: 'Bram (70-an, janggut putih lebat, jas hujan kuning tua) berdiri di balkon mercusuar batu tinggi. Hujan deras dan ombak hitam setinggi 10 meter menghantam tebing karang. Tiba-tiba petir menyambar lentera utama, mematikan bola lampu kaca raksasa.',
      cameraLighting: 'Extreme Wide Shot perlahan [Slow Crane Down] mendekati balkon mercusuar. Lighting: Kilatan petir dingin (6500K) bergantian dengan kegelapan pekat laut malam.',
      imageToVideoPrompt: '3D Pixar animation style, extreme wide shot of a tall stone lighthouse battered by massive 10-meter storm waves, dark turbulent ocean, lightning strikes the Fresnel glass bulb causing sparks, an old bearded lighthouse keeper in yellow slicker raincoat gasps on the balcony, dramatic low-key rim lighting, octane 8k render, hyper-detailed fluid water physics.',
      audioSFX: 'Gemuruh guntur dahsyat, deru ombak laut ganas, desis percikan api listrik konsleting.',
    },
    {
      shotNumber: 2,
      shotTitle: 'Sosok Berpendar di Laguna Karang',
      timestamp: '00:05 - 00:09',
      durationSeconds: 4,
      narrationDialogue: 'BRAM (terengah-engah): "Cahaya apa itu di bawah sana...?"',
      visualDescription: 'Bram menuruni tangga karang terjal dengan lentera minyak kecil di tangan. Di laguna dangkal, ia melihat bayi paus mungil dengan pola konstelasi bintang bercahaya cyan cerah pada kulit halusnya, terdampar di antara bebatuan basah.',
      cameraLighting: 'Medium Tracking Shot mengikuti langkah terburu-buru Bram, lalu [Low Angle Tilt Up] saat melihat paus. Lighting: Pendaran biru cyan magis (480nm) menerangi wajah Bram dengan pantulan hangat.',
      imageToVideoPrompt: 'Pixar 3D animation style, medium shot following old lighthouse keeper descending wet rocky cliff stairs, camera tilts down to reveal an adorable baby whale glowing with cosmic cyan constellation patterns stranded in shallow tide pool, soft bioluminescent subsurface scattering light on wet stones, cinematic atmosphere, 8k masterpiece.',
      audioSFX: 'Suara desau angin basah, tetesan air di batu karang, suara siulan lembut melankolis dari bayi paus.',
    },
    {
      shotNumber: 3,
      shotTitle: 'Ikatan Pertama & Sentuhan Hangat',
      timestamp: '00:09 - 00:14',
      durationSeconds: 5,
      narrationDialogue: 'BRAM: "Jangan takut, anak kecil. Kita harus menyelamatkan kapal itu bersama."',
      visualDescription: 'Bram berlutut di air dingin dan dengan lembut meletakkan tangannya di dahi bayi paus. Bayi paus membuka mata bulatnya yang besar dan ekspresif, mendengkur lembut, memancarkan gelombang partikel debu cahaya ke udara.',
      cameraLighting: 'Close-Up Shot [Subtle Push-In] pada tatapan mata keduanya. Lighting: Rembrandt lighting lembut dengan cahaya hangat keemasan dari lentera Bram bercampur cyan glow bayi paus.',
      imageToVideoPrompt: 'Disney Pixar style close-up shot, compassionate old man gently touching the forehead of an adorable baby whale with glowing starry eyes, luminous golden and cyan particle dust floating in the rain, emotional facial acting, highly expressive 3D character animation, depth of field f/1.8, 8k render.',
      audioSFX: 'Dengkuran resonansi paus kosmik yang merdu (harmonics), desiran partikel sihir.',
    },
    {
      shotNumber: 4,
      shotTitle: 'Ancaman Kapal Kargo Raksasa',
      timestamp: '00:14 - 00:18',
      durationSeconds: 4,
      narrationDialogue: 'SFX: (KLAKSON KAPAL BERGAUNG PANJANG: HOOOONK!)',
      visualDescription: 'Di kejauhan horizon laut yang gelap pekat, siluet kapal kargo kontainer raksasa melaju kencang tanpa menyadari karang tajam tepat di depannya. Bram menunjuk ke atas puncak mercusuar.',
      cameraLighting: 'Dutch Angle Wide Shot [Quick Zoom-In] ke arah siluet kapal, lalu [Pan Left] ke arah menara mercusuar yang gelap. Lighting: Siluet dramatis dengan kabut tebal dan bayangan kontras tinggi.',
      imageToVideoPrompt: 'Cinematic 3D animation, dramatic Dutch angle wide shot showing a colossal cargo container ship heading dangerously toward razor-sharp dark reef rocks in thick sea fog, pitch black horizon with lightning flashes, dynamic camera pan to dark unlit lighthouse, high tension atmosphere, unreal engine 5 render.',
      audioSFX: 'Klakson kapal laut dalam yang memekakkan telinga, deru mesin diesel berat di kejauhan.',
    },
    {
      shotNumber: 5,
      shotTitle: 'Paus Kosmis Melesat ke Puncak Menara',
      timestamp: '00:18 - 00:23',
      durationSeconds: 5,
      narrationDialogue: 'BRAM: "Sekarang, terbanglah!"',
      visualDescription: 'Dengan kibasan ekor bertenaga aurora, bayi paus meluncur naik ke udara, berenang di atmosfer malam seolah laut cair. Ia berputar mengelilingi puncak menara mercusuar, meninggalkan jejak komet berkilau.',
      cameraLighting: 'Dynamic 360-degree [Orbit Tracking Shot] mengikuti manuver terbang bayi paus dari bawah ke atas puncak menara. Lighting: Sinar aurora neon cyan dan magenta melingkari struktur menara.',
      imageToVideoPrompt: '3D Pixar animation, dynamic continuous 360 degree orbit camera shot tracking a glowing cosmic baby whale soaring gracefully into the night sky around the spiral lighthouse tower, trailing shimmering stardust ribbon particles, dramatic cinematic motion blur, volumetric aurora clouds, 8k.',
      audioSFX: 'Whoosh supersonik magis berkecepatan tinggi, denting kristal gemerlap, gesekan angin kencang.',
    },
    {
      shotNumber: 6,
      shotTitle: 'Lentera Kosmik Menyala Kembali',
      timestamp: '00:23 - 00:28',
      durationSeconds: 5,
      narrationDialogue: 'NARATOR: "Bukan minyak, bukan listrik... melainkan cahaya harapan murni."',
      visualDescription: 'Bayi paus masuk tepat ke dalam sangkar kaca Fresnel lensa mercusuar dan memancarkan sinar cahaya super terang bertenaga nebula kosmis. Berkas cahaya emas-cyan menembus kabut hingga bermil-mil ke laut lepas.',
      cameraLighting: 'Low Angle Hero Shot [Slow Dolly Out] memperlihatkan pancaran sinar menara memotong awan badai secara megah. Lighting: God rays / volumetric light beams 10,000 lumens yang spektakuler.',
      imageToVideoPrompt: '3D animated Pixar climax shot, low angle view of lighthouse top glowing with blinding radiant cosmic beam of golden and cyan volumetric light rays piercing through heavy storm clouds, illuminating miles of turbulent ocean surface, grand cinematic composition, god rays, raytraced lighting, 8k render.',
      audioSFX: 'Ledakan resonansi cahaya murni berfrekuensi tinggi, paduan suara koral orkestra megah.',
    },
    {
      shotNumber: 7,
      shotTitle: 'Kapal Selamat & Lambaian Fajar',
      timestamp: '00:28 - 00:32',
      durationSeconds: 4,
      narrationDialogue: 'BRAM (tersenyum bahagia): "Terima kasih, kawan kecil..."',
      visualDescription: 'Kapal kargo berhasil memutar kemudi tepat waktu, menjauh dari karang. Fajar pagi keemasan mulai menyingsing di ufuk timur. Bayi paus melompat gembira di permukaan laut yang tenang sebelum menyelam, melambaikan ekornya kepada Bram.',
      cameraLighting: 'Wide Sunset/Sunrise Shot [Slow Crane Up] ke angkasa. Lighting: Golden hour hangat (3200K) dengan pantulan pastel jingga dan ungu di permukaan air laut yang damai.',
      imageToVideoPrompt: 'Heartwarming 3D Pixar animation ending shot, sunrise golden hour morning light over calm sparkling sea, cargo ship safely sailing away in distance, cute glowing baby whale breaching joyful arc over water waving goodbye to happy old man standing on lighthouse pier, peaceful emotional resolution, 8k masterpiece.',
      audioSFX: 'Kecipak air laut tenang, kicauan burung camar pagi hari, melodi piano penutup yang manis.',
    },
  ],
};

export default function App() {
  const [project, setProject] = useState<StoryboardProject | null>(INITIAL_DEMO_PROJECT);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success');
  
  // Modals & Drawers state
  const [editingShot, setEditingShot] = useState<SceneShot | null>(null);
  const [editMode, setEditMode] = useState<'manual' | 'ai'>('manual');
  const [showAstroModal, setShowAstroModal] = useState<boolean>(false);
  const [showBatchDrawer, setShowBatchDrawer] = useState<boolean>(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage(message);
    setToastType(type);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981'],
      });
    } catch {
      // ignore
    }
  };

  const handleGenerate = async (req: GenerateStoryboardRequest) => {
    setIsLoading(true);
    setLoadingStep('Menganalisis premis dan menyusun struktur naratif...');

    const timer1 = setTimeout(() => {
      setLoadingStep('Memanggil Gemini 2.5 Flash dengan Structured Outputs JSON Schema...');
    }, 1500);

    const timer2 = setTimeout(() => {
      setLoadingStep('Mengoptimasi prompt video, tata kamera, dialog, dan lighting...');
    }, 3500);

    try {
      const newProject = await generateStoryboard(req);
      setProject(newProject);
      triggerConfetti();
      showToast(`Storyboard "${newProject.metadata.title}" berhasil di-generate (${newProject.scenes.length} shots)!`);
      // Scroll to storyboard banner
      setTimeout(() => {
        const el = document.getElementById('storyboard-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err: any) {
      console.error('Error generating storyboard:', err);
      showToast(err.message || 'Gagal menyusun storyboard. Silakan coba kembali.', 'error');
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const handleSaveShot = (updatedShot: SceneShot) => {
    if (!project) return;
    const newScenes = project.scenes.map((s) => (s.shotNumber === updatedShot.shotNumber ? updatedShot : s));
    setProject({ ...project, scenes: newScenes });
    setEditingShot(null);
    showToast(`Shot #${updatedShot.shotNumber} berhasil diperbarui!`);
  };

  const handleDeleteShot = (shotNumber: number) => {
    if (!project || project.scenes.length <= 5) {
      showToast('Minimal storyboard memiliki 5 shot sesuai standar.', 'info');
      return;
    }
    const filtered = project.scenes.filter((s) => s.shotNumber !== shotNumber);
    // Re-index sequentially
    const reindexed = filtered.map((s, idx) => ({
      ...s,
      shotNumber: idx + 1,
    }));
    setProject({ ...project, scenes: reindexed });
    showToast(`Shot #${shotNumber} dihapus.`);
  };

  const handleAddShot = () => {
    if (!project) return;
    if (project.scenes.length >= 10) {
      showToast('Maksimal storyboard adalah 10 shot.', 'info');
      return;
    }

    const nextNum = project.scenes.length + 1;
    const newShot: SceneShot = {
      shotNumber: nextNum,
      shotTitle: `Adegan Transisi #${nextNum}`,
      timestamp: `00:${String((nextNum - 1) * 4).padStart(2, '0')} - 00:${String(nextNum * 4).padStart(2, '0')}`,
      durationSeconds: 4,
      narrationDialogue: 'NARATOR: "Momen krusial terjadi..."',
      visualDescription: 'Karakter utama mengambil langkah berani di tengah lingkungan dinamis.',
      cameraLighting: 'Medium Shot [Slow Dolly In], Pencahayaan rim light hangat.',
      imageToVideoPrompt: `${project.styleName} animation style, dynamic medium shot of subject moving forward, cinematic volumetric lighting, raytraced 8k render.`,
      audioSFX: 'Suara hembusan angin halus, ketukan drum dramatis.',
    };

    setProject({ ...project, scenes: [...project.scenes, newShot] });
    showToast(`Shot #${nextNum} ditambahkan!`);
  };

  const handleMoveShot = (index: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newScenes = [...project.scenes];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newScenes.length) return;

    const temp = newScenes[index];
    newScenes[index] = newScenes[targetIndex];
    newScenes[targetIndex] = temp;

    // Re-number
    const reindexed = newScenes.map((s, idx) => ({ ...s, shotNumber: idx + 1 }));
    setProject({ ...project, scenes: reindexed });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar
        currentProject={project}
        onOpenAstroCode={() => setShowAstroModal(true)}
        onOpenBatchPrompts={() => setShowBatchDrawer(true)}
        onNewProject={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          showToast('Siap membuat cerita baru!');
        }}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Hero Tagline / Architecture Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>AI Animation Storyboard Studio</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-medium">
                Cloudflare Workers & Astro SSR
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Pecah premis cerita menjadi 5–10 shot/scene sinematik lengkap dengan Narasi, Deskripsi Visual, Kamera/Lighting, dan Optimized Video AI Prompt.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAstroModal(true)}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Lihat Backend Schema (Astro)</span>
            </button>
          </div>
        </div>

        {/* 1. Interactive Premise & Animation Style Input Form */}
        <StoryPremiseInput onGenerate={handleGenerate} isLoading={isLoading} />

        {/* Loading Indicator Overlay if generating */}
        {isLoading && (
          <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-8 text-center space-y-4 shadow-2xl animate-pulse">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">
                Gemini 2.5 Flash Sedang Bekerja...
              </h3>
              <p className="text-xs text-amber-400 font-medium">
                {loadingStep || 'Menghasilkan Structured Outputs 5-10 Scene Breakdown...'}
              </p>
            </div>
          </div>
        )}

        {/* 2. Storyboard Results Display */}
        {project && !isLoading && (
          <div id="storyboard-section" className="space-y-6 pt-2">
            {/* Story Overview Banner */}
            <StoryMetadataBanner
              project={project}
              onOpenBatchPrompts={() => setShowBatchDrawer(true)}
            />

            {/* Storyboard Shot Breakdown Table */}
            <StoryboardTable
              project={project}
              onEditShot={(shot) => {
                setEditingShot(shot);
                setEditMode('manual');
              }}
              onRefineShot={(shot) => {
                setEditingShot(shot);
                setEditMode('ai');
              }}
              onDeleteShot={handleDeleteShot}
              onAddShot={handleAddShot}
              onMoveShot={handleMoveShot}
              onShowToast={showToast}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-amber-400" />
            <span>AnimStory Maker • Powered by Google Gemini 2.5 Flash Structured Outputs</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowAstroModal(true)}
              className="hover:text-cyan-400 transition-colors"
            >
              Astro + Cloudflare Workers Blueprint
            </button>
            <span>•</span>
            <span className="text-slate-400">Export: PDF, JSON, Markdown</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {editingShot && project && (
        <ShotEditModal
          shot={editingShot}
          project={project}
          mode={editMode}
          onClose={() => setEditingShot(null)}
          onSave={handleSaveShot}
        />
      )}

      {showAstroModal && (
        <AstroCodeModal
          onClose={() => setShowAstroModal(false)}
          onShowToast={showToast}
        />
      )}

      {showBatchDrawer && project && (
        <PromptBatchDrawer
          project={project}
          onClose={() => setShowBatchDrawer(false)}
          onShowToast={showToast}
        />
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
