# 📝 PROMPT LOG — PII Shield Development Session
**Hackathon**: PromptWars × NIAT Pune AI Innovation Hackathon 2026  
**Project**: PII Shield — Client-Side Data Sanitization Web Application  
**Repository**: `git@github.com:saihursale20-wq/PII-Shield.git`  
**Timestamp**: 2026-11-27

---

## Overview
This document records the prompts and engineering steps executed during the hackathon development session to create PII Shield from an empty repository to a production-ready, fully tested client-side privacy tool.

---

## Prompt 1: Initial Master Prompt & Requirements Analysis
**Prompt Content**:
> "PII SHIELD — COMPLETE HACKATHON BUILD  
> You are my senior software engineer, cybersecurity engineer, frontend developer, UI/UX designer, tester and hackathon mentor.  
> I am participating in the PromptWars × NIAT Pune AI Innovation Hackathon 2026. I need to build a complete, functional, professional web application before 2:00 PM today.  
> My project is called PII Shield.  
> I have already created a public GitHub repository and have its SSH clone URL: git@github.com:saihursale20-wq/PII-Shield.git  
> Your job is to BUILD THE APPLICATION DIRECTLY inside my repository, test it, fix bugs, document it, and prepare the final submission..."

**Engineering Actions Taken**:
1. Inspected workspace and verified SSH authentication with `ssh -T git@github.com`.
2. Cloned the empty repository on branch `main`.
3. Initialized the project with React 19, Vite 6, Tailwind CSS v4, and Lucide React.
4. Established strict `.gitignore` to keep repository size under 10 MB.

---

## Prompt 2: Detection Engine & Luhn Algorithm Architecture
**Prompt Content**:
> "Implement a separate, clean and reusable detection engine.  
> Detect six categories: Email addresses, Indian phone numbers, IPv4 addresses, Indian PAN, Indian Aadhaar, Credit card numbers.  
> Implement the Luhn algorithm. Only classify a number as a credit card when it passes the Luhn validation. Reject arbitrary 16-digit numbers that fail Luhn. Validate each IPv4 octet between 0 and 255."

**Engineering Actions Taken**:
1. Created `src/utils/luhn.js`: Implemented standard ISO/IEC 7812 Mod-10 checksum validation with input normalization, strip of spaces/hyphens, and boundary checks.
2. Created `src/utils/detection.js`:
   - IPv4: Dotted-decimal validation ensuring each octet is 0-255, rejecting invalid addresses (e.g., `999.999.999.999`).
   - PAN: 5 uppercase letters, 4 digits, 1 uppercase letter (`[A-Z]{5}[0-9]{4}[A-Z]{1}`).
   - Aadhaar: 12-digit patterns (`1234 5678 9012`), rejecting repeated uniform digits (`0000 0000 0000`).
   - Indian Phone: Mobile series 6-9, 10 digits with optional +91, 91, or 0 prefixes.
   - Email: RFC 5322 compliant regex.
3. Implemented collision resolution algorithm to handle overlapping spans sorted by start index, priority, and length.

---

## Prompt 3: Redaction Strategy & Pseudonymization Engine
**Prompt Content**:
> "Implement all three redaction modes properly:  
> MODE 1 — FULL MASK: Replace each detected PII entity with [REDACTED].  
> MODE 2 — PARTIAL MASK: Mask sensitive parts while preserving limited context (e.g. rahul.sharma@example.com -> r***.@e.com, 9876543210 -> ******3210, Aadhaar -> XXXX-XXXX-9012, PAN -> XXXXX1234X, Credit card -> XXXX-XXXX-XXXX-1111, IPv4 -> 192.168.XXX.XXX).  
> MODE 3 — CONSISTENT PSEUDONYMIZATION: Replace detected entities with deterministic placeholders (USER_01, PHONE_01, PAN_01, AADHAAR_01, CARD_01, IP_01). The same entity appearing multiple times must map to the same identifier across the document."

**Engineering Actions Taken**:
1. Created `src/utils/redaction.js`:
   - Mode 1: Replaces all detected spans with `[REDACTED]`.
   - Mode 2: Custom masking rules tailored for each PII category to retain context.
   - Mode 3: Session mapping lookup (`normKey -> token`) using sequential counters per category (`USER_01`, `PHONE_01`, etc.) so repeated entities remain identical throughout the document.
