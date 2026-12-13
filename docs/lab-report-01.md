# MDP-Shield PWA Lab — Laporan Uji Kompetensi #01
Tanggal: 2026-12-13 | Mesin: VPS Contabo (Tailscale 100.120.233.87)
Klien uji: SM-A325F (adb reverse) + Chrome desktop (ssh -L)
Backend: Node/Express mock 127.0.0.1:3100, CSP aktif

## Finding #001 — CSP memblokir inline event handler
Gejala: klik scan senyap; console menolak inline handler (script-src 'self').
Mitigasi: onclick dihapus, addEventListener dipasang (backup: *.bak-*).
Status: MITIGATED — pipeline telemetri+orchestrator+HITL berfungsi penuh.

## Finding #002 — Overlay/iframe injection
Attack: attacker-frame.html membingkai PWA.
Detection: detektor iframe+DevTools menyala; 3 alerts => CRITICAL; aksi otomatis DITOLAK (HITL). Bukti: screenshot Chrome desktop.
Mitigation: CSP frame-ancestors 'none' (server.js:12, backup server.js.bak-*).
Prevention: [ISI: hasil uji incognito — frame kosong + console violation]
Status: DETECTED + MITIGATED; PREVENTION menunggu konfirmasi uji ulang.

## Catatan #003 — Baseline false-positive
WebRTC availability selalu dihitung alert (baseline Medium); DevTools heuristic menyala saat DevTools terbuka (benar, tapi kondisi lingkungan).
Tindak lanjut: pisahkan kanal informatif vs alert agar metrik FP kredibel.

## Matriks sensitivitas
Clean tanpa DevTools: [isi] | Framed tanpa DevTools: [isi] | Framed+DevTools: Critical (terekam)
Detection (fase pre-mitigasi): detektor iframe+DevTools menyala; 3 alerts => CRITICAL;
aksi otomatis DITOLAK (HITL). Bukti: screenshot Chrome desktop, 13 Des 2026.
Mitigation: CSP frame-ancestors 'none' (server.js:12; backup server.js.bak-*).
Prevention (fase post-mitigasi, terverifikasi 13 Des 2026):
- Console: "Framing 'http://localhost:3100/' violates ... frame-ancestors 'none'.
  The request has been blocked."
- Network: index.html?v=3 status (blocked:...); initiator attacker-frame.html;
  frame kosong ("localhost refused to connect").
Status Finding #002: DETECTED -> MITIGATED -> PREVENTED. CLOSED.

## Metodologi
Deteksi diukur pre-mitigasi; pencegahan diukur post-mitigasi.
Klien uji: Chrome desktop (ssh -L) dan SM-A325F (adb reverse).

## Matriks sensitivitas
| Kondisi | Alerts | Risk | Status |
| Clean tanpa DevTools | 1 | Medium | TEREKAM |
| DevTools terbuka, tanpa frame | 2 | High | TEREKAM (Network: POST /api/analyze 200, 0.97-1.61 s) |
| Framed + DevTools (pre-mitigasi) | 3 | Critical | TEREKAM |
| Framed (post-mitigasi) | - | - | BLOCKED di level protokol |

## Finding #004 — Operational resilience (addendum 13 Des 2026)
- Service dipersistenkan: systemd mdp-lab.service (Restart=always, RestartSec=3).
- Uji self-healing: kill -9 proses node -> is-active=active; /api/health kembali 200 tanpa intervensi manual.
- Watchdog cron root tiap 5 menit: healthcheck + exposure guard (alert bila 3100 bind 0.0.0.0); log: lab-reports/watchdog.log.
- Status: VERIFIED.
