import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů | AWA",
  description: "Jak studio AWA zpracovává osobní údaje z rezervačního formuláře.",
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
    
      {/* TODO before launch: replace every .todo placeholder with the client's real details and remove the highlight. */}
      <main className="legal-page">
        <div className="inner">
          <span className="label">Právní informace</span>
          <h1>Ochrana osobních údajů</h1>
          <p className="updated">Platné od <span className="todo">[datum spuštění webu]</span></p>
    
          <p>Na tomto webu zpracovávám osobní údaje jen v&nbsp;rozsahu nutném k&nbsp;tomu, abych vám mohla odpovědět a&nbsp;domluvit s&nbsp;vámi setkání. Zpracování se řídí nařízením (EU) 2016/679 (GDPR) a&nbsp;zákonem č.&nbsp;110/2019&nbsp;Sb., o&nbsp;zpracování osobních údajů.</p>
    
          <h2>Správce osobních údajů</h2>
          <p>
            Ing. arch. Julie Anna Salavová<br />
            IČO: 09317678<br />
            Sídlo: Kaprova 42/14, 110&nbsp;00 Praha&nbsp;1<br />
            Fyzická osoba zapsaná v&nbsp;živnostenském rejstříku<br />
            E-mail: <a href="mailto:[e-mail]" className="todo">[e-mail]</a>
          </p>
    
          <h2>Jaké údaje zpracovávám</h2>
          <p>Údaje, které vyplníte v&nbsp;rezervačním formuláři:</p>
          <ul>
            <li>jméno a&nbsp;e-mail,</li>
            <li>telefon, pokud ho uvedete,</li>
            <li>vybraný termín, typ setkání a&nbsp;text vaší zprávy.</li>
          </ul>
          <p>Do zprávy prosím neuvádějte citlivé údaje (například o&nbsp;zdraví), pokud to není nutné.</p>
    
          <h2>Proč a na jakém základě</h2>
          <p>Údaje použiji pouze k&nbsp;odpovědi na vaši poptávku, potvrzení termínu a&nbsp;přípravě setkání. Právním základem je váš souhlas (čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;a GDPR), který udělujete zaškrtnutím políčka ve formuláři, a&nbsp;jednání o&nbsp;uzavření smlouvy na vaši žádost (čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;b GDPR). Údaje nepoužívám k&nbsp;marketingu ani je neprodávám.</p>
    
          <h2>Jak dlouho údaje uchovávám</h2>
          <p>Nejdéle 12 měsíců od posledního kontaktu. Pokud spolu uzavřeme smlouvu, uchovávám údaje po dobu jejího plnění a&nbsp;poté po dobu, kterou vyžadují právní předpisy (například účetní a&nbsp;daňové).</p>
    
          <h2>Kdo k údajům má přístup</h2>
          <p>Údaje zpracovávám sama. Technicky je zpracovávají také poskytovatelé, kteří zajišťují provoz webu a&nbsp;e-mailu:</p>
          <ul>
            <li>hosting webu: <span className="todo">[poskytovatel, např. Netlify / Cloudflare]</span>,</li>
            <li>odeslání formuláře: <span className="todo">[služba, např. Formspree / Netlify Forms]</span>,</li>
            <li>e-mailová schránka: <span className="todo">[poskytovatel e-mailu]</span>.</li>
          </ul>
          <p>Údaje nepředávám dalším osobám, pokud mi to neukládá zákon.</p>
    
          <h2>Vaše práva</h2>
          <p>Máte právo:</p>
          <ul>
            <li>kdykoli odvolat souhlas, aniž by tím bylo dotčeno zpracování před odvoláním,</li>
            <li>požádat o&nbsp;přístup ke svým údajům, jejich opravu nebo výmaz,</li>
            <li>požádat o&nbsp;omezení zpracování a&nbsp;vznést námitku,</li>
            <li>získat své údaje ve strojově čitelné podobě (přenositelnost),</li>
            <li>podat stížnost u&nbsp;Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170&nbsp;00 Praha&nbsp;7, <a href="https://uoou.gov.cz" target="_blank" rel="noopener">uoou.gov.cz</a>.</li>
          </ul>
          <p>Pro uplatnění práv mi stačí napsat na <a href="mailto:[e-mail]" className="todo">[e-mail]</a>. Odpovím nejpozději do 30 dnů.</p>
    
          <h2>Cookies</h2>
          <p>Jak web pracuje s&nbsp;cookies, popisují <a href={`${B}/subpages/cookies`}>zásady cookies</a>.</p>
        </div>
      </main>
    
      <footer>
        <a href={`${B}/`} className="logo" aria-label="AWA – úvodní stránka"><svg viewBox="0 0 245 121">
            <use href="#awa" />
          </svg></a>
        <p className="company">Ing. arch. Julie Anna Salavová · IČO 09317678 · Kaprova 42/14, 110&nbsp;00 Praha&nbsp;1</p>
        <nav className="legal" aria-label="Právní informace">
          <a href={`${B}/subpages/cookies`}>Zásady cookies</a>
          <a href={`${B}/subpages/gdpr`} aria-current="page">Ochrana osobních údajů (GDPR)</a>
        </nav>
      </footer>
    </>
  );
}
