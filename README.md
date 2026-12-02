# Happy Birthday Surprise Website ✨

An interactive, animation-driven birthday surprise experience built with **React, Vite, Tailwind CSS, Framer Motion, GSAP, Lucide React, and Canvas Confetti**—crafted entirely with CSS, SVG illustrations, gradients, typography, and canvas particle effects (zero external photos or image galleries).

## Quick Start (Run Locally)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Easy Customization

All text, messages, candle count, hidden note, and music settings live in one file:
- [`src/config/birthdayConfig.js`](src/config/birthdayConfig.js)

### How to Replace Background Music
By default, clicking **Play Music** plays a built-in dreamy Web Audio crystal music-box rendition of *Happy Birthday* (so there are no broken audio links and zero autoplay before user interaction).

To use your own MP3 song:
1. Create a folder `public/music/` and place your audio file there (for example `public/music/birthday-song.mp3`).
2. Open `src/config/birthdayConfig.js` and set:
   ```js
   customAudioUrl: "/music/birthday-song.mp3",
   ```

## Deploy to Vercel (Share via Public Link)

### Option A: Using Vercel Web Dashboard (Easiest)
1. Push this project folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository (Vercel automatically detects **Vite** with build command `npm run build` and output directory `dist`).
4. Click **Deploy** and copy the generated public `.vercel.app` link to share with your sister!

### Option B: Using Vercel CLI
```bash
npm install -g vercel
npm run build
vercel --prod
```
