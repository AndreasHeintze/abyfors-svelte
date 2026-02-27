import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons";

export const membershipSectionType = defineType({
  name: "membershipSection",
  title: "Medlemssektion",
  type: "object",
  icon: UserIcon,
  fields: [
    defineField({
      name: "paymentinfo",
      title: "Betalningsinfo",
      type: "array",
      of: [{ type: "block" }],
      description: "Information om hur du betalar in för att bli medlem.",
    }),
  ],
  preview: {
    select: {
      media: "image",
    },
    prepare({ media }) {
      return {
        title: "Medlemskap",
        media: media || UserIcon,
      };
    },
  },
});
