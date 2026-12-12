"use client";

import { useEffect } from "react";

// Loads public/js/awa.js (the static site's original script) once React has rendered the page,
// so the script's DOM changes (calendar, menu, reveal) don't clash with hydration.
export default function SiteScript() {
  useEffect(() => {
    if (document.getElementById("awa-js")) return;
    const s = document.createElement("script");
    s.id = "awa-js";
    s.src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/js/awa.js`;
    document.body.append(s);
  }, []);
  return null;
}
