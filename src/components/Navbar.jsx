import { Fuel } from 'lucide-react';

export const Navbar = () => (
  <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur">
    <nav className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-5" aria-label="Principal">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a2540] text-white shadow-sm">
        <Fuel size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="text-lg font-bold tracking-tight text-[#0a2540]">Fuel CR</p>
        <p className="text-xs font-medium text-slate-500">Conectividad con API pública de RECOPE</p>
      </div>
    </nav>
  </header>
);
