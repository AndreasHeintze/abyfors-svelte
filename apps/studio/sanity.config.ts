import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

// Vi använder ! för att tala om för TS att dessa garanterat finns via miljövariabler
const projectId = process.env.SANITY_STUDIO_PROJECT_ID!;
const dataset = process.env.SANITY_STUDIO_DATASET!;

export default defineConfig({
  name: "default",
  title: "www.abyfors.se",

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title("Innehåll")
          .items([
            // Singleton för Inställningar
            S.listItem()
              .title("Inställningar")
              .id("settings")
              .child(
                S.document().schemaType("settings").documentId("settings"),
              ),
            // Sidor direkt under Inställningar (nu sorterbara)
            orderableDocumentListDeskItem({
              type: "page",
              title: "Sidor",
              S,
              context,
            }),
            S.divider(),
            // Orderable list för styrelsen
            orderableDocumentListDeskItem({
              type: "boardMember",
              title: "Styrelsemedlemmar",
              S,
              context,
            }),
            // Filtrera bort settings, boardMember och page från den vanliga listan
            ...S.documentTypeListItems().filter(
              (listItem) =>
                !["settings", "boardMember", "page"].includes(
                  listItem.getId() ?? "",
                ),
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Förhindra skapande av nya settings-dokument via "New document" menyn
    templates: (prev) => prev.filter((template) => template.id !== "settings"),
  },

  document: {
    // Förhindra borttagning och duplicering av settings
    actions: (prev, context) => {
      return context.schemaType === "settings"
        ? prev.filter(
            (action) => !["delete", "duplicate"].includes(action.action ?? ""),
          )
        : prev;
    },
  },
});
