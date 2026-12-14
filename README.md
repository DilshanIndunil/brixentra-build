# BRIXENTRA — Architectural Construction & Development Website

A modern construction and architectural development company website built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and Bun.

## Key Features
- **19 Static Routes:** Home, About, Services, 6 dedicated Service Detail pages (`/services/[slug]`), Projects showcase, Blog + 6 full Editorial Articles (`/blog/[slug]`), Contact with interactive Project Inquiry form & Austin office map, and custom 404 page.
- **Signature Brixentra Motion & Hovers:** Verbatim `1.0s` no-bounce spring scroll reveals (`y: 56px → 0`, `threshold: 0.15`), Hero mount cascade (`0.1s / 0.2s / 0.35s`), `0.45s` hover transitions across all 4 Button pill variants (`6px → 18px` dot expansion), Service Cards (`#f3f4f6 → #dce4ee`, `scale 1.06`, dot expansion), Project Cards (`scale 1.05`), Process Step Cards (`#dce4ee` + accent line `28px → 80px`), Value Cards (corner dot `8px → 28px`), Why Choose Us list rows (`+16px` slide + steel blue `#6f8dae`), Blog Cards (`#dce4ee` + `scale 1.06`), and Team Cards (`grayscale(1) → grayscale(0)` + `scale 1.04`).

## Local Development
```bash
bun install
bun run dev
```
Open `http://localhost:3108`.
