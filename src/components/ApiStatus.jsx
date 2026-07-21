import { CircleCheckBig, CircleX } from 'lucide-react';

const statusStyles = {
  success: 'border-emerald-100 bg-emerald-50 text-emerald-800',
  error: 'border-red-100 bg-red-50 text-red-800',
};

export const ApiStatus = ({ status }) => {
  const isSuccess = status === 'success';
  const Icon = isSuccess ? CircleCheckBig : CircleX;
  const label = isSuccess ? 'Conexión establecida correctamente' : 'No se pudo establecer la conexión';

  return (
    <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${statusStyles[status]}`}>
      <Icon size={21} aria-hidden="true" />
      <span className="font-semibold">{label}</span>
    </div>
  );
};
