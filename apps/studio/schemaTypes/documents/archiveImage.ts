import { ImageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const archiveImageType = defineType({
  name: "archiveImage",
  title: "Arkivbilder",
  type: "document",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      description: "En kort beskrivning av bilden (valfritt).",
    }),
    defineField({
      name: "image",
      title: "Bild",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternativ text",
          description: "Beskriv bilden för skärmläsare (viktigt!).",
          initialValue: "Bild från Åby arkiv",
        },
      ],
    }),
    defineField({
      name: "date",
      title: "Datum",
      type: "date",
      description: "När bilden togs (om känt).",
      initialValue: () => new Date().toISOString().split("T")[0],
    }),
  ],
  preview: {
    select: {
      title: "title",
      date: "date",
      media: "image",
    },
    prepare({ title, date, media }) {
      return {
        title: title || "Namnlös bild",
        subtitle: date || "Inget datum",
        media,
      };
    },
  },
  orderings: [
    {
      title: "Nyast först",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
});
