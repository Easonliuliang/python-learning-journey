"use client";

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Header = () => {
  const t = useTranslations('Header');
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;
    const newPath = `/${newLocale}`;
    router.replace(newPath);
  };

  const currentLocale = pathname.split('/')[1] || 'en';

  return (
    <header className="flex items-center justify-between whitespace-nowrap px-4 py-3 sm:px-6 md:px-10">
      <Link href={`/${currentLocale}`} className="flex items-center gap-4 text-slate-900 dark:text-slate-100">
        <div className="size-6 text-blue-500">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_6_330)">
              <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
            </g>
            <defs>
              <clipPath id="clip0_6_330">
                <rect fill="white" height="48" width="48"></rect>
              </clipPath>
            </defs>
          </svg>
        </div>
        <h2 className="text-lg font-bold tracking-[-0.015em] text-slate-900 dark:text-slate-100">PDF Squeeze</h2>
      </Link>
      <div className="flex flex-1 justify-end gap-2 sm:gap-4 items-center">
        <div className="hidden sm:flex items-center gap-9">
          <Link className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100" href={`/${currentLocale}/api`}>{t('api')}</Link>
          <Link className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100" href={`/${currentLocale}/pricing`}>{t('pricing')}</Link>
          <Link className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100" href="#">{t('privacy')}</Link>
        </div>
        <button className="flex items-center justify-center rounded-md p-2 text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800" onClick={toggleDarkMode}>
          <span className="material-symbols-outlined !text-xl dark:hidden">light_mode</span>
          <span className="material-symbols-outlined !text-xl hidden dark:inline">dark_mode</span>
        </button>
        <div className="relative">
          <select
            value={currentLocale}
            onChange={handleLanguageChange}
            className="cursor-pointer appearance-none rounded-md bg-transparent py-2 pl-3 pr-8 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <option value="en">EN</option>
            <option value="zh">中</option>
            <option value="fr">FR</option>
            <option value="ja">日</option>
            <option value="de">DE</option>
          </select>
          <span className="material-symbols-outlined !text-xl absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">language</span>
        </div>
        <Link className="inline-flex items-center justify-center rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700" href={`/${currentLocale}/login`}>{t('login')}</Link>
      </div>
    </header>
  );
};

export default Header;
