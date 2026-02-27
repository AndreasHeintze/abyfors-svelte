# @abyfors/studio

The Content Management System (CMS) for [www.abyfors.se](https://www.abyfors.se), built with **Sanity Studio v3**.

## 🚀 Local Development

1. Ensure you have configured your `.env` file based on `.env.example`.
2. Configure your local Git identity to match the project owner (see root `README.md` for details) to ensure Vercel triggers automatic builds.
3. Run the development server from the monorepo root:
   ```bash
   pnpm --filter @abyfors/studio dev
   ```
   Or directly in this folder: `pnpm dev`.

The studio will be available at [http://localhost:3333](http://localhost:3333).

## 🧩 Schema Structure

The studio manages the following documents:

- **Pages:** Modular page builder with hero slideshows, rich text, and sections.
- **Events:** Calendar events with date, location, and description.
- **Board Members:** Profile info for the association board.
- **Associations:** Directory of local organizations.
- **Image Archive:** A historical archive of village photos.
- **Settings:** Global site settings (logo, navigation, contact info).

## ☁️ Deployment (Vercel)

This studio is hosted on **Vercel** as a static application.

### Automatic Deployment
When you push to the `main` branch, Vercel will automatically build and deploy the studio.

### Manual Configuration
1. Create a new project in Vercel.
2. Link your GitHub repository.
3. Set the **Root Directory** to `apps/studio`.
4. Vercel should detect **Other** or **Vite** as the framework.
5. Set the **Build Command** to `pnpm build`.
6. Set the **Output Directory** to `dist`.
7. Add the following **Environment Variables** in the Vercel dashboard:
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET`

## 🛠 Configuration

- **TypeScript:** Fully typed schemas.
- **Styled Components:** Used for custom studio UI.
- **Vite:** Modern build system.
- **Sanity CLI:** Use `pnpm sanity --help` for available commands.
