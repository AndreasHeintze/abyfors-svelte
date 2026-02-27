import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

export const boardMemberType = defineType({
  name: "boardMember",
  title: "Styrelsemedlemmar",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "boardMember" }),
    defineField({
      name: "name",
      title: "Namn",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "Roll",
      type: "string",
      description: "T.ex. Ordförande, Sekreterare, Kassör",
    }),
    defineField({
      name: "image",
      title: "Bild",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternativ text",
          initialValue: "Profilbild",
        },
      ],
    }),
    defineField({
      name: "email",
      title: "E-post",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "text",
      rows: 3,
    }),
  ],
});
