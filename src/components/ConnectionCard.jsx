import { Clock3, Database, Globe2, Timer, RotateCw } from 'lucide-react';
import { ApiStatus } from './ApiStatus';
import { JsonViewer } from './JsonViewer';
import { formatDateTime, formatEndpoint } from '../utils/formatters';

const Detail = ({ icon: Icon, label, value }) => (
  <div className="flex gap-3 rounded-xl bg-slate-50 p-3.5">
    <Icon size={18} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
    <div className="min-w-0">
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-slate-700">{value}</dd>
    </div>
  </div>
);

export const ConnectionCard = ({ result, error, onRetry, showJson, onToggleJson }) => {
  const isSuccess = Boolean(result);

  if (!isSuccess) {
    return (
      <article className="rounded-2xl border border-red-100 bg-white p-6 shadow-card sm:p-8">
        <ApiStatus status="error" />
        <div className="mt-6 rounded-xl bg-red-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-red-600">Mensaje del error</p>
          <p className="mt-1 text-sm font-semibold text-red-900">{error.message}</p>
          <p className="mt-3 text-sm text-red-700">Código HTTP: {error.statusCode ?? 'No disponible'}</p>
        </div>
        <button onClick={onRetry} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700">
          <RotateCw size={16} aria-hidden="true" />
          Reintentar
        </button>
      </article>
    );
  }

  const { metadata, payload } = result;
  return (
    <article className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-card sm:p-8">
      <ApiStatus status="success" />
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <Detail icon={Globe2} label="Endpoint consultado" value={formatEndpoint(metadata.endpoint)} />
        <Detail icon={Clock3} label="Fecha y hora" value={formatDateTime(metadata.requestedAt)} />
        <Detail icon={Timer} label="Tiempo de respuesta" value={`${metadata.responseTime} ms`} />
        <Detail icon={Database} label="Código HTTP · Registros" value={`${metadata.statusCode} · ${metadata.recordCount} recibido${metadata.recordCount === 1 ? '' : 's'}`} />
      </dl>
      <button onClick={onToggleJson} className="mt-6 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
        {showJson ? 'Ocultar respuesta JSON' : 'Ver respuesta JSON'}
      </button>
      {showJson && <JsonViewer data={payload} />}
    </article>
  );
};
