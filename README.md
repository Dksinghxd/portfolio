# Cybersecurity Portfolio

A production-ready, advanced cybersecurity-themed portfolio website built with React, Tailwind CSS, and Three.js.

## 🚀 Live Demo
[Insert Live Demo Link Here]

## 🛠 Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, Three.js (@react-three/fiber)
- **Icons**: React Icons
- **Deployment**: GitHub Pages compatible

## 📂 Project Structure
```
portfolio/
├── src/
│   ├── components/   # Reusable UI components
│   ├── sections/     # Page sections (Hero, About, etc.)
│   ├── hooks/        # Custom React hooks
│   ├── assets/       # Static assets (images, PDF)
│   ├── App.jsx       # Main layout
│   └── main.jsx      # Entry point
```

## 🔧 Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

## 📦 Deployment

### GitHub Pages
1. Update `vite.config.js` with your repo name:
   ```js
   base: '/repo-name/',
   ```
2. Build and deploy:
   ```bash
   npm run build
   # Deploy the dist/ folder to gh-pages branch
   ```

## 📜 License
MIT
