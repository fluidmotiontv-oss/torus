import React, { useState } from 'react';
import { MediaMatch } from '../types';
import { matchesToCSV } from '../utils/csvParser';
import { Sparkles, Copy, Check, Send, Bot, FileSpreadsheet, Play, Layers } from 'lucide-react';

interface AIPromptGeneratorTabProps {
  matches: MediaMatch[];
}

export const AIPromptGeneratorTab: React.FC<AIPromptGeneratorTabProps> = ({ matches }) => {
  const [copied, setCopied] = useState(false);
  const [customGoal, setCustomGoal] = useState('Generate a step-by-step Kdenlive restoration editing plan, cutlist, aspect ratio reframing guide, and highlight orphaned social reels.');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const csvContent = matchesToCSV(matches);

  const formattedPrompt = `System Prompt: NLE Video Restoration Assistant & Media Auditor

You are an expert NLE Video Editor (Kdenlive / Premiere Pro) and Media Archivist.
Below is my audited 'master_media_inventory.csv' linking cropped 9:16 social reels (YouTube Shorts & Facebook Reels) back to local 16:9 widescreen raw camera master files:

\`\`\`csv
${csvContent}
\`\`\`

Task Instruction:
${customGoal}

Please provide:
1. Executive Summary: Total Matched vs. Orphaned Reels.
2. Step-by-Step Kdenlive Restoration Timeline Plan.
3. Cutlist & Timecode Alignment Guide (Track V1 Master vs Track V2 Crop Overlay).
4. Color Grading (Rec.709 / Log) and Audio Stem Sync Instructions.`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(formattedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunGemini = async () => {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const res = await fetch('/api/gemini/analyze-inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          csvData: csvContent,
          customPrompt: customGoal,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiResponse(data.planText || 'Plan generated successfully.');
      } else {
        setAiResponse('Failed to execute Gemini AI analysis. Please check server connection.');
      }
    } catch (err: any) {
      setAiResponse(`Error running AI analysis: ${err.message || 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 text-slate-950 flex items-center justify-center font-bold shrink-0 shadow-lg shadow-amber-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Feed Back to Google AI Studio</h2>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Drop your <code className="text-amber-300 font-mono">drive_audit_results.csv</code> back into Google AI Studio or run the server-side Gemini AI model right here to get a customized step-by-step restoration plan!
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyPrompt}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg transition flex items-center space-x-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? 'Copied Prompt!' : 'Copy AI Studio Prompt'}</span>
            </button>

            <button
              onClick={handleRunGemini}
              disabled={isLoading}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 font-bold text-xs rounded-lg transition shadow-md flex items-center space-x-1.5"
            >
              {isLoading ? (
                <span>Generating Plan...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Run Gemini Assistant</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Custom Goal Input */}
        <div className="mt-4 pt-4 border-t border-slate-800">
          <label className="text-xs font-medium text-slate-300 block mb-1">Customize AI Editing Goal:</label>
          <input
            type="text"
            value={customGoal}
            onChange={(e) => setCustomGoal(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-100 text-xs rounded px-3 py-2 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* AI Response Output Panel (if generated) */}
      {aiResponse && (
        <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-6 space-y-3">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
            <Bot className="w-5 h-5" />
            <span>Gemini AI Generated Restoration Editing Plan</span>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed max-h-[500px] overflow-y-auto">
            {aiResponse}
          </div>
        </div>
      )}

      {/* Formatted Prompt Code Block */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
        <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs text-slate-300 font-semibold">AI Studio Structured Prompt Preview</span>
          </div>

          <button
            onClick={handleCopyPrompt}
            className="text-xs text-indigo-400 hover:underline flex items-center space-x-1"
          >
            {copied ? 'Copied' : 'Copy Prompt'}
          </button>
        </div>

        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[400px] leading-relaxed scrollbar-thin scrollbar-thumb-slate-800">
          <code>{formattedPrompt}</code>
        </pre>
      </div>
    </div>
  );
};
