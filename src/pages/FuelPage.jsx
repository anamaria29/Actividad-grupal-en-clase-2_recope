import { useEffect, useState } from 'react';
import { ConnectionCard } from '../components/ConnectionCard';
import { Footer } from '../components/Footer';
import { Loader } from '../components/Loader';
import { Navbar } from '../components/Navbar';
import { useFuelPrices } from '../hooks/useFuelPrices';

export const FuelPage = () => {
  const { loading, error, data, fetchPrices } = useFuelPrices();
  const [showJson, setShowJson] = useState(false);

  useEffect(() => {
    setShowJson(false);
  }, [data, error]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-blue-600">Estado del servicio</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#0a2540] sm:text-5xl">Conexión que inspira confianza.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">Verificación en tiempo real del acceso a los precios oficiales de combustibles de RECOPE.</p>
        </div>
        {loading ? <Loader /> : <ConnectionCard result={data} error={error} onRetry={fetchPrices} showJson={showJson} onToggleJson={() => setShowJson((visible) => !visible)} />}
      </main>
      <Footer />
    </div>
  );
};
