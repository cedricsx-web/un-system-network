# 🌐 UN System Network

An interactive mobile-first app to explore **all 96 United Nations bodies and agencies** and how they interconnect — organized by **10 themes** and all **17 Sustainable Development Goals**.

**[→ Live Demo](https://YOUR-USERNAME.github.io/un-system-network/)**

![UN System Network](https://img.shields.io/badge/UN_Agencies-96-0288D1) ![SDGs](https://img.shields.io/badge/SDGs-17-3F7E44) ![Themes](https://img.shields.io/badge/Themes-10-6A1B9A)

---

## Features

- **96 UN bodies** — all organs, funds, programmes, specialized agencies, and secretariat offices
- **17 SDGs** — tap any Goal to see every agency working on it and how they connect
- **10 Themes** — AI & Tech, Climate, Health, Gender, Peace, Food Security, Finance, Cities, Ocean, Biodiversity
- **Visual network** — glowing nodes and arcs show live agency connections
- **Search** — find any agency instantly
- **Full directory** — browse all 96 bodies organized by organ in List view
- **iPhone-optimized** UI — works beautifully on mobile

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- A [GitHub account](https://github.com/)

### Run locally

```bash
git clone https://github.com/YOUR-USERNAME/un-system-network.git
cd un-system-network
npm install
npm run dev
```

Open [http://localhost:5173/un-system-network/](http://localhost:5173/un-system-network/)

---

## Deploy to GitHub Pages (free hosting)

### Step 1 — Create the repository

1. Go to [github.com/new](https://github.com/new)
2. Name it **`un-system-network`** (must match `vite.config.js`)
3. Set it to **Public**
4. Do **not** add README or .gitignore (you already have them)
5. Click **Create repository**

### Step 2 — Push the code

```bash
cd un-system-network
git init
git add .
git commit -m "Initial commit — UN System Network app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/un-system-network.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Click **Save**

### Step 4 — Wait ~2 minutes

GitHub will auto-build and deploy your app. Your live URL will be:

```
https://YOUR-USERNAME.github.io/un-system-network/
```

> **Using a different repo name?** Update `base` in `vite.config.js` to match:
> ```js
> base: '/your-repo-name/',
> ```

---

## Project Structure

```
un-system-network/
├── src/
│   ├── App.jsx          # Main React component (all 96 agencies + network)
│   └── main.jsx         # React entry point
├── .github/
│   └── workflows/
│       └── deploy.yml   # Auto-deploy to GitHub Pages on every push
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## Data Coverage

| Principal Organ | Bodies |
|---|---|
| General Assembly | 32 (Funds, Research, Entities, Related Orgs, IGO Bodies) |
| Security Council | 6 (Subsidiary Organs) |
| ECOSOC | 31 (Specialized Agencies, Regional & Functional Commissions, Bodies) |
| Secretariat | 27 (Departments & Offices) |
| **Total** | **96** |

---

## Built With

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- SVG for the network visualization
- Data sourced from the [UN System Chart](https://www.un.org/en/about-us/un-system) (March 2025)

---

## License

MIT — free to use, adapt, and share.
