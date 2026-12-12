import { defineConfig } from "tinacms";

// Editable content: content/homepage.json (one document, no create/delete).
// Admin UI: localhost:3000/admin/index.html locally, <site>/admin/index.html when deployed.

// Branch Tina reads and commits to: GitHub Actions sets GITHUB_REF_NAME, else main.
const branch = process.env.GITHUB_REF_NAME || process.env.GITHUB_BRANCH || process.env.HEAD || "main";

// Same base path as next.config.ts, without slashes ("tinatest" on GitHub Pages).
const basePath = (process.env.BASE_PATH || "").replace(/^\/|\/$/g, "");

export default defineConfig({
  branch,
  // TinaCloud credentials: GitHub repo secrets NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN (read-only).
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  build: {
    outputFolder: "admin",
    publicFolder: "public",
    ...(basePath ? { basePath } : {}),
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "homepage",
        label: "Homepage",
        path: "content",
        format: "json",
        match: { include: "homepage" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "string", name: "intro", label: "Intro text", ui: { component: "textarea" } },
          { type: "image", name: "image", label: "Image" },
          { type: "string", name: "imageAlt", label: "Image description" },
          {
            type: "object",
            name: "items",
            label: "Items",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.heading || "New item" }) },
            fields: [
              { type: "string", name: "heading", label: "Heading", required: true },
              { type: "string", name: "text", label: "Text", ui: { component: "textarea" } },
            ],
          },
        ],
      },
    ],
  },
});
