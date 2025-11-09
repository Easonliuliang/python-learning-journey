"use client";

import { useRef } from 'react';
import { useTranslations } from 'next-intl';

interface FileUploadProps {
  selectedFile: File | null;
  setSelectedFile: (file: File | null) => void;
}

const FileUpload = ({ selectedFile, setSelectedFile }: FileUploadProps) => {
  const t = useTranslations('HomePage');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0] || null;
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <div className="w-full max-w-2xl px-4 py-4">
      <div
        className="flex flex-col items-center gap-6 rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 px-6 py-14 shadow-lg shadow-slate-200/50 backdrop-blur-lg dark:border-slate-600 dark:bg-slate-800/60 dark:shadow-2xl dark:shadow-slate-900/50"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="application/pdf"
        />
        {selectedFile ? (
          <div className="flex max-w-md flex-col items-center gap-2">
            <p className="text-lg font-bold tracking-[-0.015em] text-center text-slate-900 dark:text-slate-100">
              {selectedFile.name}
            </p>
            <p className="text-sm font-normal text-center text-slate-500 dark:text-slate-400">
              {t('fileSelected')}
            </p>
          </div>
        ) : (
          <div className="flex max-w-md flex-col items-center gap-2">
            <p className="text-lg font-bold tracking-[-0.015em] text-center text-slate-900 dark:text-slate-100">{t('fileUploadTitle')}</p>
            <p className="text-sm font-normal text-center text-slate-500 dark:text-slate-400">{t('fileUploadSubtitle')}</p>
          </div>
        )}
        <button
          onClick={handleButtonClick}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-800 text-slate-50 text-sm font-bold tracking-[0.015em] hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-100"
        >
          <span className="truncate">{selectedFile ? t('selectAnotherFileButton') : t('selectPdfButton')}</span>
        </button>
      </div>
    </div>
  );
};

export default FileUpload;
