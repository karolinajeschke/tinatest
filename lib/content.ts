// Content edited in TinaCMS (fields defined in tina/config.ts), read at build time.
import homepageJson from "@/content/homepage.json";
import settingsJson from "@/content/site/settings.json";

type Card = {
  icon: string;
  time?: string;
  title: string;
  price?: string;
  text?: string;
  link: string;
  booking?: string;
  featured?: boolean;
};

export type Homepage = {
  seo: { title: string; description?: string };
  hero: {
    eyebrow?: string;
    titleLines: string[];
    sub?: string;
    image: string;
    imageAlt?: string;
    sideText?: string;
    button: string;
  };
  problems: { label?: string; title: string; items?: { title: string; quote?: string }[] };
  approach: { label?: string; title: string; intro?: string; steps?: { title: string; text?: string }[]; note?: string };
  claim: string;
  offer: { label?: string; title: string; note?: string; cards?: Card[] };
  about: {
    label?: string;
    title: string;
    intro?: string;
    image: string;
    imageAlt?: string;
    paragraphs?: string[];
    credentials?: string[];
  };
  contact: { label?: string; title: string; ways?: { lead: string; text?: string }[]; emailIntro?: string };
  gallery?: { image: string; alt?: string }[];
};

export type Settings = { name: string; ico: string; address: string; email: string };

export const homepage = homepageJson as Homepage;
export const settings = settingsJson as Settings;

// GitHub Pages serves the site under /tinatest; Tina stores images as /img/<file>.
export const B = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const src = (path: string) => (path.startsWith("/") ? `${B}${path}` : path);

// Czech typography: a one-letter word (a, i, k, s, v, z, o, u) never ends a line, so the client
// can type normal spaces. Runs twice for chains like "a v domě".
const vlnaRe = /(^|[\s(„])([aikosuvzAIKOSUVZ])\s+/g;
export const t = (text: string | undefined | null) =>
  (text ?? "").replace(vlnaRe, "$1$2 ").replace(vlnaRe, "$1$2 ");
