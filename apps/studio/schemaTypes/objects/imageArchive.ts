import { defineField, defineType } from "sanity";
import { ImageIcon } from "@sanity/icons";

export const imageArchiveType = defineType({
  name: "imageArchive",
  title: "Bildarkiv",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "imagesPerPage",
      title: "Bilder per laddning",
      type: "number",
      initialValue: 12,
      validation: (Rule) => Rule.min(4).max(48),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Bildarkiv",
      };
    },
  },
});
