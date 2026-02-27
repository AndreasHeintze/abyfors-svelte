import { defineField, defineType } from "sanity";

export const heroType = defineType({
  name: "hero",
  title: "Hero - Text & Images",
  type: "object",
  fields: [
    defineField({
      name: "preTitle",
      title: "Överskrift",
      type: "string",
      description: "En mindre text som visas ovanför huvudrubriken.",
    }),
    defineField({
      name: "title",
      title: "Rubrik",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Beskrivning",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "images",
      title: "Bilder (1-3 stycken)",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alternativ text",
              description: "Viktigt för tillgänglighet och SEO.",
              initialValue: "Hero bild",
            },
            {
              name: "maxWidth",
              type: "number",
              title: "Max bredd (px)",
              description: "Lämna tomt för full bredd.",
            },
            {
              name: "maxHeight",
              type: "number",
              title: "Max höjd (px)",
              description: "Lämna tomt för obegränsad höjd.",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: "textSide",
      title: "Textplacering",
      type: "string",
      options: {
        list: [
          { title: "Vänster", value: "left" },
          { title: "Höger", value: "right" },
        ],
        layout: "radio",
      },
      initialValue: "left",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "images.0",
    },
    prepare({ title, media }) {
      return {
        title: title ? `Hero: ${title}` : "Hero (ingen rubrik)",
        media,
      };
    },
  },
});
