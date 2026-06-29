@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --karbala-green: #0D4A2B;
  --karbala-green-light: #1A6B3C;
  --karbala-gold: #C9A84C;
  --karbala-gold-light: #E8D48B;
  --karbala-maroon: #5C1A1A;
  --karbala-cream: #FDF8F0;
  --karbala-dark: #0a0a0a;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: auto; }

html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
.lenis.lenis-stopped { overflow: hidden; }

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: #0a0a0a;
  color: #ffffff;
  overflow-x: hidden;
  cursor: default;
}

h1, h2, h3, h4, h5, h6 { font-family: 'Playfair Display', Georgia, serif; }
.font-amiri { font-family: 'Amiri', serif; }

/* ===== PRELOADER ===== */
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #0a0a0a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity 0.8s ease, visibility 0.8s ease;
}
.preloader.done { opacity: 0; visibility: hidden; pointer-events: none; }
.preloader-logo {
  width: 80px; height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #C9A84C, #E8D48B);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Amiri', serif;
  font-size: 32px; font-weight: 700; color: #0D4A2B;
  animation: preloaderPulse 1.5s ease-in-out infinite;
}
.preloader-text {
  margin-top: 20px;
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  color: #C9A84C;
  letter-spacing: 6px;
  text-transform: uppercase;
  opacity: 0;
  animation: preloaderFade 1.5s ease-in-out 0.3s infinite;
}
.preloader-bar {
  width: 200px; height: 2px;
  background: rgba(201,168,76,0.15);
  margin-top: 24px;
  border-radius: 2px;
  overflow: hidden;
}
.preloader-bar-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #C9A84C, #E8D48B);
  border-radius: 2px;
  animation: preloaderBar 2s ease-in-out forwards;
}
@keyframes preloaderPulse {
  0%,100% { transform: scale(1); box-shadow: 0 0 0 rgba(201,168,76,0); }
  50% { transform: scale(1.05); box-shadow: 0 0 40px rgba(201,168,76,0.3); }
}
@keyframes preloaderFade {
  0%,100% { opacity: 0.3; }
  50% { opacity: 1; }
}
@keyframes preloaderBar {
  0% { width: 0%; }
  100% { width: 100%; }
}

/* ===== CUSTOM CURSOR ===== */
.custom-cursor {
  width: 20px; height: 20px;
  border: 2px solid #C9A84C;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9998;
  transition: transform 0.15s ease, background 0.3s ease, width 0.3s ease, height 0.3s ease;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
}
.custom-cursor.hovering {
  width: 50px; height: 50px;
  background: rgba(201,168,76,0.15);
  border-color: rgba(201,168,76,0.5);
}
.cursor-dot {
  width: 6px; height: 6px;
  background: #C9A84C;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}

/* ===== REVEAL ANIMATIONS ===== */
.reveal-text {
  overflow: hidden;
  display: inline-block;
}
.reveal-text span {
  display: inline-block;
  transform: translateY(120%);
  transition: transform 1s cubic-bezier(0.77, 0, 0.175, 1);
}
.reveal-text.revealed span { transform: translateY(0); }

.char-reveal .char {
  display: inline-block;
  opacity: 0;
  transform: translateY(60px) rotateX(-90deg);
}

.line-reveal {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 1.2s cubic-bezier(0.77, 0, 0.175, 1);
}
.line-reveal.revealed { clip-path: inset(0 0% 0 0); }

.fade-up {
  opacity: 0;
  transform: translateY(80px);
}
.fade-up.revealed {
  opacity: 1;
  transform: translateY(0);
  transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.scale-in {
  opacity: 0;
  transform: scale(0.8);
}
.scale-in.revealed {
  opacity: 1;
  transform: scale(1);
  transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.slide-left {
  opacity: 0;
  transform: translateX(-100px);
}
.slide-left.revealed {
  opacity: 1;
  transform: translateX(0);
  transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.slide-right {
  opacity: 0;
  transform: translateX(100px);
}
.slide-right.revealed {
  opacity: 1;
  transform: translateX(0);
  transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* ===== MAGNETIC BUTTON ===== */
.magnetic-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.magnetic-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #C9A84C, #E8D48B);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.6s cubic-bezier(0.77, 0, 0.175, 1);
  z-index: -1;
}
.magnetic-btn:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}

/* ===== PARALLAX SECTION ===== */
.parallax-section {
  position: relative;
  overflow: hidden;
}
.parallax-bg {
  position: absolute;
  inset: -20%;
  background-size: cover;
  background-position: center;
  will-change: transform;
}

/* ===== 3D TILT CARD ===== */
.tilt-card {
  perspective: 1000px;
  transform-style: preserve-3d;
}
.tilt-card-inner {
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transform-style: preserve-3d;
}
.tilt-card:hover .tilt-card-inner {
  transform: rotateY(-5deg) rotateX(5deg) scale(1.02);
}
.tilt-card-inner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201,168,76,0.1), transparent 60%);
  opacity: 0;
  transition: opacity 0.6s ease;
  border-radius: inherit;
}
.tilt-card:hover .tilt-card-inner::after { opacity: 1; }

