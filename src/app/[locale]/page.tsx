"use client";

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import CompressionSettings from "@/components/CompressionSettings";

export default function Home() {
  const t = useTranslations('HomePage');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute -top-40 -left-40 z-[-10] h-[400px] w-[400px] rounded-full bg-pink-100/50 blur-3xl dark:bg-blue-900/40"></div>
      <div className="absolute -bottom-40 -right-40 z-[-10] h-[400px] w-[400px] rounded-full bg-blue-100/50 blur-3xl dark:bg-indigo-900/40"></div>
      <div className="relative flex min-h-screen w-full flex-col">
        <div className="layout-container flex h-full grow flex-col">
          <div className="flex flex-1 justify-center py-5 px-4 sm:px-8 md:px-20 lg:px-40">
            <div className="layout-content-container flex w-full max-w-[960px] flex-1 flex-col">
              <Header />
              <main className="flex-1 py-10 sm:py-16">
                <div className="flex flex-col items-center gap-8">
                  <div className="flex flex-col gap-3 text-center">
                    <p className="text-4xl font-black tracking-[-0.033em] text-slate-900 dark:text-slate-50">{t('title')}</p>
                    <p className="text-base font-normal text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
                  </div>
                  <FileUpload selectedFile={selectedFile} setSelectedFile={setSelectedFile} />
                  <CompressionSettings selectedFile={selectedFile} />
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
