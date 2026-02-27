import { defineField, defineType } from "sanity";
import { UsersIcon } from "@sanity/icons";

export const associationType = defineType({
  name: "association",
  title: "Föreningar",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({
      name: "name",
      title: "Namn",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logotyp",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "url",
      title: "Webbplats",
      type: "url",
    }),
    defineField({
      name: "contactPerson",
      title: "Kontaktperson",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Telefonnummer",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "E-post",
      type: "string",
    }),
  ],
});
