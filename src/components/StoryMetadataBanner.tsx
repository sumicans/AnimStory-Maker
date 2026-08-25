import React from 'react';
import { 
  Clapperboard, 
  Clock, 
  Music, 
  Palette, 
  Sliders, 
  Sparkles, 
  UserCheck, 
  Download, 
  FileJson, 
  Copy, 
  Layers 
} from 'lucide-react';
import { StoryboardProject } from '../types';
import { exportToPdf, exportToJson } from '../utils/exportUtils';

interface StoryMetadataBannerProps {
  project: StoryboardProject;
  onOpenBatchPrompts: () => void;
}

export const StoryMetadataBanner: React.FC<StoryMetadataBannerProps> = ({
  project,
  onOpenBatchPrompts,
}) => {
  const { metadata, styleName, targetAiModel, aspectRatio, scenes } = project;

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
      {/* Decorative gradient highlight */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* Top bar: Title & Export Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                {metadata.genre}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                Style: {styleName}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                Ratio: {aspectRatio}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60">
                {scenes.length} Scenes / Shots
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {metadata.title}
            </h1>
            <p className="text-sm text-slate-300 italic mt-1 max-w-3xl leading-relaxed">
              "{metadata.logline}"
            </p>
          </div>

          {/* Action Button Group */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <button
              id="btn-banner-batch"
              onClick={onOpenBatchPrompts}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md transition-all active:scale-95"
            >
              <Layers className="w-4 h-4" />
              <span>Copy All Prompts ({scenes.length})</span>
            </button>

            <button
              id="btn-banner-pdf"
              onClick={() => exportToPdf(project)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-xl shadow-md transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF Table</span>
            </button>

            <button
              id="btn-banner-json"
              onClick={() => exportToJson(project)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 transition-all active:scale-95"
            >
              <FileJson className="w-4 h-4 text-emerald-400" />
              <span>JSON</span>
            </button>
          </div>
        </div>

        {/* Story details grid: Color Palette, BGM, Mood, Duration, Director Notes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* Mood & Duration */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-400 font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Durasi & Emosi:</span>
            </div>
            <p className="font-semibold text-slate-200">
              Total: {metadata.totalDuration}
            </p>
            <p className="text-slate-400 text-[11px] line-clamp-1">
              Mood: {metadata.moodTheme}
            </p>
          </div>

          {/* Color Palette */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-400 font-medium">
              <Palette className="w-3.5 h-3.5 text-pink-400" />
              <span>Palet Warna Utama:</span>
            </div>
            <div className="flex items-center gap-2 pt-0.5">
              {metadata.colorPalette.slice(0, 5).map((color, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-700 shadow-sm"
                    style={{ backgroundColor: color.startsWith('#') ? color : '#3b82f6' }}
                    title={color}
                  />
                  <span className="text-[10px] text-slate-400 font-mono hidden xl:inline">
                    {color}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested BGM */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-400 font-medium">
              <Music className="w-3.5 h-3.5 text-indigo-400" />
              <span>Rekomendasi BGM / Scoring:</span>
            </div>
            <p className="text-slate-200 font-medium line-clamp-2 leading-relaxed">
              {metadata.suggestedBGM}
            </p>
          </div>

          {/* Target Model & Audiens */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-400 font-medium">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target AI & Audiens:</span>
            </div>
            <p className="text-slate-200 font-medium line-clamp-1">
              {targetAiModel}
            </p>
            <p className="text-slate-400 text-[11px] line-clamp-1">
              Audiens: {metadata.targetAudience}
            </p>
          </div>
        </div>

        {/* Director Notes */}
        {metadata.directorNotes && (
          <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-slate-300">Catatan Sutradara & Kontinuitas: </span>
              <span className="text-slate-400 leading-relaxed">{metadata.directorNotes}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
