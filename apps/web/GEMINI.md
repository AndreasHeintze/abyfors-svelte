  Project Specification: Village Association Website (www.abyfors.se)

  1. Project Overview
  A highly performant, responsive, and editor-friendly website for a Swedish village association (Åby Byaråd). The goal is to provide a central hub for news, community
  information, and an interactive event calendar. The design should be modern, clean, and nature-inspired, utilizing Astro for the frontend and Sanity.io as a
  Headless CMS.

  2. Technical Stack
   * Frontend: Astro (v5+) using TypeScript.
   * Frameworks: Use React for interactive "islands" (Calendar, Gallery).
   * CMS: Sanity.io (v3) with a custom schema.
   * Styling: Tailwind CSS v4 (Responsive/Mobile-first).
   * Hosting: Vercel (Frankfurt/EU region).
   * Asset Pipeline: Sanity Image API with Hotspot support.

  3. Sanity Concept: "The Page Builder"
  Instead of fixed templates, we use a modular approach. A "Page" document contains a sections array.
   * What is an Image Hotspot? In Sanity, the editor can mark the "focal point" of an image. If a mobile screen crops a wide image, the Hotspot ensures the
     important part (e.g., a person's face or a building) remains in frame.
   * Flexibility: Editors can build unique layouts per page by adding/reordering the following modules:
       * Hero Slideshow: Supports 1-3 images with soft fade transitions. Includes title/description overlay. Toggle: Ability to switch side (Text Left / Image
         Right or vice versa).
       * Rich Text Section: Full control over text, headers, and links.
       * Board Member List: Displays profiles (Image, Name, Email, Tel, Info).
       * Association List: Directory of local organizations (Name, URL, Contact).
       * Video Module: Embed support for "Ny i Åby" film.

  4. Page-Specific Requirements

  A. Home Page
   * Hero: Fading slideshow (1-3 images).
   * Dynamic Layout: Side-switchable sections for visual variety.

  B. Interactive Event Calendar
   * Layout: Split view.
       * Left Side: A scrollable list of events.
       * Right Side: An interactive monthly calendar grid.
   * Logic:
       * Days with events are highlighted.
       * Clicking a day filters the list on the left to show only events for that day.
       * Clicking outside the calendar resets the list to show all upcoming events.
   * Tech: Built as an Astro Island (React or Svelte) for instant client-side filtering.

  C. Board (Styrelsen)
   * Document type for BoardMember.
   * Fields: Image (Optional), Name, Email (Optional), Phone (Optional), Bio (Optional).

  D. Image Archive (Bildarkiv)
   * Infinite Scroll: Lists images newest-to-oldest.
   * Performance: Loads a batch initially, fetches more as the user scrolls to the bottom.
   * Asset Management: Auto-optimized WebP images via Sanity CDN.

  E. Other Associations & Membership Fee
   * Structured lists for associations including Contact Person and URLs.
   * Informational page for "Medlemsavgift" with support for text and supporting images.

  5. UI/UX & Design
   * Responsive: Fully optimized for mobile, tablet, and desktop.
   * Header: Fixed/Sticky header with a logo and 6 primary navigation links.
   * Animations: Subtle fade-ins for the slideshow and lazy-loading for the gallery.
   * Localization: Entire UI (Dates, Buttons, Months) in Swedish.

  6. Deployment & Maintenance
   * CI/CD: Automatic builds on Vercel triggered by GitHub commits or Sanity content "Publish" events.
   * Auth: Sanity handles editor login (Google/Email) – no custom auth needed for the public site.
   * Cost: Designed to fit 100% within free tiers (excluding domain registration).
