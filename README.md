# MDP-Shield Lab
Browser-sandboxed PWA endpoint-integrity monitor with human-in-the-loop
orchestration. Self-hosted red-team laboratory of ODW Support System.

## Contents
- public/ : PWA client - sandboxed integrity checks (iframe/overlay
  injection, debugger hooks, storage tampering, service-worker scope,
  WebRTC leakage).
- server.js : mock orchestrator (Node/Express) - risk classification
  (Low/Medium/High/Critical); autonomous actions refused by design (HITL).
- docs/ : Lab Report #01 and research abstract.

## Findings (Lab #01, Dec 2026)
- #001 CSP script-src 'self' blocked inline handlers -> CSP-compliant refactor.
- #002 Overlay/iframe injection detected (Medium->High->Critical escalation),
  then prevented at protocol level via frame-ancestors 'none'.

## Run the lab
npm install && npm start    # serves 127.0.0.1:3100
Access via SSH tunnel (ssh -L) or adb reverse; see docs/lab-report-01.md.

## Status
Research lab (mock backend). Guardrailed LLM integration is next phase.
Operator: self-taught practitioner, technologist hobbyist since 1997.
