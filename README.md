# InsuraCare AI — Multilingual AI Voice Insurance Customer-Care Platform

> **"Your Insurance. Your Language. Your Voice."**  
> *A simulated insurance company prototype demonstrating how voice AI, RAG, customer data protection, and human support handoff work together seamlessly.*

---

## 1. Project Overview

**InsuraCare AI** is an enterprise-grade, frontend-only prototype representing a fictional insurance company providing **Health, Motor, Life, and Travel** insurance.

Policy documents are notoriously lengthy, confusing, and filled with legalese. InsuraCare AI replaces tedious phone menus and dense PDFs with an intelligent, voice-first customer care assistant where policyholders can speak naturally in their language, receive grounded answers strictly backed by cited policy clauses, verify their identity to inspect sensitive claim status, initiate guided claims, and transfer smoothly to a human agent with zero repetition.

> **Important Disclaimer:** InsuraCare AI is a demonstration prototype. All customer records, policy documents, claims, OTPs, and agent interactions are simulated through client-side mock services. No real insurance products are sold.

---

## 2. Main Features

- **Voice-First Natural Interaction:**
  - Push-to-talk microphone button with a calm animated waveform ring in amber accent (`#E9A23B`).
  - Live transcription via Browser Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition`).
  - Grounded spoken voice responses via Browser `speechSynthesis` with speech cancellation and toggle controls.
- **Multilingual Support (i18next):**
  - Instant language switching across **English**, **हिन्दी (Hindi)**, and **ಕನ್ನಡ (Kannada - Beta)** without requiring re-login.
  - Dedicated Hindi policy terms for Health Insurance; Kannada Beta with graceful English fallback notice.
- **Strict RAG with Zero Hallucination:**
  - Four completely independent, isolated JSON knowledge bases (`health.json`, `motor.json`, `life.json`, `travel.json`).
  - Exact source clause display with Policy Name, Section, Clause Number, Page Number, and Confidence Score.
  - Low-confidence guardrail: refuses to invent answers when retrieval confidence is low (< 0.35) and offers human support.
  - Cross-domain guardrail: detects questions belonging to other insurance products (e.g. asking about car IDV in Health assistant) and provides a 1-click button to switch assistants.
- **Two-Factor Customer Identity Protection:**
  - Login via Email or Indian Mobile (+91 SMS).
  - Two-factor verification: sensitive claim statuses, nominees, bank accounts, and premium amounts require confirmation of **Policy Number** and **Date of Birth** against the customer record.
- **Guided Claim Assistance Mode:**
  - Saying *"I want to start a claim"* triggers an interactive 4-step wizard: Incident description, incident date, interactive document checklist with completion progress bar, and next steps guidance.
- **Human Representative Escalation & Live Agent Queue:**
  - 1-click *"Transfer to Human Support"* generates a comprehensive handover brief (customer details, questions asked, source clauses retrieved, verification status).
  - Synchronizes immediately with the **Agent Portal (`/agent`)**, where agents can accept tickets, change status (*Waiting → In Progress → Resolved*), and append internal case notes.
- **Admin & Knowledge Base Governance:**
  - Clause inspector across all 4 insurance domains.
  - Illustrative evaluation metrics (Retrieval Accuracy 94.6%, Hallucination Rate 1.2%, Latency breakdowns, Escalation Rate).
- **Design System:**
  - Newsreader serif typography for headings; Public Sans for interface text.
  - Curated enterprise palette: Background `#F7F9FA`, Surface `#FFFFFF`, Primary `#14222E`, Secondary `#5A6B78`, Borders `#D9E3E8`, Teal `#0E6B73`, Amber `#E9A23B`.
  - Accessible contrast, visible focus rings, reduced motion support.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, TypeScript, Vite 6 |
| **Routing** | React Router DOM v7 |
| **State Management** | Zustand (Auth, Chat, Settings, Handoff) |
| **Styling & Design** | Tailwind CSS v3.4, PostCSS, Autoprefixer |
| **Icons** | Lucide React (clean vector icons; no emojis, no stock graphics) |
| **Localization** | i18next, react-i18next |
| **Voice Recognition** | Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) |
| **Voice Synthesis** | Browser `window.speechSynthesis` |
| **Mock Backend** | Async service layer with simulated 400–1200ms network latency |

---

## 4. Folder Structure