/* ===== GLOWING BORDER ===== */
.glow-border {
  position: relative;
  overflow: hidden;
}
.glow-border::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: conic-gradient(from 0deg, transparent, #C9A84C, transparent, #C9A84C, transparent);
  animation: glowRotate 4s linear infinite;
  z-index: -1;
  border-radius: inherit;
}
.glow-border::after {
  content: '';
  position: absolute;
  inset: 2px;
  background: inherit;
  border-radius: inherit;
  z-index: -1;
}
@keyframes glowRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* ===== HORIZONTAL SCROLL ===== */
.horizontal-scroll {
  display: flex;
  flex-wrap: nowrap;
  gap: 30px;
  width: max-content;
}

/* ===== STAGGER GRID ===== */
.stagger-grid > * {
  opacity: 0;
  transform: translateY(60px);
}

/* ===== GRADIENT ANIMATIONS ===== */
.animated-gradient {
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* ===== ISLAMIC PATTERN ===== */
.islamic-pattern {
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L80 40L40 80L0 40Z' fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.08'/%3E%3Cpath d='M40 10L70 40L40 70L10 40Z' fill='none' stroke='%23C9A84C' stroke-width='0.3' opacity='0.05'/%3E%3Ccircle cx='40' cy='40' r='8' fill='none' stroke='%23C9A84C' stroke-width='0.3' opacity='0.05'/%3E%3C/svg%3E");
  background-size: 80px 80px;
}

/* ===== GOLD TEXT ===== */
.gold-text {
  background: linear-gradient(135deg, #C9A84C, #E8D48B, #C9A84C);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: goldShimmer 3s ease-in-out infinite;
}
@keyframes goldShimmer {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

/* ===== MARQUEE ===== */
.marquee {
  overflow: hidden;
  white-space: nowrap;
}
.marquee-inner {
  display: inline-flex;
  animation: marquee 30s linear infinite;
}
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ===== FLOATING PARTICLES ===== */
.particle {
  position: absolute;
  width: 4px; height: 4px;
  background: rgba(201,168,76,0.4);
  border-radius: 50%;
  pointer-events: none;
}

/* ===== COUNTER ANIMATION ===== */
.counter { font-variant-numeric: tabular-nums; }

/* ===== SCROLLBAR ===== */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #0a0a0a; }
::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(201,168,76,0.6); }

/* ===== NOISE TEXTURE OVERLAY ===== */
.noise::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9990;
  opacity: 0.4;
}

/* ===== SECTION TRANSITIONS ===== */
.section-dark { background: #0a0a0a; }
.section-darker { background: #050505; }
.section-green-dark {
  background: linear-gradient(180deg, #0D4A2B, #0a2a18);
}
.section-maroon-dark {
  background: linear-gradient(180deg, #3D0F0F, #1a0808);
}

/* ===== IMAGE REVEAL ===== */
.img-reveal {
  position: relative;
  overflow: hidden;
}
.img-reveal::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #0a0a0a;
  transform-origin: right;
  transition: transform 1.2s cubic-bezier(0.77, 0, 0.175, 1);
}
.img-reveal.revealed::after { transform: scaleX(0); }

/* ===== SPLIT TEXT LINE ===== */
.split-line {
  overflow: hidden;
  display: block;
}
.split-line-inner {
  display: block;
  transform: translateY(105%);
}

/* ===== GLASS MORPHISM ===== */
.glass {
  background: rgba(255,255,255,0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(201,168,76,0.1);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .custom-cursor, .cursor-dot { display: none !important; }
}

/* ===== SELECTION ===== */
::selection {
  background: rgba(201,168,76,0.3);
  color: #fff;
}
