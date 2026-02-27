import { defineField, defineType } from "sanity";
import { PlayIcon } from "@sanity/icons";

export const videoSectionType = defineType({
  name: "videoSection",
  title: "Videosektion",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      description: "Länk till YouTube, Vimeo eller en direkt videofil (.mp4).",
    }),
    defineField({
      name: "videoType",
      title: "Videotyp",
      type: "string",
      options: {
        list: [
          { title: "Inbäddad (YouTube/Vimeo)", value: "embed" },
          { title: "Direkt videofil (.mp4)", value: "file" },
        ],
        layout: "radio",
      },
      initialValue: "embed",
    }),
    defineField({
      name: "poster",
      title: "Omslagsbild (Poster)",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.videoType !== "file",
      description: "Visas innan videofilen börjar spelas.",
    }),
  ],
  preview: {
    select: {
      subtitle: "videoUrl",
    },
    prepare({ subtitle }) {
      return {
        title: "Videosektion",
        subtitle: subtitle || "Ingen URL angiven",
        media: PlayIcon,
      };
    },
  },
});
