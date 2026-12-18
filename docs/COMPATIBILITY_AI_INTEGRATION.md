# Compatibility assessment and AI integration

## Current GitHub preview implementation

The compatibility preview uses a transparent, local rule-based pass over the connected fish research-preview records. It can compare recorded temperature, pH and hardness ranges, flag certain documented behaviour combinations, and compare entered tank readings and water type with the connected preview profiles.

The rule pass is intentionally limited. It does not turn absence of a warning into a safe verdict. It does not yet cover the full fish catalogue, plants, shrimp, snails, corals, other invertebrates, life-stage/sex/locality differences, tank footprint rules, stocking density or observed individual behaviour. Unknown organisms remain unresolved.

Compatibility actions are available from each recorded animal and plant row in My Aquarium. The tank-wide check includes the recorded community and tank details. Emergency transfer remains a separate source-versus-destination workflow.

## AI service contract

The browser component supports an optional AI review endpoint configured by a runtime public endpoint URL:

`window.AA_CONFIG = { compatibilityAiEndpoint: "https://your-secure-service.example/compatibility" }`

This URL is not a secret. The AI provider credential must be stored only in the server environment and must never be included in GitHub source, Vite `VITE_*` variables, or browser JavaScript.

The browser sends a POST JSON body only after the user presses **Ask AI to review**:

- `task`: `aquarium_compatibility_review`
- `subjects`: selected organism names, groups and recorded quantities
- `tank`: the tank context selected for this assessment
- `preliminaryAssessment`: local rule findings, evidence labels and limitations
- `guardrails`: instructions not to invent facts, declare safety from missing evidence, or omit uncertainty and source links

Expected JSON response:

```json
{
  "summary": "Plain-language synthesis with uncertainty clearly stated.",
  "confidence": "low | moderate",
  "findings": [
    {
      "severity": "high concern | caution | information | unknown",
      "topic": "Specific compatibility mechanism",
      "explanation": "Evidence-grounded explanation.",
      "whatToVerify": "Practical missing check."
    }
  ],
  "missingInformation": ["Information needed before a decision"],
  "sources": [
    { "label": "Source title", "url": "https://..." }
  ]
}
```

The server must validate input, apply rate limits, protect credentials, avoid storing personal tank data by default, and return source URLs that support each material claim. It must not invent citations. The AI response is an interpretation layer, not a substitute for verified species dossiers or the deterministic checks.

## Deployment blocker for live AI

The current app is deployed as a static GitHub Pages site. GitHub Pages cannot safely hold a private AI API key or run a private server-side model request. A secure serverless/backend endpoint and a privately stored provider credential are required before live AI review can be enabled. Until that service is deployed and configured, the UI explicitly reports that AI is not connected and confirms no tank details were transmitted. The on-device evidence check remains available.

## Required next work

1. Select and provision a server-side host for the AI endpoint (for example, an approved serverless function platform).
2. Store the AI provider key as a server-side secret, not in this repository or client bundle.
3. Implement the request/response contract above, strict JSON validation, abuse protection, source verification and privacy controls.
4. Test against known compatible, incompatible and ambiguous examples, including plants, shrimp, snails, corals and mixed-water requirements.
5. Keep all verdicts cautious: distinguish high concern, caution, no conflict detected and insufficient evidence. Never present a compatibility guarantee.


## 19 December 2026 — Secure AI backend deployment checkpoint

A Supabase Edge Function named `aa-ai` has been deployed with JWT verification enabled. It accepts task identifiers for AI search, research assistance, compatibility review, Fault Finding and data-quality review. It is deliberately not wired into the public static frontend yet because the current app has no authenticated-user flow. Do not disable JWT verification or expose an unrestricted endpoint to GitHub Pages. Before enabling any browser call, implement and test user authentication, abuse/rate limits, per-action consent for tank data, response validation and end-to-end API checks. The OpenAI key is intended to be read only from Supabase server-side secrets. AI output remains an unverified interpretation with sources, never an automatic profile publication.
