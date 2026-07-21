// Vercel Serverless Function
// Runs server-side (Node), so it is not subject to browser CORS rules.
// The browser calls this same-origin endpoint (/api/precios); this function
// makes the actual cross-origin call to RECOPE and relays the JSON back.

const RECOPE_URL = "https://api.recope.go.cr/ventas/precio/consumidor";

module.exports = async (req, res) => {
  try {
    const upstream = await fetch(RECOPE_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; FuelDashboardCR/1.0)"
      }
    });

    if (!upstream.ok) {
      res.status(upstream.status).json({ error: `RECOPE respondió con estado ${upstream.status}` });
      return;
    }

    const data = await upstream.json();

    // Cache at the edge for 5 minutes, serve stale for up to 1 more minute
    // while revalidating, so we don't hammer RECOPE on every page load.
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=60");
    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({ error: err.message || "No se pudo conectar con RECOPE" });
  }
};
