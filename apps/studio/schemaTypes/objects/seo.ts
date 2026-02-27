import { defineField } from "sanity";

export const seoObject = {
  name: "seo",
  title: "SEO & Sociala Medier",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta-titel",
      type: "string",
      description:
        "Titel som visas i sökresultat. Rekommenderas: 50–60 tecken. Lämnas denna tom används sidans huvudtitel.",
      validation: (Rule) =>
        Rule.max(70).warning("Titlar över 70 tecken klipps ofta av i Google."),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta-beskrivning",
      type: "text",
      rows: 3,
      description:
        "Kort sammanfattning av sidans innehåll. Rekommenderas: 150–160 tecken.",
      validation: (Rule) => [
        Rule.max(200).error(
          "Beskrivningen får inte vara längre än 200 tecken.",
        ),
        Rule.min(50).warning(
          "En kortare beskrivning än 50 tecken är mindre effektiv.",
        ),
      ],
    }),
    defineField({
      name: "openGraphImage",
      title: "Delningsbild (Open Graph)",
      type: "image",
      description:
        "Bilden som visas när sidan delas på t.ex. Facebook eller Instagram (rekommenderat format 1200x630px).",
      options: {
        hotspot: true,
      },
    }),
  ],
};
