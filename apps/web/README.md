# @abyfors/web

The frontend for [www.abyfors.se](https://www.abyfors.se), built with **Astro v5**.

## 🚀 Local Development

1. Ensure you have configured your `.env` file based on `.env.example`.
2. Configure your local Git identity to match the project owner (see root `README.md` for details) to ensure Vercel triggers automatic builds.
3. Run the development server from the monorepo root:
   ```bash
   pnpm --filter @abyfors/web dev
   ```
   Or directly in this folder: `pnpm dev`.

The site will be available at [http://localhost:4321](http://localhost:4321).

## 🛠 Features

- **Islands Architecture:** Interactive components like the Event Calendar and Gallery are built with React.
- **Tailwind CSS v4:** Modern, utility-first styling.
- **Sanity Integration:** Content is fetched dynamically from Sanity CMS.
- **Performance Optimized:** High Lighthouse scores, optimized images, and minimal JavaScript.

## ☁️ Deployment (Vercel)

This project is optimized for deployment on **Vercel**.

### Automatic Deployment
When you push to the `main` branch, Vercel will automatically trigger a build.

### Manual Configuration
1. Create a new project in Vercel.
2. Link your GitHub repository.
3. Set the **Root Directory** to `apps/web`.
4. Vercel should automatically detect **Astro** as the framework.
5. Add the following **Environment Variables** in the Vercel dashboard:
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET`
   - `SANITY_API_READ_TOKEN`

## 🏗 Build & Preview

To test the production build locally:
```bash
pnpm build
pnpm preview
```
