BhumiRakshak AI is a land rights assistant built for tribal communities in Jharkhand.

It helps villagers understand their legal rights under two Indian laws — the CNT Act (Chotanagpur Tenancy Act, 1908) and the SPT Act (Santhal Parganas Tenancy Act, 1949) — in simple, plain language, available in both English and Hindi.

The app is powered by Sarvam AI, India's sovereign large language model built specifically for Indian languages and contexts.

---

### Demo

[Watch the demo video](https://github.com/manishehehe/BhumiRakshak-AI/releases/tag/v1.0.0) — 1 min 24 sec

The demo shows:
- Switching between English and Hindi — every part of the interface translates instantly
- Asking land rights questions in the AI chat and getting section-specific answers from the CNT and SPT Acts
- Clicking "Ask AI about this →" from the Know Your Rights section and getting an accurate, grounded response
- The Legal Aid, Reference Documents, and Help panels

---

### Why This Exists

Jharkhand is one of the most culturally rich states in India. It is home to some of the country's oldest tribal communities — the Munda, Oraon, Ho, Santhal, and many others — each with deep roots in the land they have lived on for generations.

But that land is under constant pressure. Land grabbing, illegal transfers, forced evictions, and misleading agreements exploit the fact that most villagers have no way to access legal knowledge. The laws that are supposed to protect them — the CNT Act and the SPT Act — exist, but they are written in legal language that is difficult to understand even for educated readers.

BhumiRakshak AI was built to close that gap. Instead of a villager having to travel to a city lawyer or government office, they can ask a question in Hindi and get a clear, accurate answer in seconds — grounded in the actual provisions of Indian land law.

The name means Earth Protector in Hindi.

---

### What This Project Does

BhumiRakshak AI helps tribal community members understand their land rights without needing a lawyer.

It can answer questions such as:

- Can I sell my land to someone outside my community?
- What happens if my land was transferred without my permission?
- How do I reclaim land that was taken illegally?
- Who do I contact if someone is trying to evict me?
- What is the difference between the CNT Act and the SPT Act?

Beyond the chat interface, the app also includes:

- Know Your Rights — a browsable reference guide explaining key CNT and SPT Act protections in plain language
- Reference Documents — short summaries of each Act with an option to ask the AI to explain them further
- Legal Aid Near You — contact details for real legal aid offices and the NALSA free helpline
- Help — step-by-step instructions on how to use the app, helpline numbers, and FAQs
- Full Hindi and English support — every part of the interface switches language with a single toggle

---

### Who This Is For

This project is useful for:

- tribal community members in Jharkhand who want to understand their land rights
- NGOs and legal aid workers who want a simple tool to share with rural communities
- developers and researchers interested in AI for social good, legal tech, or Indian language AI
- anyone curious about how Sarvam AI works in a real-world application

---

### Quick Start

If you want the shortest path to running the app on your laptop:

1. Get a Sarvam AI API key from https://dashboard.sarvam.ai
2. Install Python 3, Node.js, and npm.
3. Open two terminal windows.
4. Create a `.env` file in the project root from the example:

```bash
cp .env.example .env
```

Add your Sarvam API key to the `.env` file.

5. In the first terminal, run the backend:

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

6. In the second terminal, run the frontend:

```bash
cd frontend
npm install
npm run dev
```

7. Open `http://localhost:5173` in your browser.

---

### Motivation

Most AI legal tools are built for English speakers with reliable internet access in urban areas. BhumiRakshak AI is built for the opposite situation — someone in a rural part of Jharkhand who speaks Hindi or a tribal language, has limited legal literacy, and is facing a real threat to their land.

The CNT Act (1908) and the SPT Act (1949) together protect millions of tribal people across Jharkhand from land alienation. These laws have strong provisions — but they only help people who know they exist and understand what they say.

The core idea behind this project is that AI should make legal knowledge accessible, not gatekeep it.

Using Sarvam AI's `sarvam-m` model — a model trained specifically for Indian languages and contexts — the app grounds its answers in actual legal provisions and explains them in Hindi without losing accuracy or fluency.

---

### Key Features

- Conversational AI chat grounded in CNT Act and SPT Act legal text
- Full Hindi and English interface — every string in the app translates with one toggle
- Know Your Rights reference guide — CNT and SPT Act provisions explained in plain language
- Legal aid contacts — real office addresses, phone numbers, and a link to NALSA's 15100 helpline
- Reference documents — summaries of both Acts with AI-assisted explanation
- Prompt chips — suggested questions to help users get started
- Clean single-page interface — no login required, no data stored

---

### Architecture

BhumiRakshak AI is a full-stack application with a Django backend and a React frontend.

**Frontend**

React powers the entire user interface including:

- Language toggle (English / Hindi)
- Chat interface with message history and typing indicator
- Know Your Rights browsable card grid
- Resource and Support side panel
- Help section with helplines, FAQs, and usage tips

**Backend**

Django serves as the API and AI orchestration layer. It handles:

- Receiving chat messages from the frontend
- Building context-enriched prompts that include key CNT and SPT Act provisions
- Routing requests to the Sarvam AI model
- Returning plain-language responses

**AI Layer**

BhumiRakshak AI uses Sarvam AI's `sarvam-m` model via the official Sarvam Python SDK.

Instead of relying on a generic model with no grounding, the backend injects the actual legal provisions of both Acts into the system prompt. This includes specific sections — Section 46 (transfer restrictions), Section 48 (land reclaim), Section 71A (government resumption), SPT Section 20 (absolute ban), SPT Section 23 (mortgage ban) — along with practical guidance on which offices to approach and what documents are needed.

This approach gives accurate, section-specific answers without requiring a full RAG pipeline.

**i18n Layer**

The frontend uses a lightweight custom i18n system — a single `translations.ts` file with a `t(language)` helper function. No external library is needed for two languages. Every UI string, tooltip, helpline entry, FAQ, and prompt chip has both English and Hindi variants.

---

### Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend | Django 6, Django REST Framework, django-cors-headers |
| AI | Sarvam AI (sarvam-m model), Sarvam Python SDK |
| Language support | English, Hindi (Devanagari) |
| Environment | python-dotenv |

---

### Repository Structure

```
BhumiRakshak-AI/
├── backend/                    # Django backend
│   ├── chat/
│   │   ├── services/
│   │   │   └── ai_service.py   # Sarvam AI integration and system prompt
│   │   ├── views.py            # API endpoint
│   │   └── urls.py
│   ├── settings.py
│   ├── manage.py
│   └── requirements.txt
└── frontend/                   # React frontend
    └── src/
        ├── App.tsx                        # Root layout and state management
        ├── LandRightsChatSection.tsx      # Main chat interface
        ├── KnowYourRightsSection.tsx      # Rights reference guide
        ├── HelpSection.tsx                # Help, helplines, FAQs
        ├── LanguageNavigationSection.tsx  # Sidebar with language toggle and nav
        ├── ResourceAndSupportSection.tsx  # Side panel with legal aid and docs
        ├── components/
        │   ├── Logo.tsx                   # BhumiRakshak AI logo (SVG)
        │   ├── chat/                      # ChatBubble, ChatComposer, PromptChip
        │   ├── panels/                    # LegalAidCard, ReferenceCard, HelpCard
        │   └── sidebar/                   # NavIcon
        ├── data/
        │   └── content.ts                 # CNT/SPT rights cards and legal aid data
        ├── i18n/
        │   └── translations.ts            # English and Hindi UI strings
        ├── services/
        │   └── chatApi.ts                 # Frontend API client
        └── types/
            └── ui.ts                      # TypeScript types
```

---

### Local Setup

**Before you start**

You need these installed on your machine:

- Python 3.10 or later
- Node.js 18 or later
- npm (comes with Node.js)
- A Sarvam AI API key — get one at https://dashboard.sarvam.ai
- A web browser

**1. Clone the repository**

```bash
git clone https://github.com/manishehehe/BhumiRakshak-AI.git
cd BhumiRakshak-AI
```

**2. Set up environment variables**

```bash
cp .env.example .env
```

Open `.env` and add your Sarvam API key:

```env
SARVAM_API_KEY=your_key_here
SARVAM_MODEL=sarvam-m
DJANGO_SECRET_KEY=any-random-string-for-local-dev
```

**3. Set up the backend**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate       # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The backend runs at `http://127.0.0.1:8000`.

**4. Set up the frontend**

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

**5. Open the app**

Go to `http://localhost:5173` in your browser.

---

### System Workflow

```
User question (English or Hindi)
↓
React frontend
↓
Django API endpoint
↓
System prompt with CNT / SPT Act legal provisions injected
↓
Sarvam AI (sarvam-m model)
↓
Plain-language answer in the user's chosen language
↓
Chat interface
```

---

### Example Questions

```
Can I sell my land to someone who is not from my community?
```

```
What is Section 46 of the CNT Act?
```

```
How do I reclaim land that was taken from my family without permission?
```

```
क्या मैं अपनी जमीन गैर-आदिवासी को बेच सकता हूँ?
```

```
SPT Act किन जिलों में लागू होता है?
```

```
जमीन वापस पाने के लिए किस कार्यालय में जाना होगा?
```

---

### Why Sarvam AI

Sarvam AI is India's sovereign AI company, building large language models specifically for Indian languages, contexts, and use cases. Unlike general-purpose models trained primarily on English and Western data, Sarvam's models are designed to work well in Hindi and other Indian languages — which matters deeply for a project like this.

BhumiRakshak AI uses the `sarvam-m` model. It can receive questions in Hindi or English, process them with legal context embedded in the prompt, and respond accurately in the same language. For a community where Hindi is the primary language of communication, this is not a feature — it is a requirement.

---

### Future Upgrades

This is a prototype. There is a clear roadmap of improvements that would make it significantly more capable.

**RAG pipeline** — Instead of embedding legal text in the system prompt, build a proper retrieval-augmented generation pipeline. Load the full CNT and SPT Acts as PDFs, chunk and embed them, and retrieve only the relevant sections at query time. This would support far more detailed and precise answers across the entirety of both Acts.

**Voice input and output** — Many tribal community members may be more comfortable speaking than typing. Integrating Sarvam AI's speech-to-text and text-to-speech APIs would make the app fully voice-accessible in Hindi and potentially tribal languages.

**Additional language support** — Beyond Hindi and English, adding support for tribal languages such as Santali, Mundari, Ho, and Kurux would reach communities that do not communicate primarily in Hindi. Sarvam AI's multilingual capabilities make this a realistic next step.

**Offline mode** — In areas with unreliable internet, a lightweight offline version — using a smaller quantized model running locally — would let the app work without a connection.

**Case tracker** — Let users describe their specific situation (for example, "my land was transferred in 2018 without my knowledge") and get a step-by-step action plan including which offices to visit, what documents to bring, and what to say.

**Document reader** — Allow users to photograph or upload a land document such as a jamabandi, khatiyan, or sale deed, and ask questions about it. The AI would parse the document and explain what it means in plain language.

**District-specific guidance** — Different districts in Jharkhand have different local officers, court locations, and DLSA contacts. A district selector would give hyper-local guidance including actual office addresses and phone numbers for the user's specific area.

**Integration with Jharbhoomi** — Connect to Jharkhand's official land record portal so users can check their own land records directly from the app without navigating a separate government website.

---

### Prototype Note

This repository is a working prototype prepared for public sharing. The `.env` file, local databases, virtual environments, and machine-specific configuration files are intentionally excluded. Clone the repo, follow the setup steps above, and add your own Sarvam API key to run it locally.

---

### Acknowledgements

Built with Sarvam AI — India's sovereign AI.

The CNT Act (1908) and SPT Act (1949) are public domain legal documents of the Government of India and the Government of Jharkhand.
