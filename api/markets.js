export default async function handler(req, res) {
  try {
    const symbols = [
      { key: "SENSEX", ticker: "^BSESN" },
      { key: "NIFTY 50", ticker: "^NSEI" },
      { key: "USD/INR", ticker: "INR=X" },
      { key: "GOLD", ticker: "GC=F" },
    ];

    const results = await Promise.all(
      symbols.map(async (s) => {
        const r = await fetch(
          `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s.ticker)}?interval=1d&range=1d`
        );
        const data = await r.json();
        const meta = data?.chart?.result?.[0]?.meta;
        const price = meta?.regularMarketPrice;
        const prev = meta?.chartPreviousClose;
        const changePct = prev ? (((price - prev) / prev) * 100).toFixed(2) : null;
        return {
          label: s.key,
          price: price ? price.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : "—",
          changePct,
        };
      })
    );

    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate");
    res.status(200).json(results);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch market data" });
  }
}