import { defineField, defineType } from "sanity";

export const boardListType = defineType({
  name: "boardList",
  title: "Styrelsemedlemmar",
  type: "object",
  fields: [
    defineField({
      name: "dummy",
      title: "Dummy",
      type: "string",
      hidden: true,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Styrelsemedlemmar",
      };
    },
  },
});
