const express = require("express");

const app = express();
const PORT = 3100;
const HOST = "127.0.0.1";

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; connect-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none';"
  );
  next();
});

app.use(express.static("public"));

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "mdp-shield-pwa-lab",
    mode: "mock",
    timestamp: new Date().toISOString()
  });
});

app.post("/api/analyze", (req, res) => {
  const data = req.body || {};
  const alerts = Array.isArray(data.alerts) ? data.alerts : [];

  let risk = "Low";
  if (alerts.length >= 3) risk = "Critical";
  else if (alerts.length === 2) risk = "High";
  else if (alerts.length === 1) risk = "Medium";

  res.json({
    risk_level: risk,
    threat_description: `Mock lab: terdengar ${alerts.length} alert dari PWA.`,
    recommendations: [
      "Verifikasi manual oleh Komandan sebelum tindakan.",
      "Jangan eksekusi respons otomatis tanpa persetujuan manusia.",
      "Simpan log untuk audit dan riset."
    ]
  });
});

app.post("/api/action", (req, res) => {
  res.status(403).json({
    ok: false,
    reason: "Lab menolak aksi otomatis. Keputusan tetap di tangan Komandan."
  });
});

app.listen(PORT, HOST, () => {
  console.log(`MDP-Shield PWA lab backend aktif di ${HOST}:${PORT}`);
});