```text
src/
  components/
    admin/          # Admin components
    agent/          # Human agent dashboard components
    auth/           # Authentication controls
    chat/           # ChatMessageItem, SourceClausePanel
    claims/         # ClaimCard, ClaimGuidanceDrawer
    common/         # Button, Modal, OtpInput, Toast
    layout/         # Navbar, Footer, AppLayout
    policy/         # PolicyCard, SecondVerificationModal
    voice/          # MicrophoneButton (waveform, transcript)

  data/
    customers.ts    # 8 fictional Indian customer profiles + fallback
    policies.ts     # Fictional Health, Motor, Life, Travel policies
    claims.ts       # Fictional claims with timelines & document checklists
    kb/             # 4 Isolated Knowledge Bases
      health.json   # 10 realistic clauses + Hindi & Kannada translations
      motor.json    # 10 realistic clauses (OD, TP, IDV, Zero Dep, NCB)
      life.json     # 10 realistic clauses (Death, Maturity, Grace, Nominee)
      travel.json   # 10 realistic clauses (Medical abroad, Delay, Lost baggage)

  hooks/
    useSpeechRecognition.ts # Web Speech API recognition hook
    useSpeechSynthesis.ts   # Browser speech synthesis hook

  i18n/
    index.ts        # i18next initialization
    locales/
      en.json       # Complete English dictionary
      hi.json       # Complete Hindi dictionary
      kn.json       # Kannada Beta dictionary

  pages/
    Landing.tsx     # Hero, 3-step workflow, domain cards, trust
    Login.tsx       # Email / Mobile SMS login, role switcher
    Verify.tsx      # 6-digit OTP input with attempt limits & resend
    Home.tsx        # Customer dashboard with policies & claims
    Assistant.tsx   # AI Voice Customer-Care Assistant (Centerpiece)
    Claims.tsx      # Claims listing & filtering
    ClaimDetail.tsx # Claim adjudication timeline & document toggle
    Policies.tsx    # Customer policies & sensitive data locking
    Handoff.tsx     # Live handoff status & automated handover brief
    Agent.tsx       # Human agent portal with live ticket queue
    Admin.tsx       # KB clause inspector & illustrative metrics
    Settings.tsx    # Preferences, voice adapters, language
    NotFound.tsx    # Friendly 404 error page

  services/
    auth.ts         # Simulated OTP generation, expiry, session storage
    customer.ts     # Customer lookups & second identity verification
    policy.ts       # Customer policy retrieval & masking
    claims.ts       # Claim queries, document toggling, intake
    rag.ts          # Isolated RAG retrieval, fuzzy scoring, guardrails
    voice.ts        # Voice engine adapters & speech locales
    handoff.ts      # Escalation sessions & handover brief generation
    agent.ts        # Agent queue actions & case notes
    admin.ts        # Knowledge base summaries & evaluation metrics

  store/
    authStore.ts    # Authentication & second verification state
    chatStore.ts    # Per-product chat history, active clause, audio state
    settingsStore.ts# Language & spoken replies toggle
    handoffStore.ts # Active customer handoff session

  styles/
    tokens.css      # Design tokens & reduced motion configuration
    index.css       # Tailwind directives & typography

  types/
    index.ts        # Comprehensive TypeScript interface definitions
  utils/
    formatters.ts   # Product tags, badges, color palettes
    mockLatency.ts  # Async delay simulator (400-1200ms)
    validation.ts   # Email and Indian mobile validation
  App.tsx           # Route mapping & RBAC protection
  main.tsx          # Application entry point
```

---

## 5. Application Routes & Access Control

| Route | Page | Access Level | Description |
|---|---|---|---|
| `/` | `Landing.tsx` | Public | Hero, How it works, 4 Insurance domains, Trust section |
| `/login` | `Login.tsx` | Public | Email / Mobile SMS login with demo persona selector |
| `/verify` | `Verify.tsx` | Public | 6-digit OTP input, attempt countdown, demo code toast |
| `/home` | `Home.tsx` | Customer | Customer dashboard, policies, active claims |
| `/assistant/:type` | `Assistant.tsx` | Customer | AI Voice Assistant (`health`, `motor`, `life`, `travel`) |
| `/claims` | `Claims.tsx` | Customer | Filterable list of claims by status and product |
| `/claims/:id` | `ClaimDetail.tsx` | Customer | Claim adjudication timeline, interactive voucher toggle |
| `/policies` | `Policies.tsx` | Customer | All customer policies with masked sensitive data |
| `/handoff/:sessionId` | `Handoff.tsx` | Customer | Live handoff status with automated handover brief |
| `/agent` | `Agent.tsx` | Agent / Admin | Support representative queue, ticket actions, notes |
| `/admin` | `Admin.tsx` | Admin | Knowledge base clause inspector and evaluation metrics |
| `/settings` | `Settings.tsx` | Customer | Preferences, language selector, voice engine adapters |
| `*` | `NotFound.tsx` | Public | Friendly 404 page |

---

## 6. Demonstration Persona Profiles

Eight realistic Indian customer profiles are pre-seeded in `src/data/customers.ts`:

