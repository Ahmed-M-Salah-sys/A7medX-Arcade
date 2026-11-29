'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ShieldAlert, Loader2 } from 'lucide-react';

interface PlatformAuthGuardProps {
  children: React.ReactNode;
}

export function PlatformAuthGuard({ children }: PlatformAuthGuardProps) {
  const { isAdmin, hydrated } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  // Only admin routes (/dashboard) are gated at page-navigation level;
  // storefront, game detail, developer profile, and auth pages are open for public browsing.
  const isAdminRoute = pathname === '/dashboard' || pathname.startsWith('/dashboard/');

  useEffect(() => {
    if (!hydrated || !isAdminRoute) return;

    if (!isAdmin) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}&reason=unauthorized`);
    }
  }, [hydrated, isAdmin, isAdminRoute, pathname, router]);

  if (!isAdminRoute) {
    return <>{children}</>;
  }

  // Show clean loader while rehydrating auth state on protected admin routes
  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600 dark:text-cyan-400" />
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
            Verifying Authorization…
          </span>
        </div>
      </div>
    );
  }

  // Non-admin or guest on admin route: display locked guard during redirect
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <div className="flex flex-col items-center gap-4 text-center max-w-sm p-8 rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xl backdrop-blur-xl">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-red-500/20 to-amber-500/20 border border-red-500/30 flex items-center justify-center shadow-lg">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Admin Access Required</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            You must sign in with an administrator account to access the dashboard. Redirecting…
          </p>
          <div className="w-5 h-5 border-2 border-purple-600 dark:border-cyan-500 border-t-transparent rounded-full animate-spin mt-2" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
