import { CalendarIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const eventCalendarType = defineType({
  name: "eventCalendar",
  title: "Eventkalender",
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
    prepare() {
      return {
        title: "Kalender: Event",
      };
    },
  },
});
