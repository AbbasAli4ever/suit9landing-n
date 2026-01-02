# Suits9 Landing Page

A Next.js landing page for frozen funds recovery services.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build for Production

To create a production build:

```bash
npm run build
```

To run the production build:

```bash
npm start
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

## Project Structure

```
├── app/                    # Next.js App Router directory
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── src/
│   ├── components/        # Reusable UI components
│   ├── lib/              # Utility functions
│   └── screens/          # Page-level components
│       └── LandingPage/  # Landing page sections
├── public/               # Static assets
└── ...config files
```

## Features

- Responsive design
- Shadcn UI components
- Tailwind CSS animations
- Inter font optimization
- SEO-friendly metadata

## Migration Notes

This project has been converted from Vite + React to Next.js 14 with the App Router. All components and functionality remain the same, with the following key changes:

- Replaced Vite with Next.js build system
- Converted React DOM rendering to Next.js App Router
- Updated import paths to use `@/` alias
- Added Next.js-specific configurations
- Maintained all existing UI components and styling
