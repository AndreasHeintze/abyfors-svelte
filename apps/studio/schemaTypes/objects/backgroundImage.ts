import { defineField, defineType } from "sanity";
import { ImageIcon } from "@sanity/icons";

export const backgroundImageType = defineType({
  name: "backgroundImage",
  title: "Fixerad Bakgrundsbild",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "image",
      title: "Bild",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      media: "image",
    },
    prepare({ media }) {
      return {
        title: "Fixerad Bakgrundsbild",
        media,
      };
    },
  },
});
