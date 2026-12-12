import { settings, src, t } from "@/lib/content";

// Footer of every page. Company details come from content/site/settings.json (Tina: Nastavení webu).
// home: homepage variant (short legal links, e-mail shown). current: legal page being viewed.
export default function Footer({ home, current }: { home?: boolean; current?: "cookies" | "gdpr" }) {
  const company = `${settings.name} · IČO ${settings.ico} · ${t(settings.address)}`;
  return (
    <footer>
      {home ? (
        <a href="#home" className="logo" style={{ color: "var(--paper)" }}><svg viewBox="0 0 245 121"><use href="#awa" /></svg></a>
      ) : (
        <a href={src("/")} className="logo" aria-label="AWA – úvodní stránka"><svg viewBox="0 0 245 121"><use href="#awa" /></svg></a>
      )}
      <p className="company">
        {company}
        {home && <> · <a href={`mailto:${settings.email}`}>{settings.email}</a></>}
      </p>
      <nav className="legal" aria-label="Právní informace">
        <a href={src("/subpages/cookies")} aria-current={current === "cookies" ? "page" : undefined}>
          {home ? "Cookies" : "Zásady cookies"}
        </a>
        <a href={src("/subpages/gdpr")} aria-current={current === "gdpr" ? "page" : undefined}>
          {home ? "GDPR" : "Ochrana osobních údajů (GDPR)"}
        </a>
      </nav>
    </footer>
  );
}
