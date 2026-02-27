import { defineField, defineType } from "sanity";

export const richTextType = defineType({
  name: "richTextSection",
  title: "Textsektion",
  type: "object",
  fields: [
    defineField({
      name: "content",
      title: "Innehåll",
      type: "array",
      of: [{ type: "block" }, { type: "image", options: { hotspot: true } }],
    }),
  ],
});
