# 🛡️ PII Shield
> **Detect. Protect. Export.**  
> *A high-performance, browser-isolated client-side data sanitization and privacy engine.*

[![Built for Hackathon](https://img.shields.io/badge/PromptWars%20×%20NIAT%20Pune-AI%20Innovation%20Hackathon%202026-10b981?style=for-the-badge)](https://github.com/saihursale20-wq/PII-Shield)
[![Privacy Guarantee](https://img.shields.io/badge/Privacy-100%25%20Client--Side%20Isolated-blue?style=for-the-badge)](#privacy-architecture)
[![Tech Stack](https://img.shields.io/badge/React%2019-Vite%206-cyan?style=for-the-badge)](#technology-stack)

---

## 📌 Problem Statement
In an era of generative AI assistants, outsourced customer support, and cloud analytics, users frequently share sensitive documents, customer tickets, financial records, logs, and datasets. Accidentally pasting unredacted **Personally Identifiable Information (PII)** into external LLMs or third-party servers leads to severe data breaches, GDPR/DPDP non-compliance, and identity theft.

Most existing redaction tools either:
1. Upload raw sensitive text to their own remote backend servers or third-party AI APIs for processing, defeating the privacy requirement entirely.
2. Produce basic replacement errors that break document readability or corrupt CSV schemas.
3. Lack mathematical validation, mistaking arbitrary 16-digit serial numbers for credit cards or detecting non-existent IP addresses.

---

## 💡 Solution: PII Shield
**PII Shield** is a cybersecurity-grade, **100% browser-native data sanitization platform**. It allows users to paste raw text or upload `.txt` / `.csv` files to instantly detect, classify, highlight, and redact sensitive PII with zero server-side exposure.

Every scan, regex computation, mathematical checksum verification, and pseudonymization mapping executes strictly inside your browser's V8 JavaScript engine. **Your data never leaves your device.**

---

## ✨ Key Features

- 🔒 **100% Client-Side Processing**: No backend servers, no external AI APIs, zero network tracking, no persistence in `localStorage`/`sessionStorage`.
- 💳 **Cryptographic Luhn Algorithm**: Mathematical Mod-10 checksum validation prevents false-positive credit card classifications on random 16-digit strings.
- 🎯 **6 Key PII Categories Detected**:
  1. **Email Addresses** (RFC 5322 syntax validation)
  2. **Indian Phone Numbers** (+91, 91, 0 prefixes, valid 10-digit mobile series 6-9)
  3. **IPv4 Addresses** (Strict octet boundary validation 0–255; rejects invalid addresses like 999.999.999.999)
  4. **Indian PAN** (Income Tax format `[A-Z]{5}[0-9]{4}[A-Z]{1}`)
  5. **Indian Aadhaar** (12-digit standard patterns with repetition/uniformity rejection)
  6. **Credit Cards** (13–19 digits, space/hyphen agnostic, Luhn verified)
- 🎛️ **Three Configurable Redaction Modes**:
  - **Full Mask**: Replaces entities with `[REDACTED]`.
  - **Partial Mask**: Retains contextual format while masking core identifiers (e.g., `r***o@e***.com`, `******3210`, `XXXX-XXXX-XXXX-1111`).
  - **Consistent Pseudonymization**: Generates deterministic, relational tokens (e.g., `USER_01`, `PHONE_01`, `CARD_01`) such that identical entities throughout the document receive identical pseudonyms.
- 🎨 **Safe Syntax Highlighting**: Color-coded category tags rendered via safe React virtual DOM nodes (**zero `dangerouslySetInnerHTML`** to prevent XSS).
- 📊 **Real-Time Security Dashboard & Audit Trail**: Real-time category counters and a verification audit table with masked values and verification standards.
- 📁 **File Processing & Blob Export**: Drag-and-drop or file picker for `.txt` and `.csv` files, preserving table delimiter schemas on sanitized export.
- ⚡ **One-Click Demo Sample**: Instant synthetic support ticket and CSV dataset loaders for quick demonstration.

---

## 🔬 Detection & Validation Engine

### 1. Luhn Algorithm Checksum (Credit Cards)
Rather than naively treating any sequence of 16 digits as a credit card, PII Shield applies the ISO/IEC 7812 Luhn algorithm:
```javascript
export function isValidLuhn(input) {
  const clean = input.replace(/[\s-]/g, '');
  if (!/^\d{13,19}$/.test(clean) || /^0+$/.test(clean) || /^(\d)\1+$/.test(clean)) return false;
  
  let sum = 0;
  let shouldDouble = false;
  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}
```

### 2. IPv4 Octet Validation
Validates each segment `0 <= octet <= 255` and rejects invalid inputs such as `999.999.999.999` or `256.0.0.1`.

### 3. Collision Resolution & Offset Sorting
When multiple regexes match overlapping substrings (e.g. an Aadhaar match inside a credit card number), PII Shield sorts matches by start offset, specificity, and priority (`Credit Card > Aadhaar > PAN > Email > IPv4 > Phone`), resolving overlapping spans cleanly.

---

## 🎭 Redaction Modes

| Mode | Input Example | Sanitized Output Example | Primary Use Case |
| :--- | :--- | :--- | :--- |
| **Mode 1: Full Mask** | `rahul.demo@example.com` | `[REDACTED]` | Zero-trust public disclosures, FOIA releases |
| **Mode 2: Partial Mask** | `rahul.demo@example.com`<br>`+91 9876543210`<br>`4111111111111111` | `r***o@e***.com`<br>`******3210`<br>`XXXX-XXXX-XXXX-1111` | Customer support ticket verification, billing audit |
| **Mode 3: Pseudonymization** | `rahul.demo@example.com`<br>`rahul.demo@example.com` | `USER_01`<br>`USER_01` (Consistent) | AI LLM prompt sanitization, relational dataset analysis |

---

## 🛡️ Privacy Architecture

```
[ User Input / .txt / .csv ]
          │
          ▼
┌──────────────────────────────────────────────┐
│          BROWSER CLIENT RUNTIME              │
│                                              │
│   ┌──────────────────────────────────────┐   │
│   │   Regex Lexer + Boundary Detector   │   │   │
│   └──────────────────┬───────────────────┘   │
│                      ▼                       │
│   ┌──────────────────────────────────────┐   │
│   │   Luhn Mod-10 & Format Validators    │   │
│   └──────────────────┬───────────────────┘   │
│                      ▼                       │
│   ┌──────────────────────────────────────┐   │
│   │ Non-Overlapping Offset Sanitizer     │   │
│   └──────────────────┬───────────────────┘   │
│                      ▼                       │
│   ┌──────────────────────────────────────┐   │
│   │ Virtual DOM Safe Renderer + Blob DL  │   │
│   └──────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
          │ (Zero HTTP Requests Sent)
          ✖ NO REMOTE SERVERS
          ✖ NO ANALYTICS / TELEMETRY
          ✖ NO COOKIES / STORAGE
```

1. **Air-Gapped by Design**: Once loaded, the web app can run completely offline without an active internet connection.
2. **No Persistent Cache**: Raw text is held in memory during the session and completely wiped upon clicking "Clear".
3. **No Third-Party Analytics**: No Google Analytics, Mixpanel, or telemetry scripts.

---

## 💻 Technology Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Dark Navy Cybersecurity SaaS Theme)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: Node.js Native Test Runner (`npm test`)

---

## 📂 Project Structure

```
PII-Shield/
├── index.html                   # Entry HTML with security meta tags
├── package.json                 # Project configuration & scripts
├── vite.config.js               # Vite & Tailwind configuration
├── .gitignore                   # Ignores node_modules, dist, logs
├── README.md                    # Project documentation
├── PROMPT_LOG.md                # Hackathon development prompt history
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Main application orchestrator
│   ├── styles.css               # Cybersecurity theme & custom scrollbars
│   ├── components/
│   │   ├── Navbar.jsx           # Top navigation with privacy badges
│   │   ├── Hero.jsx             # Hero banner with feature pills
│   │   ├── InputPanel.jsx       # Text area, file drag & drop, sample loaders
│   │   ├── RedactionModeSelector.jsx # Redaction mode switcher
│   │   ├── StatsDashboard.jsx   # Metrics cards for each PII category
│   │   ├── ComparisonView.jsx   # Side-by-side / tabbed view with copy & download
│   │   ├── HighlightedViewer.jsx # XSS-safe highlight renderer
│   │   ├── AuditPanel.jsx       # Verification & cryptographic status table
│   │   └── Footer.jsx           # Legal disclaimer & hackathon badge
│   └── utils/
│       ├── luhn.js              # Luhn algorithm checksum validator
│       ├── detection.js         # PII regex patterns, validators & collision resolver
│       ├── redaction.js         # Redaction modes & pseudonymization state engine
│       └── sampleData.js        # Synthetic support ticket & CSV demo datasets
└── tests/
    ├── edge_cases.test.js       # Rigorous edge case tests (Luhn, IP, PAN, Aadhaar)
    └── redaction.test.js        # Tests for all 3 redaction modes & CSV structure
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Installation
```bash
# Clone the repository
git clone git@github.com:saihursale20-wq/PII-Shield.git
cd PII-Shield

# Install dependencies
npm install
```

### Running the Application
```bash
# Start local development server
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the URL displayed in the terminal).

### Running Tests
```bash
# Run comprehensive automated test suite
npm test
```

### Building for Production
```bash
npm run build
```
The compiled, optimized production assets will be generated in `dist/`.

---

## 🧪 Automated Test Results

PII Shield includes an automated test suite verifying edge cases across all detection and sanitization logic:
```
> pii-shield@1.0.0 test
> node tests/edge_cases.test.js && node tests/redaction.test.js

🧪 RUNNING RIGOROUS EDGE CASE TESTS...
✅ IPv4 tests passed (7/7)
✅ Credit Card (Luhn) tests passed (6/6)
✅ Aadhaar tests passed (6/6)
✅ PAN tests passed (4/4)
✅ Indian Phone tests passed (6/6)
🎉 ALL EDGE CASES PASSED PERFECTLY!

🧪 RUNNING REDACTION & PSEUDONYMIZATION SUITE...
✅ Detection accurate: 16 entities found.
✅ Mode 1 (Full Mask) verified: complete [REDACTED] substitution.
✅ Mode 2 (Partial Mask) verified: context preserved safely.
✅ Mode 3 (Consistent Pseudonymization) verified: repeated entities share identical tokens.
✅ CSV Sanitization verified: structure and headers intact.
🎉 ALL SANITIZATION TESTS PASSED!
```

---

## 📷 Screenshots

### 1. CyberSec Dark Theme & Hero Section
*Clean dark navy UI with real-time privacy status indicator (`100% LOCAL PROCESSING`).*
*(Add application screenshot here)*

### 2. Side-by-Side Comparison & Interactive Highlights
*Original document with color-coded PII badges alongside sanitized output.*
*(Add application screenshot here)*

### 3. Detection Audit Panel & Statistics Dashboard
*Metrics for Emails, Phones, IPv4, PAN, Aadhaar, and Luhn-validated Credit Cards.*
*(Add application screenshot here)*

---

## ⚠️ Limitations & Responsible Disclosure
- **Heuristic & Pattern-Based**: PII Shield utilizes regular expressions, token boundary analysis, and algorithmic checksums. It is optimized for common standard formats. Complex variations, obfuscated text, or unstructured names (e.g. freeform person names) require contextual NLP.
- **Pre-Release Review**: Always conduct a manual review before publishing highly sensitive or legally restricted datasets.
- **No Government Validation**: PAN and Aadhaar checks validate structural formatting and checksum patterns only; they do not ping government databases.

---

## 🔮 Future Roadmap
- [ ] Client-side WebAssembly / WebGPU ONNX model for Named Entity Recognition (NER) to detect unstructured person names and organization names offline.
- [ ] Local Tesseract.js OCR integration to sanitize scanned PDF receipts and images directly in the browser.
- [ ] Custom Regex & Keyword Rule Builder allowing enterprises to add internal project code names or employee ID patterns.
- [ ] Exportable JSON sanitization audit reports.

---

## 🏆 Hackathon Submission Details
- **Event**: PromptWars × NIAT Pune AI Innovation Hackathon 2026
- **Project Name**: PII Shield
- **Tagline**: Detect. Protect. Export.
- **Submission Branch**: `main`
- **Repository Size**: < 2 MB (clean, no build artifacts committed)
