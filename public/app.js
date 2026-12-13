async function runScan() {
    const btn = document.getElementById('scanBtn');
    const resultArea = document.getElementById('resultArea');
    
    btn.disabled = true;
    btn.innerText = "⏳ Memindai Sandbox & Network...";
    resultArea.innerHTML = "";

    const alerts = [];

    // 1. Deteksi Iframe Injection (Overlay Spyware)
    if (window.self !== window.top) {
        alerts.push("Iframe injection detected (Potential Overlay Attack)");
    }

    // 2. Deteksi DevTools / Debugging (Heuristic)
    const threshold = 160;
    if ((window.outerWidth - window.innerWidth) > threshold || (window.outerHeight - window.innerHeight) > threshold) {
        alerts.push("DevTools/Debugger terbuka (Potensi Monitoring)");
    }

    // 3. Cek WebRTC Leak
    if (typeof RTCPeerConnection !== 'undefined') {
        alerts.push("WebRTC API aktif (Perlu monitor IP Leak)");
    }

    // Tampilkan hasil scan lokal sementara
    let localHtml = `<div class="card"><h3>📡 Telemetri Klien (Client-Side)</h3>`;
    if (alerts.length === 0) {
        localHtml += `<p class="status-safe">✅ Lingkungan browser bersih dari anomali dasar.</p>`;
    } else {
        localHtml += `<p class="status-danger">⚠️ Ditemukan ${alerts.length} indikator anomali:</p><ul>`;
        alerts.forEach(a => localHtml += `<li>${a}</li>`);
        localHtml += `</ul>`;
    }
    localHtml += `</div>`;
    resultArea.innerHTML = localHtml;

    // 4. Kirim ke Backend VPS (AI Mock Orchestrator)
    btn.innerText = "🧠 Mengirim ke AI Orchestrator...";
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ alerts: alerts })
        });
        
        const aiAnalysis = await response.json();
        
        let riskClass = aiAnalysis.risk_level === 'Low' ? 'status-safe' : 'status-danger';
        
        let aiHtml = `<div class="card">
            <h3>🤖 Analisis AI Orchestrator (VPS)</h3>
            <p><strong>Risk Level:</strong> <span class="${riskClass}">${aiAnalysis.risk_level}</span></p>
            <p><strong>Threat Desc:</strong> ${aiAnalysis.threat_description}</p>
            <p><strong>Rekomendasi Sistem:</strong></p>
            <ul>
                ${aiAnalysis.recommendations.map(r => `<li>${r}</li>`).join('')}
            </ul>
            <div class="ai-result">
                <strong>🛡️ Status ODW:</strong> Aksi otomatis DITOLAK oleh backend. Menunggu persetujuan manual dari Komandan (Human-in-the-Loop).
            </div>
        </div>`;
        
        resultArea.innerHTML += aiHtml;

    } catch (error) {
        resultArea.innerHTML += `<div class="card status-danger">❌ Gagal terhubung ke Backend VPS: ${error.message}</div>`;
    }

    btn.disabled = false;
    btn.innerText = "🔄 Scan Ulang";
}

document.getElementById("scanBtn").addEventListener("click", runScan);
