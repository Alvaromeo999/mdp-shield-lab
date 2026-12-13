Browser-Sandboxed Agentic Defense: An Empirical Study of a Progressive
Web App Endpoint-Integrity Monitor with Human-in-the-Loop Orchestration

Endpoint security on mobile platforms is constrained by OS sandboxing that
denies web-based monitors privileged access. We present MDP-Shield, a
Progressive Web App that performs endpoint-integrity monitoring entirely
within the browser sandbox - detecting iframe/overlay injection, debugger
attachment, storage tampering, service-worker scope anomalies, and WebRTC
leakage - and streams structured telemetry over a zero-trust tunnel to an
edge orchestrator that classifies risk and recommends responses while a
human-in-the-loop gate refuses autonomous mitigation. We evaluate the system
in a self-hosted red-team laboratory (VPS + USB-tethered Android client +
instrumented desktop client). Results: (i) a CSP enforcement incident
(script-src 'self' blocking inline event handlers) was identified, refactored
into CSP-compliant event binding, and retained as evidence of active
hardening; (ii) simulated overlay injection via a malicious framing page was
detected client-side with monotonic risk escalation (1 indicator -> Medium,
2 -> High, 3 -> Critical), and after mitigation with frame-ancestors 'none'
the same attack was blocked at protocol level; (iii) all orchestrator
recommendations were gated by an explicit human-approval policy, with
autonomous actions refused by design. These findings demonstrate that
privilege-free, browser-sandboxed integrity monitoring combined with agentic
orchestration is empirically viable and auditable.

Keywords: PWA security; endpoint integrity; CSP; human-in-the-loop;
agentic AI; red-team laboratory.
