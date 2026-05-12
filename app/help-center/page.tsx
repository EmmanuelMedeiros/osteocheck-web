import SideNavBar from "@/components/SideNavBar";

export default function HelpCenter() {
  return (
    <div className="flex bg-slate-50 dark:bg-slate-950 min-h-screen">
      <SideNavBar />
      <main className="flex-1 ml-64 p-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6 font-headline">
          Help Center
        </h1>
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <p className="text-slate-600 dark:text-slate-400">
            This module is currently under development. Here you will find documentation and contact support.
          </p>
        </div>
      </main>
    </div>
  );
}
