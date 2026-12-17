# Hwink Portfolio

Hwink Portfolio is a bilingual, single-page developer portfolio showcasing Hwink's education, internship experience, technical skills, and selected projects. The site also provides direct email and social profile links.

## Features

- English (`/en`) and Vietnamese (`/vi`) versions with a language switcher. English is the default locale.
- In-page navigation that highlights the active section, with a dedicated menu for smaller screens.
- Light and dark themes, a portrait carousel with manual controls, and a scrolling technology showcase. Reduced-motion preferences disable carousel autoplay and selected decorative animations.
- Project cards for Hwink Ecommerce, Hwink Trello, and Hwink Wire, with development status, technology badges, and links to source repositories and live demos where available.
- Localized page metadata and social previews, canonical and alternate-language URLs, `Person` JSON-LD, and generated `sitemap.xml` and `robots.txt` routes.

## Tech Stack

| Area                                | Tools                                                               |
| ----------------------------------- | ------------------------------------------------------------------- |
| Application                         | Next.js 16.5.2 (App Router and Turbopack), React 19.3.1, TypeScript |
| Styling and UI                      | Tailwind CSS 4.3.5, shadcn/ui, Radix UI, Lucide React, React Icons  |
| Localization                        | `next-intl`                                                         |
| Themes and animation                | `next-themes`, Motion                                               |
| Package management and code quality | pnpm 12.6.0, ESLint, Prettier                                       |

## Project Structure

```text
.
├── messages/                # English and Vietnamese translations
├── public/
│   ├── brand/               # Light and dark brand marks
│   └── images/              # Portraits, project covers, logos, and the social preview
├── src/
│   ├── app/
│   │   ├── [locale]/        # Localized page, root layout, and page metadata
│   │   ├── globals.css      # Theme tokens, global styles, and CSS animations
│   │   ├── robots.ts        # robots.txt route
│   │   └── sitemap.ts       # Sitemap for both locales
│   ├── components/
│   │   ├── effects/         # Reveal animations and background effects
│   │   ├── layout/          # Header, footer, and navigation
│   │   ├── providers/       # Theme and motion providers
│   │   ├── sections/        # Hero, About, Skills, Projects, and Contact
│   │   ├── shared/          # Section headings, social links, and structured data
│   │   └── ui/              # Button, sheet, and switch primitives
│   ├── hooks/               # Active-section tracking
│   ├── i18n/                # Locale routing, navigation, and message loading
│   ├── lib/                 # Site configuration and shared utilities
│   └── proxy.ts             # Locale routing proxy
├── next.config.ts           # Next.js, Turbopack, and next-intl configuration
└── package.json             # Dependencies, package manager, and scripts
```

## Installation

Use a Node.js version compatible with Next.js and pnpm, and install pnpm `12.6.0` as declared in `package.json`.

From the repository root, install dependencies and start the development server.

```bash
pnpm install
pnpm dev
```

Open [the English site](http://localhost:3000/en) or [the Vietnamese site](http://localhost:3000/vi).

## Environment Variables

The site runs locally with the default value below. To override it for local development, add the variable to `.env.local` in the repository root.

| Variable               | Default                 | Purpose                                                                                                                         |
| ---------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public site origin used to construct canonical and alternate-language URLs, social metadata, structured data, and sitemap URLs. |

## Development Scripts

| Command             | Description                                                       |
| ------------------- | ----------------------------------------------------------------- |
| `pnpm dev`          | Start the Next.js development server.                             |
| `pnpm build`        | Create the production build.                                      |
| `pnpm start`        | Serve the production build. Run `pnpm build` first.               |
| `pnpm lint`         | Run ESLint.                                                       |
| `pnpm lint:fix`     | Run ESLint and apply available fixes.                             |
| `pnpm typecheck`    | Generate Next.js types and run TypeScript without emitting files. |
| `pnpm format`       | Format supported files with Prettier.                             |
| `pnpm format:check` | Check formatting with Prettier.                                   |

## Deployment

Deploy to a host that supports the Next.js server and its locale routing proxy. Set `NEXT_PUBLIC_SITE_URL` in the build environment to the site's public origin, such as `https://portfolio.example.com`, without a trailing slash.

```bash
pnpm install
pnpm build
pnpm start
```

After deployment, check `/en`, `/vi`, `/sitemap.xml`, and `/robots.txt` on the public domain. Confirm that the canonical and sitemap URLs use the configured origin.
