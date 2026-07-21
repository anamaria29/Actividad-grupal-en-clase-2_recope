// Vercel Edge Function (different network path than a regular Node
// serverless function — runs on Vercel's edge network instead of a single
// AWS Lambda region). Testing whether this avoids whatever is blocking our
// regular serverless function's connection to RECOPE.
export const config = {
  runtime: "edge",
};

const RECOPE_URL = "https://api.recope.go.cr/ventas/precio/consumidor";

export default async function handler() {
  try {
    const upstream = await fetch(RECOPE_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; FuelDashboardCR/1.0)",
      },
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({ error: `RECOPE respondió con estado ${upstream.status}` }),
        { status: upstream.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await upstream.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "No se pudo conectar con RECOPE" }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
}
