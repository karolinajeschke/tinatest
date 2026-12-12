import type { ReactNode } from "react";
import "./legal.css";

// Cookies and GDPR pages: their own stylesheet, copied from the static site's subpages/legal.css.
export default function LegalLayout({ children }: { children: ReactNode }) {
  return children;
}