2. Created `src/utils/sampleData.js`: Provided synthetic sample text and CSV dataset with repeated occurrences to verify pseudonymization consistency.

---

## Prompt 4: UI/UX & Cybersecurity SaaS Theme Implementation
**Prompt Content**:
> "Build a professional cybersecurity SaaS-style application, not a generic student project.  
> Dark navy/charcoal background, subtle gradients, clean typography. Green/teal accents for privacy, distinct colors for each PII category.  
> Application layout: Top navigation with privacy badge, Hero section, Input panel with drag-and-drop .txt/.csv, Redaction mode selector, Results dashboard with stats cards, Side-by-side comparison, Audit panel with masked values, and Export button using browser Blob."

**Engineering Actions Taken**:
1. Built `src/components/Navbar.jsx` with active "100% LOCAL PROCESSING" and "Browser-Isolated" badges.
2. Built `src/components/Hero.jsx` with privacy pillars.
3. Built `src/components/InputPanel.jsx` with character/line counters, file upload, drag-and-drop, sample loaders, and "Scan & Sanitize" button.
4. Built `src/components/RedactionModeSelector.jsx` displaying visual cards for Full Mask, Partial Mask, and Consistent Pseudonymization.
5. Built `src/components/StatsDashboard.jsx` featuring 7 metric cards with category color tags.
6. Built `src/components/HighlightedViewer.jsx` rendering color-coded highlighted spans safely without `dangerouslySetInnerHTML`.
7. Built `src/components/ComparisonView.jsx` featuring desktop side-by-side and mobile tabbed layouts, clipboard copy, and file download.
8. Built `src/components/AuditPanel.jsx` showing entity classification, safely masked samples, index offsets, and verification standard notes.
9. Built `src/components/Footer.jsx` with legal disclaimers and hackathon metadata.

---

## Prompt 5: Automated Testing & Edge Case Verification
**Prompt Content**:
> "Test the core features: Email, Phone, IP, PAN, Aadhaar, Credit cards (valid Luhn vs invalid Luhn), Redaction modes (Full, Partial, Pseudonymization, repeated entities), CSV upload, download, and overlapping detections."

**Engineering Actions Taken**:
1. Created `tests/edge_cases.test.js`:
   - 7/7 IPv4 tests (valid IPs, invalid octets 999.999.999.999, 256.0.0.1).
   - 6/6 Credit Card tests (valid Luhn Visa/Stripe cards, failed Luhn cards, non-card 16-digit strings, all zeros).
   - 6/6 Aadhaar tests (12-digit standard, hyphenated, continuous, repeated uniform digit rejection).
   - 4/4 PAN tests (standard, lowercase, invalid characters, short strings).
   - 6/6 Indian Phone tests (standard mobile, +91, 91, hyphenated, short number rejection).
2. Created `tests/redaction.test.js`:
   - Mode 1, Mode 2, and Mode 3 verification.
   - Repeated pseudonymization mapping verification (`USER_01`, `PHONE_01`, `CARD_01`).
   - CSV delimiter and schema preservation verification.
3. Added `"test": "node tests/edge_cases.test.js && node tests/redaction.test.js"` to `package.json`.
4. Verified that all automated tests pass with 100% success.

---

## Prompt 6: Production Build & Final Push Preparation
**Prompt Content**:
> "Review Git status, check repository size, review Git diff, commit the changes, and push to the existing GitHub repository."

**Engineering Actions Taken**:
1. Executed `npm run build` and confirmed clean production bundling.
2. Verified `.gitignore` excludes `node_modules`, `dist`, and temporary files.
3. Verified total committed repository size is well under 10 MB (< 2 MB).
4. Authored comprehensive `README.md` and `PROMPT_LOG.md`.
5. Prepared Git commit on branch `main` and pushed to remote SSH repository `git@github.com:saihursale20-wq/PII-Shield.git`.

---

## Prompt 7: Focused Quality Assurance & Bug-Fixing Pass
**Prompt Content**:
> "Perform a focused quality assurance and bug-fixing pass on my existing PII Shield project... Fix stale scan results... Fix or verify overlapping detection resolution... Verify redaction mode switching, pseudonymization, Clear button, file handling, privacy audit, npm test, and npm run build."

