import React, { useState } from 'react';
import { 
  Sparkles, 
  Wand2, 
  Sliders, 
  Film, 
  Tv, 
  Smartphone, 
  Square, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Globe, 
  Lightbulb, 
  Play, 
  Check,
  Zap,
  Info
} from 'lucide-react';
import { STYLE_PRESETS, SAMPLE_PREMISES, TARGET_AI_MODELS, ASPECT_RATIOS } from '../data/styles';
import { AnimationStyleId, GenerateStoryboardRequest, StylePreset } from '../types';
import { fetchPremiseSuggestions } from '../services/api';

interface StoryPremiseInputProps {
  onGenerate: (req: GenerateStoryboardRequest) => Promise<void>;
  isLoading: boolean;
}

export const StoryPremiseInput: React.FC<StoryPremiseInputProps> = ({ onGenerate, isLoading }) => {
  const [premise, setPremise] = useState<string>(
    'Seorang penjaga mercusuar tua yang kesepian di pulau terpencil menemukan bayi paus bercahaya kosmis yang terdampar saat badai malam. Mereka bekerja sama memperbaiki lentera mercusuar yang padam sebelum kapal kargo besar menabrak karang tajam.'
  );
  const [selectedStyleId, setSelectedStyleId] = useState<AnimationStyleId>('3d_pixar');
  const [customStyleDetails, setCustomStyleDetails] = useState<string>('');
  const [shotCount, setShotCount] = useState<number>(7);
  const [targetAiModel, setTargetAiModel] = useState<string>('Kling AI (v1.5 / v1.6)');
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [language, setLanguage] = useState<string>('id');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isBrainstorming, setIsBrainstorming] = useState<boolean>(false);
  const [brainstormSuggestions, setBrainstormSuggestions] = useState<any[]>([]);
  const [showBrainstormModal, setShowBrainstormModal] = useState<boolean>(false);

  const selectedStyle = STYLE_PRESETS.find((s) => s.id === selectedStyleId) || STYLE_PRESETS[0];

  const handleSelectSample = (sample: typeof SAMPLE_PREMISES[0]) => {
    setPremise(sample.premise);
    setSelectedStyleId(sample.style);
    setShotCount(sample.shots);
  };

  const handleBrainstorm = async () => {
    setIsBrainstorming(true);
    setShowBrainstormModal(true);
    try {
      const suggestions = await fetchPremiseSuggestions(selectedStyle.name);
      setBrainstormSuggestions(suggestions);
    } catch (err) {
      console.error('Failed to brainstorm:', err);
    } finally {
      setIsBrainstorming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!premise.trim() || isLoading) return;

    onGenerate({
      premise: premise.trim(),
      styleId: selectedStyleId,
      styleName: selectedStyle.name,
      customStyleDetails: customStyleDetails.trim() || selectedStyle.promptModifier,
      shotCount,
      targetAiModel,
      aspectRatio,
      language,
    });
  };

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header & Sample Chips */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-amber-400" />
              <label htmlFor="premise-input" className="font-semibold text-white text-base">
                1. Masukkan Premis Cerita Animasi
              </label>
            </div>
            
            {/* Quick Inspiration Button */}
            <button
              type="button"
              id="btn-brainstorm"
              onClick={handleBrainstorm}
              disabled={isBrainstorming}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-all"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>{isBrainstorming ? 'Mencari Ide...' : '✨ Ide Premis Ajaib'}</span>
            </button>
          </div>

          {/* Quick Preset Premise Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-slate-500" /> Contoh:
            </span>
            {SAMPLE_PREMISES.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                id={`btn-sample-premise-${idx}`}
                onClick={() => handleSelectSample(sample)}
                className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 whitespace-nowrap transition-colors flex items-center gap-1"
              >
                <span>{sample.title}</span>
                <span className="text-[10px] text-amber-400/80">({sample.shots} shots)</span>
              </button>
            ))}
          </div>

          {/* Text Area */}
          <div className="relative mt-2">
            <textarea
              id="premise-input"
              rows={4}
              value={premise}
              onChange={(e) => setPremise(e.target.value)}
              placeholder="Ceritakan premis animasi Anda (e.g., Karakter utama, konflik visual, latar tempat, dan resolusi yang diinginkan)..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all resize-y"
              required
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className="text-[11px] text-slate-400">
                {premise.length} karakter
              </span>
              {premise && (
                <button
                  type="button"
                  id="btn-clear-premise"
                  onClick={() => setPremise('')}
                  className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Animation Style Selector */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-rose-400" />
              <span className="font-semibold text-white text-base">
                2. Pilih Gaya Animasi (Art Style Preset)
              </span>
            </div>
            <span className="text-xs text-rose-300 font-medium px-2 py-0.5 bg-rose-950/50 border border-rose-800/40 rounded-md">
              {selectedStyle.name}
            </span>
          </div>

          {/* Style Grid Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {STYLE_PRESETS.map((style) => {
              const isSelected = selectedStyleId === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  id={`btn-style-${style.id}`}
                  onClick={() => setSelectedStyleId(style.id)}
                  className={`relative text-left p-3 rounded-xl border transition-all duration-200 flex flex-col justify-between h-28 group ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-500 ring-2 ring-amber-500/30 shadow-lg shadow-amber-500/10'
                      : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-700/60">
                      {style.badge}
                    </span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center text-slate-950">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                      {style.name.split('/')[0]}
                    </h4>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-tight">
                      {style.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Style Detail & Keywords preview */}
          <div className="mt-3 p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">Visual Keywords:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedStyle.sampleKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[11px]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Shot Count & Target AI Configurations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {/* Shot Count (5-10 shots) */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400" />
                Jumlah Shot / Scene:
              </span>
              <span className="text-xs font-bold text-indigo-400 px-2 py-0.5 bg-indigo-950/80 border border-indigo-800/60 rounded">
                {shotCount} Shots
              </span>
            </div>
            {/* Shot selector buttons */}
            <div className="flex items-center justify-between gap-1 mt-2">
              {[5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  id={`btn-shotcount-${num}`}
                  onClick={() => setShotCount(num)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    shotCount === num
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 mt-2">
              Estimasi durasi total: ~{shotCount * 4} - {shotCount * 5} detik animasi
            </p>
          </div>

          {/* Target Video AI Engine */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                Target Video AI Tool:
              </span>
            </div>
            <select
              id="select-ai-tool"
              value={targetAiModel}
              onChange={(e) => setTargetAiModel(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
            >
              {TARGET_AI_MODELS.map((model) => (
                <option key={model.name} value={model.name}>
                  {model.name} — {model.tag}
                </option>
              ))}
            </select>
            <p className="text-[10px] text-slate-500 mt-2">
              Prompt video akan dioptimalkan dengan syntax spesifik engine ini.
            </p>
          </div>

          {/* Aspect Ratio & Language */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Tv className="w-4 h-4 text-cyan-400" />
                Aspek Rasio & Bahasa:
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                id="select-aspect-ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {ASPECT_RATIOS.map((ratio) => (
                  <option key={ratio.value} value={ratio.value}>
                    {ratio.label}
                  </option>
                ))}
              </select>

              <select
                id="select-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="id">🇮🇩 Bahasa Indonesia</option>
                <option value="en">🇬🇧 English</option>
              </select>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">
              Format frame: {aspectRatio} • Narasi & Visual dalam bahasa terpilih
            </p>
          </div>
        </div>

        {/* Advanced Accordion for Custom Camera & Lighting Nuances */}
        <div className="border-t border-slate-800/80 pt-3">
          <button
            type="button"
            id="btn-toggle-advanced"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Pengaturan Sutradara Tambahan (Opsional)</span>
            {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showAdvanced && (
            <div className="mt-3 p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">
                  Detail Arahan Visual / Gaya Kustom Tambahan:
                </label>
                <input
                  type="text"
                  id="input-custom-style"
                  value={customStyleDetails}
                  onChange={(e) => setCustomStyleDetails(e.target.value)}
                  placeholder={`Contoh: Tambahkan sentuhan kabut tebal, pencahayaan remang-remang, palet warna oranye sunset... (default: ${selectedStyle.promptModifier.slice(0, 60)}...)`}
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Backend Gemini 2.5 Flash Structured Outputs siap memecah {shotCount} adegan</span>
          </div>

          <button
            type="submit"
            id="btn-generate-storyboard"
            disabled={isLoading || !premise.trim()}
            className={`w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm text-slate-950 flex items-center justify-center gap-2.5 shadow-lg transition-all duration-200 ${
              isLoading || !premise.trim()
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-70'
                : 'bg-gradient-to-r from-amber-400 via-amber-300 to-rose-400 hover:from-amber-300 hover:to-rose-300 active:scale-98 shadow-amber-500/20'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Menganalisis & Menyusun {shotCount} Shots...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>Generate Storyboard ({shotCount} Scenes)</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Brainstorm Modal */}
      {showBrainstormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Ide Premis Cerita Animasi Ajaib</h3>
              </div>
              <button
                onClick={() => setShowBrainstormModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {isBrainstorming ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-sm text-slate-300 font-medium">
                  Gemini 2.5 Flash sedang memikirkan 4 ide cerita animasi spektakuler untuk "{selectedStyle.name}"...
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {brainstormSuggestions.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setPremise(item.premise);
                      if (item.recommendedShots) setShotCount(item.recommendedShots);
                      setShowBrainstormModal(false);
                    }}
                    className="p-3.5 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/50 rounded-xl cursor-pointer transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-semibold text-sm text-amber-300 group-hover:text-amber-200">
                        {item.title}
                      </h4>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {item.recommendedShots || 7} Shots • {item.genreTag || 'Animasi'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.premise}
                    </p>
                    <span className="text-[11px] text-amber-400/80 font-medium mt-2 inline-block group-hover:underline">
                      Gunakan Ide Ini →
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={handleBrainstorm}
                disabled={isBrainstorming}
                className="px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 rounded-lg"
              >
                Acak Ide Baru
              </button>
              <button
                type="button"
                onClick={() => setShowBrainstormModal(false)}
                className="px-4 py-1.5 text-xs text-slate-200 bg-slate-700 hover:bg-slate-600 rounded-lg"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
