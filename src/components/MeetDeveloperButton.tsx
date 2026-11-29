'use client';

import Link from 'next/link';
import { User } from 'lucide-react';

interface MeetDeveloperButtonProps {
  developerName: string;
}

export function MeetDeveloperButton({ developerName }: MeetDeveloperButtonProps) {
  return (
    <Link
      href="/about"
      className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base hover:border-purple-500/50 dark:hover:border-cyan-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center gap-2"
    >
      <User className="w-4 h-4 text-purple-500 dark:text-cyan-400" />
      <span>{`Meet ${developerName}`}</span>
    </Link>
  );
}
