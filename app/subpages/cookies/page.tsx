import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zásady cookies | AWA",
  description: "Jak web studia AWA pracuje s cookies.",
};

const B = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Page() {
  return (
    <>
    
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="awa" viewBox="0 0 245 121">
          <path fill="currentColor"
            d="M35.75 0 50.25 0 89.25 121 74.75 121ZM74.75 121 116.35 0 125.25 0 167.25 121 152.75 121 120.85 29.09 89.25 121ZM152.75 121 191.5 0 206 0 245 121 230.5 121 198.77 22.57 167.25 121ZM0 75.33 69.51 75.33 69.51 89.17 0 89.17ZM172.41 75.33 225.26 75.33 225.26 89.17 172.41 89.17Z" />
        </symbol>
      </svg>
    
      <nav className="nav">
        <a href={`${B}/`} className="logo" aria-label="AWA – úvodní stránka"><svg viewBox="0 0 245 121">
            <use href="#awa" />
          </svg></a>
        <a href={`${B}/`}>&lsaquo; Zpět na web</a>
      </nav>
    
      {/* If analytics, embedded maps/videos or any other tracking is added later, this page must be
           rewritten and a cookie consent banner added before those scripts load. */}
      <main className="legal-page">
        <div className="inner">
          <span className="label">Právní informace</span>
          <h1>Zásady cookies</h1>
          <p className="updated">Platné od <span className="todo">[datum spuštění webu]</span></p>
    
          <h2>Co jsou cookies</h2>
          <p>Cookies jsou malé textové soubory, které si web může uložit ve vašem prohlížeči, aby si například zapamatoval nastavení nebo měřil návštěvnost.</p>
    
          <h2>Jak je používá tento web</h2>
          <p>Tento web <strong>nepoužívá žádné cookies</strong> ani podobné technologie (například local storage). Neměří návštěvnost, nezobrazuje reklamu a&nbsp;nesleduje vás napříč weby. Proto po vás nežádá souhlas s&nbsp;cookies.</p>
          <ul>
            <li>Písma a&nbsp;obrázky se načítají přímo z&nbsp;tohoto webu, ne ze služeb třetích stran.</li>
            <li>Rezervační kalendář běží jen ve vašem prohlížeči a&nbsp;nic si neukládá.</li>
            <li>Údaje z&nbsp;rezervačního formuláře zpracovávám podle <a href={`${B}/subpages/gdpr`}>zásad ochrany osobních údajů</a>.</li>
          </ul>
    
          <h2>Technické záznamy serveru</h2>
          <p>Poskytovatel hostingu může z&nbsp;bezpečnostních důvodů krátkodobě uchovávat technické záznamy o&nbsp;přístupu (například IP adresu a&nbsp;čas návštěvy). Tyto záznamy nepoužívám k&nbsp;vaší identifikaci.</p>
    
          <h2>Jak cookies spravovat</h2>
          <p>Cookies můžete kdykoli zablokovat nebo smazat v&nbsp;nastavení svého prohlížeče. Na fungování tohoto webu to nemá vliv.</p>
    
          <h2>Kontakt</h2>
          <p>S&nbsp;dotazy se obraťte na správce webu uvedeného v&nbsp;<a href={`${B}/subpages/gdpr`}>zásadách ochrany osobních údajů</a>.</p>
        </div>
      </main>
    
      <footer>
        <a href={`${B}/`} className="logo" aria-label="AWA – úvodní stránka"><svg viewBox="0 0 245 121">
            <use href="#awa" />
          </svg></a>
        <p className="company">Ing. arch. Julie Anna Salavová · IČO 09317678 · Kaprova 42/14, 110&nbsp;00 Praha&nbsp;1</p>
        <nav className="legal" aria-label="Právní informace">
          <a href={`${B}/subpages/cookies`} aria-current="page">Zásady cookies</a>
          <a href={`${B}/subpages/gdpr`}>Ochrana osobních údajů (GDPR)</a>
        </nav>
      </footer>
    </>
  );
}