| Name | Customer ID | Email | Mobile (+91) | DOB | Active Policies |
|---|---|---|---|---|---|
| **Aarav Sharma** (Primary Demo) | `CUST-1001` | `aarav.sharma@example.com` | `9876543210` | `1988-06-15` | Health (`POL-HLT-2024-8841`), Motor (`POL-MTR-2023-4102`) |
| **Priya Nair** | `CUST-1002` | `priya.nair@example.com` | `9823456781` | `1992-11-24` | Life (`POL-LIF-2022-7719`), Health (`POL-HLT-2023-1190`) |
| **Vikram Sengupta** | `CUST-1003` | `vikram.s@example.com` | `9910234567` | `1982-04-10` | Motor (`POL-MTR-2024-5510`), Travel (`POL-TRV-2024-2091`) |
| **Ananya Deshmukh** | `CUST-1004` | `ananya.d@example.com` | `9765432109` | `1995-08-30` | Health (`POL-HLT-2024-9921`), Travel (`POL-TRV-2024-7703`) |
| **Rajesh Kulkarni** | `CUST-1005` | `rajesh.k@example.com` | `9845012345` | `1975-01-18` | Life (`POL-LIF-2020-3301`), Motor (`POL-MTR-2023-8821`) |
| **Meera Patel** | `CUST-1006` | `meera.patel@example.com` | `9901122334` | `1989-09-05` | Health (`POL-HLT-2023-6620`), Life (`POL-LIF-2023-9941`) |
| **Rohan Varma** | `CUST-1007` | `rohan.varma@example.com` | `9123456789` | `1994-03-22` | Travel (`POL-TRV-2024-1109`) |
| **Sunita Sundaram** | `CUST-1008` | `sunita.s@example.com` | `9444012345` | `1968-12-08` | Health (`POL-HLT-2022-4411`), Life (`POL-LIF-2021-5509`) |

*Unregistered emails or numbers automatically resolve to the default customer persona `Aditi Rao` (`CUST-DEMO-01`).*

---

## 7. Mock Authentication & Demo OTP Flow

1. On `/login`, enter an email or a 10-digit Indian mobile number.
2. Select your desired persona: **Customer**, **Support Agent**, or **Admin**.
3. Click **"Send Verification Code"**.
4. The simulated OTP service creates a 6-digit code with a 2-minute expiration and max 3 attempts.
5. An on-screen **Demo Mode Toast** immediately presents your code (e.g. `123456`).
6. On `/verify`, enter the 6 digits or click the **`[Demo auto-fill]`** helper.
7. Upon successful verification, you are navigated to `/home` (or `/agent` / `/admin` if those personas were chosen).

---

## 8. Step-by-Step Presentation Demonstration Walkthrough

Follow this exact six-step script to showcase the complete customer journey:

```text
Log in → Health AI → Grounded hospitalisation query → Second verification → Guided claim → Human handoff → Agent accepts ticket
```

### Step 1: Log in as Demo Customer
1. Navigate to `/login`.
2. Keep the prefilled email `aarav.sharma@example.com` (Customer role).
3. Click **"Send Verification Code"**.
4. On `/verify`, enter the 6-digit code shown in the demo toast (or universal demo code `123456`).
5. Arrive at `/home` showing Aarav Sharma's dashboard with his active Health and Motor policies.

### Step 2: Select Health Insurance Assistant
1. On `/home`, click on **"Health Assistant"** (or click *"Speak with Health AI"*).
2. The route transitions to `/assistant/health`. Notice the isolated Knowledge Base indicator in the header.

### Step 3: Ask the Core Policy Question
1. Type or speak:  
   **"Does my policy cover hospitalisation?"**
2. Click **Send** or tap the microphone.
3. Observe the response: The assistant quotes *InsuraHealth Prime Shield*, confirming that medically necessary expenses exceeding 24 hours are covered, including room rent, ICU, doctor fees, and surgeries.

### Step 4: Show the Grounded Source Clause
1. Look at the right sidebar under **"Verified Policy Source Clause"**.
2. Point out:
   - **Title:** *In-Patient Hospitalisation Expenses*
   - **Section:** *Section 2: In-Patient Hospitalisation*
   - **Clause Number:** `2.1`
   - **Page Number:** `Page 14`
   - **Confidence Score:** `98% Confidence`
   - The verbatim quoted policy text.
3. *(Bonus)* Test guardrails:
   - Ask: *"What is the IDV of my car?"* → Assistant politely warns this belongs to Motor Insurance and displays a 1-click button to switch to the Motor Assistant.
   - Ask: *"Can I insure my pet dragon?"* → Assistant refuses to invent coverage, cites low retrieval confidence, and offers human support.

### Step 5: Complete Second Identity Verification & Check Private Claim Status
1. In the chat, type: **"What is my claim status?"**
2. The assistant alerts you that private claim records require identity confirmation and opens the **Second Verification Modal**.
3. Click the clickable demo hint to auto-fill:
   - **Policy Number:** `POL-HLT-2024-8841`
   - **Date of Birth:** `1988-06-15`
