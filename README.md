# Anvil ⚒️ — The Strategic Command Center for Founders

Anvil is a professional, document-first startup idea validation platform designed to transform raw ideas into battle-hardened business strategies. Inspired by the Notion aesthetic and powered by **Gemini 3 Flash**, Anvil forces founders to confront the hardest questions about their market, business model, and personal fit.

![Anvil Banner](https://via.placeholder.com/1200x600/191919/F97316?text=ANVIL+—+STRATEGIC+WORKSPACE)

---

## 🚀 The Concept: "Friction as a Feature"

Unlike traditional form-based validators, Anvil is a **high-friction workspace**. It rejects vague answers and demands specificity. By enforcing minimum character counts and using AI to evaluate the "signal" in your responses, Anvil ensures that only ideas with substance survive the validation rounds.

### Key Features

*   **🏢 Notion-Style Workspace**: A dark-mode, document-first interface that feels like a professional strategy lab, not a website.
*   **🧠 Dynamic AI Interrogation**: Using Gemini 3 Flash, Anvil analyzes your specific sector to generate brutal, industry-specific validation questions for every round.
*   **📊 Strategic Roadmap v2**: Generates a 90-day action plan featuring:
    *   **Mermaid.js Flowcharts**: Visual "Path to Traction" diagrams.
    *   **Market Intelligence**: Competitor counter-strategies and unexploited market gaps.
    *   **Content Playbooks**: Core narratives and campaign strategies.
*   **📔 Mini-Notion Workspace**: A block-based scratchpad where founders can write plans, track tasks, and use **AI Sparkles** to expand rough thoughts into structured plans.
*   **⚔️ The Arena**: A community hub where validated ideas are published, upvoted, and "challenged" by other founders to uncover hidden assumptions.
*   **📱 Full Responsiveness**: A fluid UI that scales from a professional desktop hub to a sleek mobile drawer-based experience.

---

## 🛠 Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Intelligence**: [Google Gemini 3 Flash](https://deepmind.google/technologies/gemini/)
*   **Database**: [Firebase Firestore](https://firebase.google.com/docs/firestore)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom Notion Theme)
*   **Diagrams**: [Mermaid.js](https://mermaid.js.org/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 🏁 Getting Started

### 1. Prerequisites
- Node.js 18+ 
- A Google AI Studio API Key (for Gemini)
- A Firebase Project

### 2. Environment Variables
Create a `.env.local` file in the root directory:

```env
# Gemini API
GEMINI_API_KEY=your_gemini_api_key

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 3. Installation
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

---

## 📂 Architecture

```text
anvil/
├── app/                  # Next.js App Router
│   ├── api/              # AI Evaluation & Generation Routes
│   ├── arena/            # Community Dashboard
│   ├── validate/         # The Core Validation Workspace
│   ├── roadmap/          # Persistent Strategy Home
│   └── search/inbox/     # Workspace Utilities
├── components/           # UI Components (Sidebar, QuestionBlock, etc.)
├── lib/                  # Shared logic (Gemini, Firebase config)
├── firestore.rules       # Database security rules
└── tailwind.config.ts    # Custom Notion-style design system
```

---

## 🔐 Security

Anvil implements public-create, public-read security rules for a frictionless hackathon experience, with strict field-level restrictions to prevent unauthorized modifications to published ideas.

See [firestore.rules](firestore.rules) for details.

---

## 📜 Roadmap & Future Features

- [ ] **PDF Export**: Generate high-fidelity strategy decks from the roadmap.
- [ ] **Collaborative Mode**: Real-time multi-founder editing in the workspace.
- [ ] **Venture Score**: A data-backed readiness score for VC-track startups.
- [ ] **Custom Block Types**: Financial modeling and unit economics blocks for the Mini-Notion workspace.

---

## ⚖️ License

Built with ❤️ at the **Hacker Den · Friction Hackathon**. Licensed under the MIT License.
"# Anvil" 
