import { defineField, defineType } from "sanity";

export const settingsType = defineType({
  name: "settings",
  title: "Inställningar",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Sajtens namn",
      type: "string",
    }),
    defineField({
      name: "logo",
      title: "Logotyp",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "email",
      title: "E-postadress",
      description: "Kontaktadress för GDPR och allmänna ärenden.",
      type: "string",
    }),
    defineField({
      name: "mainNav",
      title: "Huvudnavigation",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Titel", type: "string" },
            { name: "path", title: "Sökväg (t.ex. /om-oss)", type: "string" },
          ],
        },
      ],
    }),
  ],
});
