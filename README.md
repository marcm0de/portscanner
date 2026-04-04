# PortScanner 🔍

A browser-based port scanner and network security tool. Scan hosts for open ports, view security recommendations, and export results — all from a clean, modern interface.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)

## Features

- **Port Scanner** — Scan a host for common ports or custom port ranges
- **Visual Port Map** — Color-coded grid showing open, closed, and filtered ports
- **Security Panel** — Get security recommendations based on scan results
- **Common Port Reference** — Built-in reference table for well-known ports and services
- **Export Results** — Export scan results for documentation
- **Scan History** — Track previous scans with timestamps
- **Dark/Light Mode** — Toggle between themes
- **Responsive UI** — Works on desktop and mobile

## Screenshot

<!-- Add a screenshot here -->
![PortScanner Screenshot](screenshot.png)

## Getting Started

```bash
git clone https://github.com/marcm0de/portscanner.git
cd portscanner
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (State Management + Persistence)
- [Framer Motion](https://www.framer.com/motion/) (Animations)
- [Lucide React](https://lucide.dev/) (Icons)

## ⚠️ Disclaimer

This tool is for educational and authorized testing purposes only. Only scan hosts you own or have explicit permission to test. Unauthorized port scanning may violate laws and terms of service.

## License

[MIT](LICENSE)
