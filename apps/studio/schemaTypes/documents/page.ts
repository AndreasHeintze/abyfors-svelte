import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

export const pageType = defineType({
  name: "page",
  title: "Sidor",
  type: "document",
  orderings: [orderRankOrdering],
  groups: [
    { name: "content", title: "Innehåll" },
    { name: "seo", title: "SEO & Sociala Medier" },
  ],
  fields: [
    orderRankField({ type: "page" }),
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sections",
      title: "Sektionsmoduler",
      type: "array",
      group: "content",
      of: [
        { type: "hero" },
        { type: "richTextSection" },
        { type: "membershipSection" },
        { type: "videoSection" },
        { type: "backgroundImage" },
        { type: "boardList" },
        { type: "associationList" },
        { type: "eventMarquee" },
        { type: "eventCalendar" },
        { type: "imageArchive" },
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO-inställningar",
      type: "seo",
      group: "seo",
    }),
  ],
});