4. Click **"Verify & Unlock"**.
5. The assistant now reveals your live claim: `#CLM-2024-9102` for appendectomy hospitalisation at Apollo Hospital, Bengaluru (*Under Review*, estimated ₹1,24,500).

### Step 6: Start Guided Claim Guidance & Transfer to Human Representative
1. In the chat, type: **"I want to start a claim"** (or click *"Start Guided Claim Assistant"*).
2. Complete the 4-step interactive guidance drawer:
   - Step 1: Enter *"Laparoscopic appendectomy surgery"*.
   - Step 2: Confirm incident date.
   - Step 3: Check off available documents (*Hospital Discharge Summary*, *Final Consolidated Bill*).
   - Step 4: Review guidance summary and finish.
3. Now, click **"Transfer to Human Support"** in the sidebar.
4. Arrive at `/handoff/:sessionId`. Review the **Automated Handover Brief** containing customer ID, questions asked, and referenced clauses.
5. Click **"Open Agent Portal"** to jump to `/agent`.
6. On `/agent`, find ticket `HND-...` at the top of the queue. Click **"Accept & Mark In Progress"**.
7. In the *Internal Representative Notes* input, type *"Contacted Apollo TPA coordinator - pre-auth confirmed"* and click **Add**. The note appends in real time.

---

## 9. Voice Architecture & Future API Integration

The application is structured to run client-side without paid third-party API keys while providing clean service adapters for future cloud voice orchestration:

```text
Browser Client (SpeechRecognition / SpeechSynthesis)
               │
               ▼
   src/services/voice.ts (Voice Provider Adapters)
     ├── Web Speech API     [Active Browser Native]
     ├── Vapi Adapter       [Planned Voice-Agent Orchestrator]
     ├── Twilio Adapter     [Planned Inbound/Outbound Telephony]
     └── ElevenLabs Adapter [Planned Neural Voice Generation]
```

### Transitioning to Production APIs

1. **Vapi (Voice-Agent Orchestration):**
   - Replace the browser `useSpeechRecognition` hook with the `@vapi-ai/web` SDK.
   - Route audio streams over WebRTC directly to the Vapi assistant, configuring our `src/services/rag.ts` endpoint as a custom Vapi server function (tool call).
2. **Twilio (Telephony & PSTN):**
   - Direct incoming phone calls from a Twilio phone number to a Twilio Media Stream WebSocket.
   - Pass the audio stream to the Vapi pipeline for telephony customer support.
3. **ElevenLabs (Neural Voice Synthesis):**
   - Replace `speechSynthesis` in `src/services/voice.ts` with streaming audio playback from the ElevenLabs `/v1/text-to-speech/{voice_id}/stream` endpoint using low-latency multilingual models (e.g. `eleven_multilingual_v2`).
4. **Vector Database & Embeddings:**
   - The `answer()` interface in `src/services/rag.ts` is fully asynchronous.
   - Replace the in-memory fuzzy scorer with a vector database query (Pinecone / pgvector / Qdrant) and an LLM API (Gemini 1.5 Pro / Flash) with strict prompt grounding.

---

## 10. How to Run Locally

### Prerequisites
- Node.js `v18+` or `v20+` (tested on Node v22)
- npm `v9+` or `v10+`

### Installation
```bash
# Clone the repository
git clone https://github.com/Zeba21/INSURACARE-AI.git
cd INSURACARE-AI

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

The application will be live at `http://localhost:5173/`.

### Production Build
```bash
# Compile TypeScript and generate optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 11. Security Considerations

- **Two-Factor Access Guardrails:** Private customer policies and claim settlement amounts are never exposed to the client until second verification (Policy # + DOB) passes.
- **Enumeration Prevention:** The second verification function does not reveal whether a policy number exists or belongs to another user.
- **Client Session Isolation:** Authentication sessions and verification tokens are scoped to `sessionStorage` and cleared upon logout.
- **No Client Secrets:** No production secrets or paid API keys are bundled into the client build.

---

## 12. Known Prototype Limitations

- **Speech Recognition Browser Support:** The Web Speech API is supported natively in Chromium-based browsers (Google Chrome, Microsoft Edge, Brave, Opera). Safari and Firefox have limited or non-standard support for continuous speech recognition; for these browsers, text chat serves as the full alternative.
- **Simulated Latency:** Network requests simulate 400–1200ms of latency using `setTimeout` to mimic realistic server and LLM generation delays.
- **In-Memory Modifications:** Newly submitted guided claims and ticket notes are saved in client storage (`localStorage`/`sessionStorage`) and will reset if browser storage is cleared.
