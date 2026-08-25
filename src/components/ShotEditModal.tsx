import React, { useState } from 'react';
import { Wand2, Save, X, Sparkles, Sliders, MessageSquare, Eye, Camera, Video, Volume2 } from 'lucide-react';
import { SceneShot, StoryboardProject } from '../types';
import { refineSingleShot } from '../services/api';

interface ShotEditModalProps {
  shot: SceneShot;
  project: StoryboardProject;
  mode: 'manual' | 'ai';
  onClose: () => void;
  onSave: (updatedShot: SceneShot) => void;
}

export const ShotEditModal: React.FC<ShotEditModalProps> = ({
  shot,
  project,
  mode: initialMode,
  onClose,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'ai'>(initialMode);
  const [formData, setFormData] = useState<SceneShot>({ ...shot });
  const [aiInstruction, setAiInstruction] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleAiRefine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInstruction.trim() || isAiLoading) return;

    setIsAiLoading(true);
    setAiError(null);

    try {
      const refined = await refineSingleShot({
        premise: project.premise,
        styleName: project.styleName,
        shotNumber: shot.shotNumber,
        totalShots: project.scenes.length,
        currentShot: formData,
        instruction: aiInstruction.trim(),
        targetAiModel: project.targetAiModel,
      });

      setFormData(refined);
      setActiveTab('manual');
    } catch (err: any) {
      setAiError(err.message || 'Gagal memperbarui shot dengan AI.');
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-bold text-sm">
              #{shot.shotNumber}
            </span>
            <div>
              <h3 className="font-bold text-white text-base">
                Edit Shot #{shot.shotNumber}: {shot.shotTitle}
              </h3>
              <p className="text-xs text-slate-400">
                Timestamp: {shot.timestamp} • Durasi: {shot.durationSeconds}s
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

        {/* Tab switcher: Manual Edit vs AI Refine */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'manual'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Edit Manual Field</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ai')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'ai'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>AI Shot Refiner (Gemini 2.5 Flash)</span>
          </button>
        </div>

        {/* 1. MANUAL TAB */}
        {activeTab === 'manual' && (
          <form onSubmit={handleManualSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Judul Shot:
                </label>
                <input
                  type="text"
                  value={formData.shotTitle}
                  onChange={(e) => setFormData({ ...formData, shotTitle: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Durasi & Timestamp:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.timestamp}
                    onChange={(e) => setFormData({ ...formData, timestamp: e.target.value })}
                    className="w-2/3 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="00:00 - 00:04"
                    required
                  />
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={formData.durationSeconds}
                    onChange={(e) => setFormData({ ...formData, durationSeconds: Number(e.target.value) })}
                    className="w-1/3 bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="Detik"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Narasi / Dialog */}
            <div>
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-1">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                <span>Narasi & Dialog:</span>
              </label>
              <textarea
                rows={2}
                value={formData.narrationDialogue}
                onChange={(e) => setFormData({ ...formData, narrationDialogue: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            {/* Deskripsi Visual */}
            <div>
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-1">
                <Eye className="w-3.5 h-3.5 text-pink-400" />
                <span>Deskripsi Visual (Karakter, Aksi & Latar):</span>
              </label>
              <textarea
                rows={3}
                value={formData.visualDescription}
                onChange={(e) => setFormData({ ...formData, visualDescription: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            {/* Kamera & Lighting */}
            <div>
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-1">
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Kamera & Lighting:</span>
              </label>
              <textarea
                rows={2}
                value={formData.cameraLighting}
                onChange={(e) => setFormData({ ...formData, cameraLighting: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            {/* Video Prompt */}
            <div>
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-1">
                <Video className="w-3.5 h-3.5 text-amber-400" />
                <span>Optimized Image-to-Video Prompt:</span>
              </label>
              <textarea
                rows={3}
                value={formData.imageToVideoPrompt}
                onChange={(e) => setFormData({ ...formData, imageToVideoPrompt: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 font-mono text-xs text-amber-300 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            {/* Audio / SFX */}
            <div>
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-1">
                <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Audio & SFX:</span>
              </label>
              <input
                type="text"
                value={formData.audioSFX}
                onChange={(e) => setFormData({ ...formData, audioSFX: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white bg-slate-800 rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </form>
        )}

        {/* 2. AI REFINER TAB */}
        {activeTab === 'ai' && (
          <form onSubmit={handleAiRefine} className="space-y-4">
            <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-200">
              <div className="flex items-center gap-1.5 font-bold text-amber-300 mb-1">
                <Sparkles className="w-4 h-4" />
                <span>AI Prompt Director Enhancement</span>
              </div>
              <p className="leading-relaxed">
                Tulis instruksi khusus untuk memperbarui Shot #{shot.shotNumber}. Gemini 2.5 Flash akan menyempurnakan prompt video, tata kamera, dialog, dan deskripsi visual secara otomatis.
              </p>
            </div>

            {aiError && (
              <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-xs text-rose-300">
                {aiError}
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Instruksi Revisi Shot:
              </label>
              <textarea
                rows={4}
                value={aiInstruction}
                onChange={(e) => setAiInstruction(e.target.value)}
                placeholder="Contoh: Ubah sudut kamera menjadi Dutch angle dramatis, tambahkan efek hujan neon fajar, dan buat dialog karakter terdengar lebih tegang..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="text-[11px] text-slate-400">Template Cepat:</span>
              {[
                'Buat kamera lebih dinamis (Drone Orbit)',
                'Tingkatkan pencahayaan dramatis & partikel',
                'Perdalam emosi ekspresi karakter',
                'Buat prompt video lebih spesifik untuk Kling AI'
              ].map((template, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setAiInstruction(template)}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                >
                  {template}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white bg-slate-800 rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isAiLoading || !aiInstruction.trim()}
                className="px-5 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-rose-400 hover:from-amber-300 hover:to-rose-300 disabled:opacity-50 rounded-lg flex items-center gap-1.5"
              >
                {isAiLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Memproses dengan Gemini 2.5 Flash...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Jalankan AI Revision</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
