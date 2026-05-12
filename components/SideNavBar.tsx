"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import osteocheckShortLogo from '@/public/osteocheck-short-logo.png';
import { useUserContext } from "@/context/UserContext";

export default function SideNavBar() {
  const pathname = usePathname();
  const { logout } = useUserContext();

  const navLinks = [
    { href: "/", label: "Dashboard", icon: "dashboard" },
    { href: "/professional-patients", label: "Pacientes", icon: "medical_services" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 flex flex-col p-4 space-y-2 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 z-50">
      <div className="flex items-center gap-3 mb-8 px-2">
        <img
          alt="OsteoCheck Icon"
          className="w-10 h-10 rounded-lg"
          src={osteocheckShortLogo.src}
        />
        <div>
          <p className="text-lg font-black text-blue-900 dark:text-blue-100 font-headline leading-tight">
            OsteoCheck
          </p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
            Painel de Administrador
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 py-2.5 px-4 rounded-lg transition-all ${isActive
                ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:translate-x-1 font-medium"
                }`}
            >
              <span className="material-symbols-outlined text-[20px]" data-icon={link.icon}>
                {link.icon}
              </span>
              <span className="text-sm">{link.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto space-y-1 pt-4 border-t border-slate-200 dark:border-slate-800">
        <Link
          href="/help-center"
          className={`flex items-center gap-3 py-2 px-4 rounded-lg transition-all ${pathname === "/help-center"
            ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm font-semibold"
            : "text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:translate-x-1 font-medium"
            }`}
        >
          <span className="material-symbols-outlined text-[20px]" data-icon="help">
            help
          </span>
          <span className="text-sm">Help Center</span>
        </Link>
        <div
          onClick={() => logout()}
          className="flex items-center gap-3 py-2 px-4 rounded-lg transition-all text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:translate-x-1 font-medium cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" data-icon="logout">
            logout
          </span>
          <span className="text-sm">Sair da Conta</span>
        </div>
      </div>
    </aside>
  );
}
