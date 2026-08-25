import React, { useState } from 'react';
import { Layers, Copy, Check, X, Video, FileCode, CheckCircle2 } from 'lucide-react';
import { StoryboardProject } from '../types';
import { copyTextToClipboard } from '../utils/exportUtils';

interface PromptBatchDrawerProps {
  project: StoryboardProject;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

type FormatOption = 'sequential' | 'numbered' | 'json' | 'discord';

export const PromptBatchDrawer: React.FC<PromptBatchDrawerProps> = ({
  project,
  onClose,
  onShowToast,
}) => {
  const [format, setFormat] = useState<FormatOption>('sequential');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const generateFormattedText = () => {
    switch (format) {
      case 'sequential':
        return project.scenes
          .map((s) => `// SHOT ${s.shotNumber}: ${s.shotTitle} [${s.timestamp}]\n${s.imageToVideoPrompt}`)
          .join('\n\n');

      case 'numbered':
        return project.scenes
          .map((s, idx) => `${idx + 1}. ${s.imageToVideoPrompt}`)
          .join('\n\n');

      case 'json':
        return JSON.stringify(
          project.scenes.map((s) => ({
            shot: s.shotNumber,
            title: s.shotTitle,
            prompt: s.imageToVideoPrompt,
            duration: s.durationSeconds,
            timestamp: s.timestamp,
          })),
          null,
          2
        );

      case 'discord':
        return project.scenes
          .map((s) => `/generate prompt: ${s.imageToVideoPrompt} --ar ${project.aspectRatio} --motion 6`)
          .join('\n');
    }
  };

  const formattedText = generateFormattedText();

  const handleCopyAll = async () => {
    const ok = await copyTextToClipboard(formattedText);
    if (ok) {
      setIsCopied(true);
      onShowToast(`Semua (${project.scenes.length}) prompt berhasil disalin!`);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/70 backdrop-blur-sm">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-2xl h-full p-6 shadow-2xl flex flex-col justify-between space-y-4">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  Batch Video AI Prompt Sequence
                </h3>
                <p className="text-xs text-slate-400">
                  {project.metadata.title} • {project.scenes.length} Scenes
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

          {/* Format Selector */}
          <div className="flex items-center gap-2 mt-4">
            <span className="text-xs text-slate-400 font-medium">Format:</span>
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setFormat('sequential')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  format === 'sequential' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sequenced
              </button>
              <button
                onClick={() => setFormat('numbered')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  format === 'numbered' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Numbered
              </button>
              <button
                onClick={() => setFormat('json')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  format === 'json' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                JSON
              </button>
              <button
                onClick={() => setFormat('discord')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  format === 'discord' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                CLI / Bot
              </button>
            </div>
          </div>
        </div>

        {/* Text Area */}
        <div className="flex-1 overflow-hidden flex flex-col bg-slate-950 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2 border-b border-slate-800 pb-2">
            <span>Optimasi untuk: <strong className="text-amber-400">{project.targetAiModel}</strong></span>
            <span>{formattedText.length} karakter</span>
          </div>
          <textarea
            readOnly
            value={formattedText}
            className="w-full flex-1 bg-transparent font-mono text-xs text-slate-200 resize-none focus:outline-none scrollbar-thin select-all"
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Video className="w-4 h-4 text-amber-400" />
            <span>Siap di-copy-paste ke Kling / Runway / Luma</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-300 hover:text-white bg-slate-800 rounded-xl"
            >
              Tutup
            </button>

            <button
              onClick={handleCopyAll}
              className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all active:scale-95"
            >
              {isCopied ? <Check className="w-4 h-4 stroke-[3]" /> : <Copy className="w-4 h-4" />}
              <span>{isCopied ? 'Semua Tersalin!' : 'Copy All Prompts'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
