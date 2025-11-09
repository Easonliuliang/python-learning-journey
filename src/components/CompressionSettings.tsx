"use client";

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { getCompressionParametersFromAI } from '@/services/agent';

interface CompressionSettingsProps {
  selectedFile: File | null;
}

const CompressionSettings = ({ selectedFile }: CompressionSettingsProps) => {
  const t = useTranslations('HomePage');
  const [compressionLevel, setCompressionLevel] = useState('Standard');
  const [imageQuality, setImageQuality] = useState(75);
  const [resolution, setResolution] = useState(144);
  const [isAiMode, setIsAiMode] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCompress = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedFile) return;

    setLoading(true);

    let compressionData: any;

    if (isAiMode) {
      const aiParams = await getCompressionParametersFromAI(aiPrompt);
      compressionData = {
        file: selectedFile.name,
        isAiMode,
        aiPrompt,
        ...aiParams,
      };
    } else {
      compressionData = {
        file: selectedFile.name,
        compressionLevel,
        imageQuality,
        resolution,
        isAiMode,
      };
    }

    console.log('--- Compression Started ---');
    console.log(compressionData);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('--- Compression Finished ---');
    setLoading(false);
    alert('PDF compression complete! (Simulated)');
  };

  return (
    <form className="w-full max-w-2xl flex flex-col gap-4 px-4" onSubmit={handleCompress}>
      <details className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/70 shadow-xl shadow-slate-200/50 backdrop-blur-lg group dark:border-slate-700/80 dark:bg-slate-800/60 dark:shadow-2xl dark:shadow-slate-900/50" open>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-4">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{t('compressionSettingsTitle')}</p>
          <div className="text-slate-500 transition-transform duration-200 group-open:rotate-180 dark:text-slate-400">
            <span className="material-symbols-outlined">expand_more</span>
          </div>
        </summary>
        <div className="flex flex-col gap-6 p-4 border-t border-slate-200/80 dark:border-slate-700/80">
          <div className="relative flex items-center mb-4">
            <input
              className="h-4 w-4 rounded border-slate-300 bg-white text-primary focus:ring-primary checked:bg-primary dark:bg-slate-800 dark:border-slate-600 dark:checked:bg-primary"
              id="ai-mode"
              type="checkbox"
              checked={isAiMode}
              onChange={(e) => setIsAiMode(e.target.checked)}
            />
            <label className="ml-2 block text-sm text-slate-600 dark:text-slate-300" htmlFor="ai-mode">{t('useAiSettings')}</label>
          </div>

          {isAiMode ? (
            <textarea
              className="w-full rounded-lg border-slate-300 bg-white p-2 text-sm text-slate-700 focus:ring-primary dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              placeholder={t('aiPlaceholder')}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              rows={3}
            />
          ) : (
            <>
              <div className="flex h-10 w-full items-center justify-center rounded-lg bg-slate-100 p-1 dark:bg-slate-700/60">
                <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium leading-normal text-slate-500 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm dark:text-slate-400 dark:has-[:checked]:bg-slate-600 dark:has-[:checked]:text-slate-50">
                  <span className="truncate">{t('compressionLevelLight')}</span>
                  <input
                    className="invisible w-0"
                    name="compression-level"
                    type="radio"
                    value="Light"
                    checked={compressionLevel === 'Light'}
                    onChange={(e) => setCompressionLevel(e.target.value)}
                  />
                </label>
                <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium leading-normal text-slate-500 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm dark:text-slate-400 dark:has-[:checked]:bg-slate-600 dark:has-[:checked]:text-slate-50">
                  <span className="truncate">{t('compressionLevelStandard')}</span>
                  <input
                    className="invisible w-0"
                    name="compression-level"
                    type="radio"
                    value="Standard"
                    checked={compressionLevel === 'Standard'}
                    onChange={(e) => setCompressionLevel(e.target.value)}
                  />
                </label>
                <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium leading-normal text-slate-500 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm dark:text-slate-400 dark:has-[:checked]:bg-slate-600 dark:has-[:checked]:text-slate-50">
                  <span className="truncate">{t('compressionLevelStrong')}</span>
                  <input
                    className="invisible w-0"
                    name="compression-level"
                    type="radio"
                    value="Strong"
                    checked={compressionLevel === 'Strong'}
                    onChange={(e) => setCompressionLevel(e.target.value)}
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-300" htmlFor="image-quality">{t('imageQuality')} ({imageQuality})</label>
                  <input
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary dark:bg-slate-700"
                    id="image-quality"
                    max="100"
                    min="0"
                    type="range"
                    value={imageQuality}
                    onChange={(e) => setImageQuality(parseInt(e.target.value, 10))}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-300" htmlFor="resolution">{t('resolution')} ({resolution})</label>
                  <input
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary dark:bg-slate-700"
                    id="resolution"
                    max="300"
                    min="72"
                    step="1"
                    type="range"
                    value={resolution}
                    onChange={(e) => setResolution(parseInt(e.target.value, 10))}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </details>
      <button type="submit" className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] shadow-sm hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!selectedFile || loading}>
        <span className="truncate">{loading ? t('compressingButton') : t('compressButton')}</span>
      </button>
      <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2 dark:text-slate-400">
        <span className="material-symbols-outlined text-sm">lock</span>
        <span>{t('privacyMessage')}</span>
      </div>
    </form>
  );
};

export default CompressionSettings;
