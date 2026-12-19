# AI-Usage Log

**Project:** Context War (Problem 1)
**AI tool:** Claude (claude.ai)
**Approach:** The AI model reads the case records and proposes a decision with evidence. Deterministic code then validates that output before it is returned.

---

## 1. Problem selection

**Prompt:** Shared all three problem statements (Context War, Deception Challenge, The Crisis Manager) and asked for a step-by-step build plan, with an explanation of each step.

**AI output:** A comparison of the three problems and a recommendation to build Context War. It has a single JSON endpoint and an exact scoring formula, so I can write and run my own test cases.

**My evaluation:** The problem text does not specify the request field names, and the live product needs an AI model API key.

**Decision:** Selected Problem 1. Planned the architecture as AI reasoning plus code-level validation (allowed decision values, unique and known document IDs, at most 5 citations).

---

## 2. Rules and build plan

**Prompt:** Asked for a short summary of the important ideas in Problem 1 and a step-by-step beginner plan for the first day of work.

**AI output:** A summary of the core rules (final policy replaces draft; official correction replaces earlier record; one proven disqualifier is enough; cite the minimum records; invalid output scores zero) and a plan to deploy on Vercel from a public GitHub repo.

**Decision:** Set up the public repository and this log first. Next, deploy a minimal endpoint that returns a valid response, then add the reasoning logic and test it.
---
## 3. Starter endpoint and test page

**Prompt:** Asked for a minimal Vercel project: a POST-only serverless function at /api/context-war that accepts several possible field names for the case ID and documents, returns a placeholder valid response, and a test page with a sample request.

**AI output:** api/context-war.js (input parsing, validation, placeholder response) and index.html (test page).

**Decision:** Added both files to the repository exactly as structured, so the endpoint and test page could be deployed and checked before adding any reasoning logic.

---

## 4. Deployment and first test

**Action:** Deployed the repository on Vercel (auto-deploys on every commit) and tested the endpoint through the test page.

**Result:** Status 200 with a valid response shape ({case_id, decision, evidence}). The decision is a fixed placeholder (insufficient_info), as intended for this stage.

**Next:** Replace the placeholder with real reasoning: an AI model reads the records and proposes a decision with evidence, and code validates it before returning.
