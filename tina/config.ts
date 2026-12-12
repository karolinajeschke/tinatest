import { defineConfig } from "tinacms";

// What the client can edit at /admin: content/homepage.json (all texts and photos of the homepage)
// and content/site/settings.json (name, IČO, address, e-mail, used in every footer and in GDPR).
// Both are single documents: create/delete are disabled. Layout, icons, the booking calendar and
// the form stay in code. Fields the page can't render without are `required`, and the page
// tolerates empty lists, so a save can't break the build.
// Admin UI: localhost:3000/admin/index.html locally, <site>/admin/index.html when deployed.

// Branch Tina reads and commits to: GitHub Actions sets GITHUB_REF_NAME, else main.
const branch = process.env.GITHUB_REF_NAME || process.env.GITHUB_BRANCH || process.env.HEAD || "main";

// Same base path as next.config.ts, without slashes ("tinatest" on GitHub Pages).
const basePath = (process.env.BASE_PATH || "").replace(/^\/|\/$/g, "");

const singleton = { allowedActions: { create: false, delete: false } };
const textarea = { component: "textarea" as const };
const nbspHint = "Krátká slova (a, i, k, s, v, z, o, u) se automaticky drží s dalším slovem.";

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
  // Uploaded photos go to public/img and are stored as /img/<file>.
  media: {
    tina: {
      mediaRoot: "img",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "homepage",
        label: "Úvodní stránka",
        path: "content",
        format: "json",
        match: { include: "homepage" },
        ui: singleton,
        fields: [
          {
            type: "object",
            name: "seo",
            label: "Vyhledávače (Google)",
            fields: [
              { type: "string", name: "title", label: "Titulek v záložce a v Googlu", required: true },
              { type: "string", name: "description", label: "Popis v Googlu", ui: textarea },
            ],
          },
          {
            type: "object",
            name: "hero",
            label: "Úvodní blok",
            fields: [
              { type: "string", name: "eyebrow", label: "Nadtitulek" },
              {
                type: "string",
                name: "titleLines",
                label: "Nadpis",
                description: "Každá položka = jeden řádek nadpisu.",
                list: true,
                required: true,
              },
              { type: "string", name: "sub", label: "Podnadpis", ui: textarea, description: nbspHint },
              { type: "image", name: "image", label: "Fotka na pozadí", required: true },
              { type: "string", name: "imageAlt", label: "Popis fotky (pro nevidomé a Google)" },
              { type: "string", name: "sideText", label: "Text nad tlačítkem" },
              { type: "string", name: "button", label: "Tlačítko", required: true },
            ],
          },
          {
            type: "object",
            name: "problems",
            label: "Poznáváte se?",
            fields: [
              { type: "string", name: "label", label: "Štítek" },
              { type: "string", name: "title", label: "Nadpis", required: true },
              {
                type: "object",
                name: "items",
                label: "Karty",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title || "Nová karta" }) },
                fields: [
                  { type: "string", name: "title", label: "Nadpis", required: true },
                  { type: "string", name: "quote", label: "Citát (bez uvozovek)", ui: textarea },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "approach",
            label: "Přístup (4 kroky)",
            fields: [
              { type: "string", name: "label", label: "Štítek" },
              { type: "string", name: "title", label: "Nadpis", required: true },
              { type: "string", name: "intro", label: "Úvod", ui: textarea },
              {
                type: "object",
                name: "steps",
                label: "Kroky",
                description: "Kruhový diagram je navržen přesně pro 4 kroky.",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title || "Nový krok" }) },
                fields: [
                  { type: "string", name: "title", label: "Název", required: true },
                  { type: "string", name: "text", label: "Text", ui: textarea },
                ],
              },
              { type: "string", name: "note", label: "Poznámka pod diagramem", ui: textarea },
            ],
          },
          { type: "string", name: "claim", label: "Velká věta (mezi sekcemi)", ui: textarea, required: true },
          {
            type: "object",
            name: "offer",
            label: "Nabídka",
            fields: [
              { type: "string", name: "label", label: "Štítek" },
              { type: "string", name: "title", label: "Nadpis", required: true },
              { type: "string", name: "note", label: "Poznámka (např. Ceny v Kč)" },
              {
                type: "object",
                name: "cards",
                label: "Karty",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title || "Nová karta" }) },
                fields: [
                  {
                    type: "string",
                    name: "icon",
                    label: "Ikona",
                    required: true,
                    options: [
                      { value: "chat", label: "Bublina (hovor)" },
                      { value: "coffee", label: "Šálek (setkání)" },
                      { value: "program", label: "Kruh (program)" },
                      { value: "house", label: "Dům (návrh)" },
                    ],
                  },
                  { type: "string", name: "time", label: "Délka (např. 90 min)" },
                  { type: "string", name: "title", label: "Název", required: true },
                  { type: "string", name: "price", label: "Cena" },
                  { type: "string", name: "text", label: "Popis", ui: textarea },
                  { type: "string", name: "link", label: "Text odkazu (např. Rezervovat)", required: true },
                  {
                    type: "string",
                    name: "booking",
                    label: "Po kliknutí předvybrat online schůzku",
                    description:
                      "Typy schůzek jsou napojené na rezervační kalendář. Bez schůzky se do zprávy předvyplní název karty.",
                    options: [
                      { value: "none", label: "Ne, jen předvyplnit zprávu" },
                      { value: "Strategický hovor", label: "Strategický hovor (20 min)" },
                      { value: "První setkání", label: "První setkání (90 min)" },
                    ],
                  },
                  { type: "boolean", name: "featured", label: "Zvýraznit kartu" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "O mně",
            fields: [
              { type: "string", name: "label", label: "Štítek (např. Ahoj!)" },
              { type: "string", name: "title", label: "Nadpis", required: true },
              { type: "string", name: "intro", label: "Podnadpis", ui: textarea },
              { type: "image", name: "image", label: "Portrét", required: true },
              { type: "string", name: "imageAlt", label: "Popis fotky (pro nevidomé a Google)" },
              { type: "string", name: "paragraphs", label: "Odstavce", list: true, ui: textarea },
              { type: "string", name: "credentials", label: "Vzdělání a zkušenosti (seznam)", list: true },
            ],
          },
          {
            type: "object",
            name: "contact",
            label: "Kontakt",
            description: "E-mail se mění v Nastavení webu. Kalendář a formulář jsou v kódu.",
            fields: [
              { type: "string", name: "label", label: "Štítek" },
              { type: "string", name: "title", label: "Nadpis", required: true },
              {
                type: "object",
                name: "ways",
                label: "Způsoby kontaktu (číslovaný seznam)",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.lead || "Nový bod" }) },
                fields: [
                  { type: "string", name: "lead", label: "Tučný začátek", required: true },
                  { type: "string", name: "text", label: "Zbytek textu", ui: textarea },
                ],
              },
              { type: "string", name: "emailIntro", label: "Věta před e-mailem (např. Psát můžete i přímo na)" },
            ],
          },
          {
            type: "object",
            name: "gallery",
            label: "Pás fotek dole",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.alt || "Nová fotka" }) },
            fields: [
              { type: "image", name: "image", label: "Fotka", required: true },
              { type: "string", name: "alt", label: "Popis fotky (pro nevidomé a Google)" },
            ],
          },
        ],
      },
      {
        name: "settings",
        label: "Nastavení webu",
        path: "content/site",
        format: "json",
        match: { include: "settings" },
        ui: singleton,
        fields: [
          { type: "string", name: "name", label: "Jméno / firma", required: true },
          { type: "string", name: "ico", label: "IČO", required: true },
          { type: "string", name: "address", label: "Adresa sídla", required: true },
          { type: "string", name: "email", label: "E-mail", required: true },
        ],
      },
    ],
  },
});
