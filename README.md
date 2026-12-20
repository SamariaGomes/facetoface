# FaceToFace — Accessible Mobile-First Translator

**FaceToFace** is a mobile-first web application I built for the **Plus Mobile Hackathon** to help break down language and accessibility barriers in real-life, face-to-face conversations. Designed with a clean **cyan, white, and pink** interface and full **Light / Dark mode** support, my app combines real-time voice and text translation, an optional 180° split view, simplified animated sign-language guidance, and a personal emergency phrase deck.

---

## Features

- **Real-Time Translator (`Tradutor`)**
  - Voice input (**Web Speech API**) and text translation powered by the **MyMemory Translation API**.
  - Text-to-speech playback for both source and target languages.
  - Optional **180° rotation** so two people sitting across a table can read simultaneously.
  - Automatic language swap when the same language is selected on both sides.
- **Phrase to Signs (`Frase`)**
  - Real-time parsing as you type: recognized phrases and keywords trigger my animated 2D avatar (`SignAvatar`), including interrogative brow cues for questions.
  - Unknown words automatically switch to the manual fingerspelling view (`HandSign`).
  - Supports drop-in high-fidelity alphabet images in `public/alphabet/{A-Z}.png` with automatic SVG fallback.
- **Quick Sign Cards (`Sinais`)**
  - Filterable visual flashcards by context (Greetings, Emergency, Health, Food, Transport).
  - Fullscreen display mode with bilingual audio playback (EN / PT).
- **Saved Deck (`Salvos`)**
  - Save translated phrases directly from the Translator or create custom emergency cards.
  - Persisted locally in the browser using `localStorage`.
- **Theme & Accessibility**
  - Toggle between **Light** and **Dark** mode from any tab, with preference saved automatically.
  - High-contrast typography, large touch targets, and clear visual feedback.

> **Transparency Note:** My 2D avatar provides *simplified gestural and postural guidance* for key everyday phrases and is not a full grammatical replacement for Libras or ASL.

---

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS** (v4 with `@custom-variant dark`)
- **Lucide React** (icons)
- **Web Speech API** (Speech Recognition & Speech Synthesis)
- **MyMemory Translation API**
- **localStorage** (client-side persistence)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build