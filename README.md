# Åby Byaråd Monorepo

This repository contains the digital infrastructure for [www.abyfors.se](https://www.abyfors.se), the official website for the village association of Åby (Åby Byaråd).

## 🏗 Project Structure

The project is managed as a **pnpm workspace** monorepo:

- `apps/web`: The frontend website built with **Astro v5**, React, and Tailwind CSS v4.
- `apps/studio`: The Content Management System (CMS) built with **Sanity Studio v3**.

## 🛠 Tech Stack

- **Monorepo Manager:** pnpm workspaces
- **Frontend:** Astro (v5+), TypeScript, React 19 (for islands), Tailwind CSS v4
- **CMS:** Sanity Studio v3 (React 19, Styled Components)
- **Hosting:** Vercel (Frontend) & Sanity Cloud (CMS)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [pnpm](https://pnpm.io/) (Installed globally: `npm install -g pnpm`)

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/abyfors.se.git
   cd abyfors.se
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Configure Environment Variables:**
   Both `apps/web` and `apps/studio` require environment variables. Copy the example files and fill in the values:
   ```bash
   cp apps/web/.env.example apps/web/.env
   cp apps/studio/.env.example apps/studio/.env
   ```

4. **Configure Local Git Identity (Required for Vercel Deployments):**
   Since this project is hosted on a Vercel Hobby plan, automatic deployments are only triggered for commits authored by the project owner. To ensure your pushes trigger builds, run the following commands inside the project folder:
   ```bash
   git config user.name "AbyforsByarad"
   git config user.email "abyfors.byarad@gmail.com"
   ```
   *Note: This only affects this specific repository, not your global Git settings.*

5. **Run Development Mode:**
   To start both the website and the CMS studio simultaneously:
   ```bash
   pnpm dev
   ```

## 📜 Key Commands

Run these from the root of the project:

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts development servers for all apps |
| `pnpm build` | Builds all applications for production |
| `pnpm lint` | Runs linting (Biome/ESLint) across the workspace |
| `pnpm format` | Formats the entire codebase |

## 🤝 Contributing

This project is maintained by and for the Åby Byaråd association.

## 📄 License

This project is private and intended for the Åby Byaråd association.
