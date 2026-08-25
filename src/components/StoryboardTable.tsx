import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  Edit3, 
  Wand2, 
  Video, 
  Camera, 
  Volume2, 
  MessageSquare, 
  Eye, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  LayoutList, 
  LayoutGrid, 
  FileText, 
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { SceneShot, StoryboardProject } from '../types';
import { copyTextToClipboard } from '../utils/exportUtils';

interface StoryboardTableProps {
  project: StoryboardProject;
  onEditShot: (shot: SceneShot) => void;
  onRefineShot: (shot: SceneShot) => void;
  onDeleteShot: (shotNumber: number) => void;
  onAddShot: () => void;
  onMoveShot: (index: number, direction: 'up' | 'down') => void;
  onShowToast: (message: string) => void;
}

type ViewMode = 'table' | 'cards' | 'script';

export const StoryboardTable: React.FC<StoryboardTableProps> = ({
  project,
  onEditShot,
  onRefineShot,
  onDeleteShot,
  onAddShot,
  onMoveShot,
  onShowToast,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [copiedShotNum, setCopiedShotNum] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleCopyPrompt = async (shot: SceneShot) => {
    const success = await copyTextToClipboard(shot.imageToVideoPrompt);
    if (success) {
      setCopiedShotNum(shot.shotNumber);
      onShowToast(`Prompt Shot #${shot.shotNumber} berhasil disalin untuk ${project.targetAiModel}!`);
      setTimeout(() => setCopiedShotNum(null), 2500);
    }
  };

  const filteredScenes = project.scenes.filter((scene) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      scene.shotTitle.toLowerCase().includes(q) ||
      scene.narrationDialogue.toLowerCase().includes(q) ||
      scene.visualDescription.toLowerCase().includes(q) ||
      scene.cameraLighting.toLowerCase().includes(q) ||
      scene.imageToVideoPrompt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="w-full space-y-4">
      {/* Toolbar: View Switcher, Search, Add Shot */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 rounded-xl p-3 shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              id="view-table-btn"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>Tabel Breakdown</span>
            </button>

            <button
              id="view-cards-btn"
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                viewMode === 'cards'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Kartu Shot</span>
            </button>

            <button
              id="view-script-btn"
              onClick={() => setViewMode('script')}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                viewMode === 'script'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Naskah / Script</span>
            </button>
          </div>

          <span className="text-xs text-slate-400 hidden md:inline">
            Menampilkan <strong className="text-white">{filteredScenes.length}</strong> dari {project.scenes.length} shot
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Search filter */}
          <input
            type="text"
            id="input-search-scenes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kata kunci scene / dialog..."
            className="bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 w-full sm:w-48"
          />

          {/* Add Scene Button */}
          <button
            id="btn-add-scene"
            onClick={onAddShot}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 text-amber-400" />
            <span>Tambah Shot</span>
          </button>
        </div>
      </div>

      {/* 1. TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/95 shadow-xl">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-4 w-32">Shot / Time</th>
                <th className="py-3.5 px-4 w-56">🗣️ Narasi & Dialog</th>
                <th className="py-3.5 px-4 w-72">🎨 Deskripsi Visual</th>
                <th className="py-3.5 px-4 w-56">🎥 Kamera & Lighting</th>
                <th className="py-3.5 px-4 min-w-[280px]">🎬 Optimized Video AI Prompt</th>
                <th className="py-3.5 px-3 w-24 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs text-slate-200">
              {filteredScenes.map((shot, idx) => {
                const isCopied = copiedShotNum === shot.shotNumber;
                return (
                  <tr
                    key={shot.shotNumber || idx}
                    className="hover:bg-slate-850/50 transition-colors group"
                  >
                    {/* Shot Number & Timestamp */}
                    <td className="py-4 px-4 align-top">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-xs">
                            #{shot.shotNumber}
                          </span>
                          <span className="font-bold text-white text-xs line-clamp-1">
                            {shot.shotTitle}
                          </span>
                        </div>
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400 border border-slate-800">
                          <Clock className="w-2.5 h-2.5 text-amber-400" />
                          <span>{shot.timestamp}</span>
                          <span className="text-amber-400 font-semibold">({shot.durationSeconds}s)</span>
                        </div>

                        {/* Reorder Buttons */}
                        <div className="flex items-center gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            title="Pindah ke Atas"
                            disabled={idx === 0}
                            onClick={() => onMoveShot(idx, 'up')}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            title="Pindah ke Bawah"
                            disabled={idx === project.scenes.length - 1}
                            onClick={() => onMoveShot(idx, 'down')}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Narasi / Dialog */}
                    <td className="py-4 px-4 align-top">
                      <div className="space-y-2">
                        <p className="font-medium text-slate-200 leading-relaxed bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/60">
                          {shot.narrationDialogue}
                        </p>
                        {shot.audioSFX && (
                          <div className="flex items-start gap-1.5 text-[11px] text-slate-400">
                            <Volume2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                            <span className="italic line-clamp-2">{shot.audioSFX}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Deskripsi Visual */}
                    <td className="py-4 px-4 align-top">
                      <p className="text-slate-300 leading-relaxed">
                        {shot.visualDescription}
                      </p>
                    </td>

                    {/* Kamera & Lighting */}
                    <td className="py-4 px-4 align-top">
                      <div className="space-y-1.5">
                        <p className="text-slate-300 font-medium leading-snug">
                          {shot.cameraLighting}
                        </p>
                      </div>
                    </td>

                    {/* Optimized Image-to-Video AI Prompt */}
                    <td className="py-4 px-4 align-top">
                      <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2 group/prompt hover:border-amber-500/40 transition-colors">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                          <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1 uppercase tracking-wider">
                            <Video className="w-3 h-3 text-amber-400" />
                            {project.targetAiModel.split(' ')[0]} Prompt
                          </span>
                          <button
                            id={`btn-copy-prompt-${shot.shotNumber}`}
                            onClick={() => handleCopyPrompt(shot)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all active:scale-95 ${
                              isCopied
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm'
                            }`}
                            title="Copy prompt ini untuk di-paste ke AI video generator"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 stroke-[3]" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Prompt</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="font-mono text-[11px] text-slate-300 leading-relaxed select-all">
                          {shot.imageToVideoPrompt}
                        </p>
                      </div>
                    </td>

                    {/* Actions Column */}
                    <td className="py-4 px-3 align-top text-right">
                      <div className="flex flex-col items-end gap-1.5">
                        <button
                          id={`btn-refine-shot-${shot.shotNumber}`}
                          onClick={() => onRefineShot(shot)}
                          className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 rounded-md transition-colors"
                          title="Revisi / Tulis Ulang dengan AI"
                        >
                          <Wand2 className="w-3 h-3 text-amber-400" />
                          <span>AI Revise</span>
                        </button>

                        <button
                          id={`btn-edit-shot-${shot.shotNumber}`}
                          onClick={() => onEditShot(shot)}
                          className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors"
                          title="Edit Manual"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        {project.scenes.length > 5 && (
                          <button
                            id={`btn-delete-shot-${shot.shotNumber}`}
                            onClick={() => onDeleteShot(shot.shotNumber)}
                            className="p-1 text-slate-500 hover:text-rose-400 rounded transition-colors"
                            title="Hapus Shot"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 2. VISUAL CARD GRID VIEW */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScenes.map((shot) => {
            const isCopied = copiedShotNum === shot.shotNumber;
            return (
              <div
                key={shot.shotNumber}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between space-y-3 hover:border-amber-500/40 transition-all group"
              >
                {/* Simulated Frame Preview Banner */}
                <div className="relative aspect-video bg-gradient-to-br from-slate-950 to-slate-900 rounded-xl border border-slate-800 p-3 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black text-xs">
                      SHOT #{shot.shotNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 font-mono text-[10px] border border-slate-700">
                      {shot.timestamp} ({shot.durationSeconds}s)
                    </span>
                  </div>

                  {/* Visual scene preview text */}
                  <div className="space-y-1 z-10">
                    <h4 className="font-bold text-white text-xs drop-shadow">
                      {shot.shotTitle}
                    </h4>
                    <p className="text-[11px] text-slate-300 line-clamp-2 leading-tight">
                      {shot.visualDescription}
                    </p>
                  </div>

                  {/* Corner film styling watermark */}
                  <div className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-600">
                    {project.aspectRatio} • {project.styleName.split(' ')[0]}
                  </div>
                </div>

                {/* Narasi / Dialogue */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-amber-400" /> Narasi / Dialog
                  </span>
                  <p className="text-xs text-slate-200 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80 leading-relaxed">
                    {shot.narrationDialogue}
                  </p>
                </div>

                {/* Camera & Lighting */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                    <Camera className="w-3 h-3 text-cyan-400" /> Kamera & Lighting
                  </span>
                  <p className="text-xs text-slate-300 leading-snug">
                    {shot.cameraLighting}
                  </p>
                </div>

                {/* Video Prompt & Copy */}
                <div className="pt-2 border-t border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                      <Video className="w-3 h-3" /> Ready AI Prompt
                    </span>
                    <button
                      onClick={() => handleCopyPrompt(shot)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        isCopied
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      }`}
                    >
                      {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="font-mono text-[10px] text-slate-400 line-clamp-3 bg-slate-950 p-2 rounded-lg border border-slate-800/80 select-all">
                    {shot.imageToVideoPrompt}
                  </p>
                </div>

                {/* Action footer */}
                <div className="flex items-center justify-end gap-1.5 pt-1">
                  <button
                    onClick={() => onRefineShot(shot)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-amber-300 hover:bg-slate-800 rounded transition-colors"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>AI Revise</span>
                  </button>
                  <button
                    onClick={() => onEditShot(shot)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-slate-300 hover:bg-slate-800 rounded transition-colors"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. SCREENPLAY SCRIPT VIEW */}
      {viewMode === 'script' && (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 font-mono text-xs sm:text-sm text-slate-200 space-y-6 shadow-xl max-w-4xl mx-auto">
          <div className="text-center border-b border-slate-800 pb-4 space-y-1">
            <h2 className="text-lg font-bold text-white uppercase tracking-widest">
              {project.metadata.title}
            </h2>
            <p className="text-xs text-slate-400 italic">
              Animasi: {project.styleName} | Target: {project.targetAiModel}
            </p>
          </div>

          <div className="space-y-6">
            {filteredScenes.map((shot) => (
              <div key={shot.shotNumber} className="space-y-2 border-b border-slate-800/60 pb-5">
                <div className="flex items-center justify-between text-amber-400 font-bold">
                  <span>SHOT #{shot.shotNumber}: {shot.shotTitle.toUpperCase()}</span>
                  <span className="text-slate-400 font-normal">[{shot.timestamp} - {shot.durationSeconds}s]</span>
                </div>

                <p className="text-slate-300 pl-4 border-l-2 border-slate-700 italic">
                  [KAMERA: {shot.cameraLighting}]
                </p>

                <p className="text-slate-200 leading-relaxed">
                  {shot.visualDescription}
                </p>

                <div className="my-3 pl-8 pr-4 py-2 bg-slate-900/60 rounded-lg border border-slate-800">
                  <span className="font-bold text-amber-300 block mb-0.5">DIALOGUE / VO:</span>
                  <p className="text-slate-100 italic">"{shot.narrationDialogue}"</p>
                  {shot.audioSFX && (
                    <span className="text-[11px] text-slate-400 block mt-1">
                      (SFX: {shot.audioSFX})
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-slate-500">
                    Video AI Prompt: <span className="text-slate-400">{shot.imageToVideoPrompt.slice(0, 90)}...</span>
                  </span>
                  <button
                    onClick={() => handleCopyPrompt(shot)}
                    className="text-[11px] text-amber-400 hover:text-amber-300 underline font-sans flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" /> Copy Prompt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
