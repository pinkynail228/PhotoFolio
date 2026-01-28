# Visual Index Portfolio (V.02)

Experimental photographer portfolio featuring two distinct browsing experiences: a minimalist "Classic" view (V1) and a brutalist "Horizontal Reel" (V2).

**Live Demo**: [http://91.188.215.191:3000](http://91.188.215.191:3000)

## Features

### V1: The Classic (Main Route `/`)
*   **Dynamic Backgrounds**: Project titles trigger full-screen background changes.
*   **Minimalist Grid**: Clean typography and whitespace.
*   **Cinematic Details**: Parallax scrolling and rhytmic gallery layouts.

### V2: The Brutalist (Experimental `/v2`)
*   **Infinite Reel**: Horizontal scroll canvas with snap-physics.
*   **Kinetic Typography**: Massive marquee text animations (`KineticType.tsx`).
*   **Vertical Stream**: Project layouts as a continuous raw data stream.
*   **Photo Modal**: Instagram-style split view with granular "Like" counters.
*   **Interaction Design**: "Shutter" page transitions and persistent file-system based likes.

---

## Tech Stack
*   **Framework**: Next.js 16 (App Router)
*   **Styling**: Tailwind CSS v4
*   **Font**: Inter Tight + JetBrains Mono
*   **Data**: File-System-as-Database (JSON + Directory Scanning)
*   **Deployment**: Node.js + PM2 (VPS / DigitalOcean / Hetzner)

---

## Content Engine
Projects are stored as **files**, not in a database.
Location: `public/content/projects/[slug]`

**Structure:**
```
/project-folder
  ├── cover.png        # Main thumbnail
  ├── meta.json        # Metadata (title, date, tags, externalImages)
  └── scan_01.jpg      # scanned assets...
```

**`meta.json` Example:**
```json
{
  "title": "Neon Tokyo",
  "date": "2024",
  "category": "Street",
  "description": "Cyberpunk aesthetics in Shinjuku.",
  "externalImages": [
    "https://loremflickr.com/..."
  ]
}
```

---

## Local Development

1.  **Install**:
    ```bash
    npm install
    ```

2.  **Run**:
    ```bash
    npm run dev
    ```
    Open `http://localhost:3000`.

3.  **Build**:
    ```bash
    npm run build
    npm start
    ```

---

## VPS Deployment

This project is optimized for VPS hosting (e.g., Ubuntu).

### 1. Prerequisites (Server)
*   Node.js v20+
*   PM2 (`npm install -g pm2`)
*   Nginx (Reverse proxy to localhost:3000)

### 2. Deployment Script (Manual)
Run this from your local machine to sync code:
```bash
# Sync files (excluding heavy/git folders)
rsync -avz --exclude 'node_modules' --exclude '.next' --exclude '.git' . user@your-ip:~/portfolio-app

# Rebuild on server
ssh user@your-ip "cd ~/portfolio-app && npm install && npm run build && pm2 restart portfolio"
```

### 3. "Like" Persistence
Likes are stored in `data/likes.json`.
*   This file is **ignored** by git (`.gitignore`).
*   It persists on the server as long as the `data/` folder isn't overwritten by a clean install (rsync preserves it).

---

## License
Private. All Rights Reserved.
