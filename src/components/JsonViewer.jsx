import { Code2 } from 'lucide-react';

export const JsonViewer = ({ data }) => (
  <section className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-inner">
    <div className="flex items-center gap-2 border-b border-slate-700 px-4 py-3 text-sm font-medium text-slate-200">
      <Code2 size={17} aria-hidden="true" />
      Respuesta JSON de RECOPE
    </div>
    <pre className="max-h-96 overflow-auto p-5 text-xs leading-6 text-emerald-300">
      <code>{JSON.stringify(data, null, 2)}</code>
    </pre>
  </section>
);
