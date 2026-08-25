import React from 'react';
import { Film, Download, FileJson, FileText, Code2, Sparkles, BookOpen, Layers } from 'lucide-react';
import { StoryboardProject } from '../types';
import { exportToPdf, exportToJson, exportToMarkdown } from '../utils/exportUtils';

interface NavbarProps {
  currentProject: StoryboardProject | null;
  onOpenAstroCode: () => void;
  onOpenBatchPrompts: () => void;
  onNewProject: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentProject,
  onOpenAstroCode,
  onOpenBatchPrompts,
  onNewProject,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onNewProject}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 p-[2px] shadow-lg shadow-rose-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Film className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">AnimStory Maker</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Gemini 2.5 Flash
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              AI Storyboard & Shot Breakdown Studio • Structured Outputs
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Astro & Cloudflare Edge Badge / Inspector */}
          <button
            id="btn-astro-code"
            onClick={onOpenAstroCode}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors"
            title="Lihat kode Astro & Cloudflare Workers Backend"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline">Astro + Cloudflare Workers</span>
            <span className="md:hidden">Astro</span>
          </button>

          {currentProject && (
            <>
              {/* Batch Prompts Drawer Trigger */}
              <button
                id="btn-batch-prompts"
                onClick={onOpenBatchPrompts}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-300 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-700/40 rounded-lg transition-colors"
                title="Buka Batch Copy Prompt untuk AI Video"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Copy All Prompts</span>
              </button>

              {/* Export Dropdown / Buttons */}
              <div className="flex items-center gap-1.5 pl-1">
                <button
                  id="btn-export-pdf"
                  onClick={() => exportToPdf(currentProject)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 active:scale-95 rounded-lg shadow-sm shadow-rose-900/30 transition-all"
                  title="Export Storyboard ke PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>

                <button
                  id="btn-export-json"
                  onClick={() => exportToJson(currentProject)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 active:scale-95 border border-slate-700 rounded-lg transition-all"
                  title="Export Storyboard ke JSON"
                >
                  <FileJson className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">JSON</span>
                </button>

                <button
                  id="btn-export-markdown"
                  onClick={() => exportToMarkdown(currentProject)}
                  className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-all"
                  title="Export Storyboard ke Markdown Script"
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>MD</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
