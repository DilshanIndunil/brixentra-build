# BRIXENTRA — Architectural Construction & Development Website

A modern residential and commercial construction company website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Bun**.

## Preview

| Architectural Hero | Residential Showcase | Commercial & Engineering |
|---|---|---|
| ![BRIXENTRA Hero](public/images/ref/uJSXCzwiWinGWq7yovuGBFURU0.jpg) | ![The Oak Residence](public/images/ref/wWDtPC63MIHP9koKCG8dNVxY4.jpg) | ![Brixentra Concrete Craft](public/images/ref/uBBAplfPyIWicTCsVvWg7UU.jpg) |

## Key Features
- **19 Static Routes + Custom 404:** Home (`/`), About (`/about`), Services (`/services`), 6 dedicated Service Detail pages (`/services/[slug]`), Projects (`/projects`), Blog (`/blog`), 6 full Editorial Articles (`/blog/[slug]`), Contact (`/contact` with interactive 8-field project inquiry form & embedded Austin, TX office map), and custom 404 page (`/404`).
- **Critically Damped Spring Motion & Hovers:** Exact `1.0s` critically damped spring scroll reveals (`y: 56px → 0`, `threshold: 0.15`), Hero mount cascade (`0.1s / 0.2s / 0.35s`), and `0.45s` hover physics across all 4 Button pill variants (`6px → 18px` dot expansion), Service Cards (`#f3f4f6 → #dce4ee`, `scale 1.06`, dot expansion), Project Cards (`scale 1.05`), Process Step Cards (`#dce4ee` + rule `28px → 80px`), Value Cards (corner dot `8px → 28px`), Why Choose Us list rows (`+16px` slide + steel blue `#6f8dae`), Blog Cards (`#dce4ee` + `scale 1.06`), and Team Cards (`grayscale(1) → grayscale(0)` + `scale 1.04`).
- **Zero-Overflow Responsive Architecture:** Floating glass pill navigation bar, inset rounded architectural heroes and CTA banners, and full-bleed steel-blue footer wordmark verified across `375px` to `1440px`.

## Tech Stack
- **Framework:** Next.js 15 (App Router, Static Site Generation)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **Package Manager:** Bun

## Local Development
```bash
bun install
bun run dev
```
Open `http://localhost:3000` (or `bun run start -- -p 3108` for production preview).
