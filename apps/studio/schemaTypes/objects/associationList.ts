import { defineField, defineType } from "sanity";
import { UsersIcon } from "@sanity/icons";

export const associationListType = defineType({
  name: "associationList",
  title: "Föreningslista",
  type: "object",
  icon: UsersIcon,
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
        title: "Föreningslista",
      };
    },
  },
});
