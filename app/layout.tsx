import type { ReactNode } from "react";

// Each page brings its own stylesheet: app/home.css (homepage) or app/subpages/legal.css.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="cs">
      <body>{children}</body>
    </html>
  );
}
