export const Loader = () => (
  <div className="flex min-h-64 flex-col items-center justify-center gap-4" role="status" aria-live="polite">
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
    <p className="text-sm font-medium text-slate-500">Conectando con RECOPE…</p>
  </div>
);