**Engineering Actions Taken**:
1. Fixed stale scan results in `src/App.jsx` (`handleTextChange`) so editing text, loading samples, or uploading a new file immediately clears previous detections, sanitized output, pseudonymization map, and `hasScanned`.
2. Fixed file input reset (`e.target.value = ''`) in `src/components/InputPanel.jsx` so the same file can be re-uploaded after clicking Clear.
3. Improved overlapping detection resolution in `src/utils/detection.js`:
   - Raised `EMAIL` priority (`110`) above `PAN` (`75`) so PAN-shaped email local-parts are classified as emails.
   - Sorted candidates by priority descending, span length descending, and start offset ascending before selecting non-overlapping intervals and re-sorting by `start`.
4. Fixed Indian phone normalization in `src/utils/redaction.js` (`.replace(/\D/g, '').slice(-10)`) so `+91 9876543210` and `9876543210` map to the same `PHONE_01` pseudonym.
5. Added overlapping detection tests in `tests/edge_cases.test.js` and full 6-category pseudonymization & zero-leak tests in `tests/redaction.test.js`.

---

## Prompt 8: UI Highlighting & Technical Copy Refinements
**Prompt Content**:
> "Inspect and refine PII Shield without breaking existing functionality or adding new dependencies:
> 1. Clean Original Text Highlights (src/components/HighlightedViewer.jsx): Remove appended inline text tags... highlight detected entities using subtle color-coded background pills/underlines with hover tooltip.
> 2. Fix Technical Copy Accuracy (src/components/AuditPanel.jsx & src/components/ComparisonView.jsx).
> 3. Normalize Repeated Entities in Pseudonymization (src/utils/redaction.js).
> 4. Verify & Run Tests and Build."

**Engineering Actions Taken**:
1. Updated `src/components/HighlightedViewer.jsx` to remove inline tag badges from `<mark>` elements, preserving natural text flow with color-coded pills, bottom underlines, and `title` hover tooltips.
2. Updated `src/components/AuditPanel.jsx` copy to `"Structural, checksum, and pattern verification details. Original sensitive data is protected."`
3. Updated `src/components/ComparisonView.jsx` badge to `"No Detected PII Remaining"`.
4. Verified `npm test`, `npm run build`, and single-branch `main` status.

---

## Prompt 9: Front Page UI & Functional Options Upgrade
**Prompt Content**:
> "Upgrade the front page experience and interactive options of PII Shield so it looks like a feature-rich, enterprise cybersecurity SaaS workbench—without breaking any existing detection, redaction, file upload, or download functionality...
> 1. Compact Hero & Navbar Privacy Architecture Drawer (`Navbar.jsx`, `Hero.jsx`)
> 2. Granular PII Rule Selector & Custom Mask Options (`RedactionModeSelector.jsx`, `App.jsx`)
> 3. Expanded Sample Presets & Live Auto-Scan (`InputPanel.jsx`, `sampleData.js`, `App.jsx`)
> 4. Verification, Documentation & GitHub Push (`main`)."

**Engineering Actions Taken**:
1. Compacted `src/components/Hero.jsx` vertical spacing so the Redaction Strategy and Source Data Input workbench appear above the fold.
2. Added **"How It Works & Privacy"** modal drawer in `src/components/Navbar.jsx` detailing all 6 detection/validation rules, browser-isolated architecture, and scope notice.
3. Added **Active Detection Rules** toggle chips (`Select All` / `Reset`) and **Custom Full-Mask Token** selector (`[REDACTED]`, `[CONFIDENTIAL]`, `[MASKED]`, or custom input) in `src/components/RedactionModeSelector.jsx`, wired through `src/utils/detection.js`, `src/utils/redaction.js`, and `src/App.jsx`.
4. Added 4 demo presets (`Support Ticket`, `Customer CSV`, `HR Resume / KYC`, `Luhn Edge-Case Test`) in `src/utils/sampleData.js` and `src/components/InputPanel.jsx`, plus a debounced **Live Auto-Scan** toggle.
5. Added unit tests for rule filtering, custom mask tokens, and the new presets in `tests/redaction.test.js`.
