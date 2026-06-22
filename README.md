# InterviewCraft 🎯

A modern, browser-based mock interview practice tool built with vanilla HTML, CSS, and JavaScript. Practice HR and technical interview questions across multiple categories and difficulty levels — no sign-up, no backend, entirely client-side.

---

## ✨ Features

- **200+ curated questions** across 5 categories and 3 difficulty levels
- **Per-question timer** (60 seconds) with visual warning states
- **Session persistence** — resume an in-progress interview after closing the tab
- **Instant results review** with keyword matching, suggested answers, and a performance meter
- **Dark / Light theme** toggle, saved to localStorage
- **Keyboard shortcuts** — navigate questions with arrow keys or `n` / `p` / `s`
- **Fully responsive** — works on desktop and mobile
- **No dependencies** — zero npm packages, zero build step

---

## 📂 Project Structure

```
InterviewCraft/
├── index.html          # Home / landing page
├── configure.html      # Interview configuration (category, difficulty, count)
├── question.html       # Interview screen + results screen
├── style.css           # All styles (dark/light theme, components, animations)
├── vercel.json         # Vercel static hosting config
└── pages/
    ├── home/
    │   └── shared.js       # Theme toggle, toast notifications, shared utilities
    ├── configure/
    │   └── configure.js    # Form validation, config save, redirect logic
    └── question/
        ├── questions.js    # Question bank (HR, HTML, CSS, JavaScript, SQL)
        └── interview.js    # Interview engine, timer, session, results logic
```

---

## 🗂️ Question Categories

| Category | Topics |
|---|---|
| 🧑‍💼 **HR** | Behavioural, soft skills, situational questions |
| 🌐 **HTML** | Markup, semantics, accessibility, performance |
| 🎨 **CSS** | Layouts, animations, specificity, modern CSS |
| ⚡ **JavaScript** | Language core, async, DOM, patterns |
| 🗄️ **SQL** | Queries, joins, aggregation, optimization |

Each category has **Easy**, **Medium**, and **Hard** tiers with 16 questions each.

---

## 🎮 How It Works

1. **Home** (`index.html`) — landing page with project stats and a *Start Interview* button.
2. **Configure** (`configure.html`) — choose a category, difficulty, and number of questions (5 / 10 / 15). Config is saved to `localStorage`.
3. **Interview** (`question.html`) — answer questions one by one within a 60-second timer. Answers auto-save to `localStorage` so you can resume if you close the tab.
4. **Results** — after finishing, see a summary (answered, skipped, completion %, total time) and a full review of every question with your answer, the suggested answer, and keyword highlights.

---

## 🚀 Getting Started

No build step required — just open `index.html` in any modern browser.

```bash
# Clone the repo
git clone https://github.com/your-username/InterviewCraft.git

# Open locally
cd InterviewCraft
start index.html      # Windows
open index.html       # macOS
```

Or serve with any static file server:

```bash
npx serve .
# Then visit http://localhost:3000
```

---

## ☁️ Deployment

The project is pre-configured for **Vercel** static hosting via `vercel.json`.

```bash
# Install Vercel CLI (once)
npm i -g vercel

# Deploy
vercel
```

Any static host works: GitHub Pages, Netlify, Cloudflare Pages, etc.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `→` or `n` | Next question |
| `←` or `p` | Previous question |
| `s` | Skip current question |

> Shortcuts are disabled when the answer textarea is focused.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic elements, ARIA) |
| Styling | Vanilla CSS (custom properties, Flexbox, Grid, animations) |
| Logic | Vanilla JavaScript (ES6+, no frameworks) |
| Fonts | [Inter](https://fonts.google.com/specimen/Inter) + [Poppins](https://fonts.google.com/specimen/Poppins) via Google Fonts |
| Hosting | Vercel (static) |

---

## 👤 Author

**Shubham Medda**
📧 [meddashubham00023@gmail.com](mailto:meddashubham00023@gmail.com)
🌐 [Digital Heroes Co](https://digitalheroesco.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
