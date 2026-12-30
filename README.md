# 🔬 ScienceLab 3D

<div align="center">

**The world's most interactive 3D science learning platform — free, open-source, and browser-based.**

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.22118690.svg)](https://doi.org/10.5281/zenodo.22118690)
[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-science--lab--3d.vercel.app-4f8fff?style=for-the-badge)](https://science-lab-3d.vercel.app)
[![GitHub Stars](https://img.shields.io/github/stars/rudra496/sciencelab3d?style=for-the-badge&color=yellow)](https://github.com/rudra496/sciencelab3d/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/rudra496/sciencelab3d?style=for-the-badge&color=blue)](https://github.com/rudra496/sciencelab3d/forks)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

</div>

---

## 🌐 Live Website

**Live Demo: [https://sciencelab-two.vercel.app](https://sciencelab-two.vercel.app)**

Experience the fully deployed **interactive 3D science lab** — featuring virtual science experiments for Physics, Chemistry, Biology, and Mathematics, accessible instantly in your browser on any device.

---

## 📱 Android App (100% Offline)

**Download: [ScienceLab3D-v1.2.0.apk](https://github.com/rudra496/sciencelab3d/releases/latest) — v1.2.0, ~6 MB, Android 7.0+**

The complete lab as a native Android app via Capacitor. **All 40 experiments + their detail guides are bundled inside the APK** — every simulation runs fully offline with zero internet connection and no sign-ups.

- Install: download the APK on your phone and open it (allow "install from this source" if asked)
- Signed release build (`com.rudrasarker.sciencelab3d`), minSdk 24, targetSdk 36
- A debug build is also attached to the release for developers

---

## 🖥️ Desktop App (Offline — Windows, macOS & Linux)

**Install: [ScienceLab 3D on the Extella Store](https://os.extella.ai/listing/8c7018a3-5cb4-4a2d-add3-360a5a2bb363) — Free**

The complete lab is also published as a **desktop application** on the [Extella Store](https://extella.dev) — open-source apps that open in a window with **no terminal, no Docker and no internet required**. Built from this repository; the whole app ships as a local bundle, so all **40 experiments and their theory guides run 100% offline** on your PC.

- Free, one-click install from the store (Extella desktop app for Windows, macOS & Linux)
- Zero runtime network access — the 3D label font and environment lighting are bundled
- MIT license and attribution travel inside the package

---


## 🌟 What is ScienceLab 3D?

**ScienceLab 3D** is a fully interactive, browser-based 3D science simulation platform covering **Physics**, **Chemistry**, **Biology**, and **Mathematics**. With **40+ experiments**, real-time controls, and stunning 3D visualizations powered by Three.js, it makes learning science intuitive, engaging, and fun — no downloads, no accounts required.

> 🎯 **Perfect for** students, teachers, self-learners, and anyone curious about science!

---

## ✨ Features

- 🔬 **40+ Interactive Experiments** across 4 scientific disciplines
- 🎛️ **Real-Time Controls** — adjust variables and see instant visual feedback
- 🌐 **3D Visualizations** powered by Three.js and React Three Fiber
- 📱 **Fully Responsive** — works on desktop, tablet, and mobile
- ⚡ **Blazing Fast** — built with Next.js 15 and React 19
- 🌙 **Dark/Light Mode** — eye-friendly themes
- ⭐ **Favorites** — bookmark your preferred experiments
- 🔍 **Smart Search** — find experiments by name, topic, or subject
- 🆓 **Completely Free** — open source and always will be

---

## 🧪 Experiments Library

### ⚛️ Physics (10 experiments)
| Experiment | Difficulty |
|------------|-----------|
| Simple Pendulum | Beginner |
| Projectile Motion | Beginner |
| Wave Interference | Intermediate |
| Electromagnetic Field | Intermediate |
| Gravitational Orbits | Intermediate |
| Doppler Effect | Intermediate |
| Refraction & Reflection | Beginner |
| Spring-Mass System | Beginner |
| Ohm's Law Circuit | Beginner |
| Double-Slit Experiment | Advanced |

### 🧪 Chemistry (10 experiments)
| Experiment | Difficulty |
|------------|-----------|
| Atomic Structure | Beginner |
| Chemical Bonding | Intermediate |
| Electrolysis | Intermediate |
| Acid-Base Titration | Intermediate |
| Gas Laws (PV=nRT) | Beginner |
| Acid-Base Reactions | Beginner |
| Crystal Lattice Structures | Intermediate |
| Molecular Diffusion | Beginner |
| Exothermic & Endothermic | Intermediate |
| Periodic Table Trends | Beginner |

### 🧬 Biology (10 experiments)
| Experiment | Difficulty |
|------------|-----------|
| Animal Cell Structure | Beginner |
| DNA Replication | Advanced |
| Protein Synthesis | Advanced |
| Photosynthesis | Intermediate |
| Cellular Respiration | Intermediate |
| Mitosis & Meiosis | Intermediate |
| Natural Selection | Intermediate |
| Neuron & Synapse | Intermediate |
| Ecosystem Food Web | Beginner |
| Immune System Response | Advanced |

### 📐 Mathematics (10 experiments)
| Experiment | Difficulty |
|------------|-----------|
| Fourier Transform Visualizer | Advanced |
| Fibonacci & Golden Spiral | Beginner |
| 3D Geometry Explorer | Beginner |
| Calculus Visualizer | Intermediate |
| Mandelbrot Fractal | Intermediate |
| Probability Distributions | Intermediate |
| Linear Algebra Viz | Intermediate |
| Trigonometry Explorer | Beginner |
| Complex Number Plane | Intermediate |
| Topology & Surfaces | Advanced |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/rudra496/sciencelab3d.git
cd sciencelab3d

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🎉

### Build for Production

```bash
npm run build
npm run start
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Next.js 15](https://nextjs.org) | React framework with App Router |
| [React 19](https://react.dev) | UI library |
| [TypeScript](https://typescriptlang.org) | Type safety |
| [Three.js](https://threejs.org) | 3D graphics engine |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js |
| [Framer Motion](https://framer.com/motion) | Animations |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS |
| [Lucide React](https://lucide.dev) | Icon library |

---

## 🤝 Contributing

Contributions are warmly welcome! Whether you want to add a new experiment, fix a bug, improve performance, or enhance the UI — your help is appreciated.

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) to get started.

---

## 🙏 Acknowledgements

- Built with ❤️ by [Rudra Sarker](https://rudrasarker.is-a.dev/site/)
- Powered by the amazing open-source ecosystem

---

## 👤 Author

**Rudra Sarker**

[![Portfolio](https://img.shields.io/badge/Portfolio-rudrasarker.is--a.dev-4f8fff?style=flat-square&logo=googlechrome)](https://rudrasarker.is-a.dev/site/)
[![GitHub](https://img.shields.io/badge/GitHub-rudra496-181717?style=flat-square&logo=github)](https://github.com/rudra496)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rudrasarker-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/rudrasarker)
[![Facebook](https://img.shields.io/badge/Facebook-Profile-1877F2?style=flat-square&logo=facebook)](https://www.facebook.com/share/1AHSdHLeoz/)
[![Email](https://img.shields.io/badge/Email-rudrasarker125@gmail.com-D14836?style=flat-square&logo=gmail)](mailto:rudrasarker125@gmail.com)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## ⭐ Support the Project

If ScienceLab 3D has helped you learn or teaches you something new, please consider giving it a ⭐ star on GitHub — it helps the project grow and reach more students!

[![Star on GitHub](https://img.shields.io/badge/⭐_Star_on_GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rudra496/sciencelab3d)

---

<div align="center">
  <sub>Made with ❤️ for science learners everywhere 🌍</sub>
</div>

---

## More Open Source Projects

| Project | Stars | Description |
|---------|-------|-------------|
| [StealthHumanizer](https://github.com/rudra496/StealthHumanizer) | ![Stars](https://img.shields.io/github/stars/rudra496/StealthHumanizer?style=social) | Free AI text humanizer — 13 providers, no login |
| [EdgeBrain](https://github.com/rudra496/EdgeBrain) | ![Stars](https://img.shields.io/github/stars/rudra496/EdgeBrain?style=social) | Edge AI inference — sub-100ms, no cloud |
| [DevRoadmaps](https://github.com/rudra496/devroadmaps) | ![Stars](https://img.shields.io/github/stars/rudra496/devroadmaps?style=social) | 17 career paths, 1700+ free resources |
| [CodeVista](https://github.com/rudra496/codevista) | ![Stars](https://img.shields.io/github/stars/rudra496/codevista?style=social) | AI code analysis & security scanner |
| [Nexus Agent](https://github.com/rudra496/nexus-agent) | ![Stars](https://img.shields.io/github/stars/rudra496/nexus-agent?style=social) | Self-evolving local AI agent framework |
| [MindWell](https://github.com/rudra496/mindwell) | ![Stars](https://img.shields.io/github/stars/rudra496/mindwell?style=social) | Free mental health support platform |
| [SightlineAI](https://github.com/rudra496/sightlineai) | ![Stars](https://img.shields.io/github/stars/rudra496/sightlineai?style=social) | AI smart glasses for the blind |

---

<div align="center">

**[⭐ Star this repo](../../stargazers) · [🍴 Fork it](../../fork) · [👤 Follow @rudra496](https://github.com/rudra496)**

</div>

## Connect

- [![GitHub](https://img.shields.io/badge/GitHub-rudra496-181717?logo=github)](https://github.com/rudra496)
- [![LinkedIn](https://img.shields.io/badge/LinkedIn-rudrasarker-0A66C2?logo=linkedin)](https://www.linkedin.com/in/rudrasarker)
- [![X/Twitter](https://img.shields.io/badge/X-@Rudra496-000000?logo=x)](https://x.com/Rudra496)
- [![YouTube](https://img.shields.io/badge/YouTube-@rudrasarker496-FF0000?logo=youtube)](https://youtube.com/@rudrasarker496)
- [![Dev.to](https://img.shields.io/badge/Dev.to-rudra__sarker-000000?logo=devdotto)](https://dev.to/rudra_sarker)
