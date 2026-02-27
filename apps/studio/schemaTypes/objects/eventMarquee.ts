import { defineField, defineType } from "sanity";
import { CalendarIcon } from "@sanity/icons";

export const eventMarqueeType = defineType({
  name: "eventMarquee",
  title: "Rullande Event (Marquee)",
  type: "object",
  icon: CalendarIcon,
  fields: [
    defineField({
      name: "dummy",
      title: "Dummy",
      type: "string",
      hidden: true,
    }),
  ],
  preview: {
    select: {
      note: "note",
    },
    prepare({ note }) {
      return {
        title: "Rullande Event (Marquee)",
        subtitle: note || "De tre närmaste eventen rullar horisontellt",
      };
    },
  },
});
