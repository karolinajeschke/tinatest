import type { Metadata } from "next";
import SiteScript from "@/components/SiteScript";
import "./home.css";

// Converted 1:1 from the static index.html (awa-marketing-sense). Interactivity (menu, scroll
// reveal, booking calendar, form) is the original script in public/js/awa.js.

export const metadata: Metadata = {
  title: "AWA | Prostor v nás a kolem nás",
  description: "AWA je architektonické a konzultační studio pro vědomé bydlení, postavené na vědě a biofilním designu.",
};

// GitHub Pages serves the site under /tinatest, so local files need that prefix.
const B = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <>
      {/* Logo as reusable SVG symbol (recreated from the AwA mark) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="awa" viewBox="0 0 245 121">
          <path fill="currentColor"
            d="M35.75 0 50.25 0 89.25 121 74.75 121ZM74.75 121 116.35 0 125.25 0 167.25 121 152.75 121 120.85 29.09 89.25 121ZM152.75 121 191.5 0 206 0 245 121 230.5 121 198.77 22.57 167.25 121ZM0 75.33 69.51 75.33 69.51 89.17 0 89.17ZM172.41 75.33 225.26 75.33 225.26 89.17 172.41 89.17Z" />
        </symbol>
        <symbol id="awa-m" viewBox="172 112 254 136"><path d="M179 202H248M222 120 260 240 300 120 338 240 378 120 418 240M351 202H405" fill="none" stroke="currentColor" strokeWidth="7" strokeMiterlimit="12" /></symbol>
      </svg>
    
      {/* ================= HERO ================= */}
      <header className="hero" id="home">
        <nav className="nav" id="nav">
          <a href="#home" className="logo" aria-label="AWA home"><svg viewBox="0 0 245 121">
              <use href="#awa" />
            </svg></a>
          <ul>
            <li><a href="#pristup">Přístup</a></li>
            <li><a href="#offer">Služby</a></li>
            {/*li><a href="#work">Reference</a></li*/}
            <li><a href="#o-mne">AWA</a></li>
            <li><a href="#contact">Kontakt</a></li>
          </ul>
          {/* a href="#contact" class="cta-link">Domluvit hovor &rsaquo;</a>*/}
          <button className="burger" id="burger" aria-label="Menu">Menu</button>
        </nav>
    
        <img className="scene" src={`${B}/img/hero_img.jpg`} alt="Obývací pokoj s kuchyní ze světlého dřeva" />
    
        <div className="hero-copy">
          <p className="eyebrow reveal">Architektonický návrh, s holistickou strategií</p>
          <h1 className="reveal"><span>Domov, který vám</span><span>energii dodává,</span><span>ne&nbsp;bere</span></h1>
          <p className="sub reveal">Návrh podle toho, jak funguje vaše tělo a&nbsp;mozek –&nbsp;ne podle posledních trendů.</p>
        </div>
        <div className="hero-side reveal">
          <p>20 min konzultace zdarma.</p>
          <a href="#offer" className="pill">Vybrat termín</a>
        </div>
      </header>
    
      {/* ================= PROBLEM ================= */}
      <section className="outcomes"><div className="khead">
        <span className="label reveal">Když vám prostor přestane sloužit</span>
        <h2 className="reveal">Poznávate se?</h2></div>
        <div className="grid4 grid3">
          <div className="svc reveal">
            <h3>Hezké, ale nefunguje to!</h3>
            <p>„Nechci jen efekt pro oko. Chci řešení podložené tím, jak funguje tělo a&nbsp;mozek.“</p>
          </div>
          <div className="svc reveal">
            <h3>Ani prázdno, ani chaos!</h3>
            <p>„Nechci sterilní ani přehlcený prostor. Hledám útulnost a&nbsp;vizuální klid.“</p>
          </div>
          <div className="svc reveal">
            <h3>Ten hluk mě vyčerpává!</h3>
            <p>„Prostředí kolem mě je hlučné a&nbsp;roztříštěné. Chci, aby mě nevyčerpávalo, ale podporovalo.“</p>
          </div>
          <div className="svc reveal">
            <h3>Doma nedokážu vypnout!</h3>
            <p>„Po celém dni je těžké zpomalit. Jak nastavit prostor, abych mohl vydechnout?“</p>
          </div>
          <div className="svc reveal">
            <h3>Chci domov pro nové já!</h3>
            <p>„Změnil se mi život a&nbsp;domov už neodpovídá tomu, kým se stávám. Chci vlastní oázu.“</p>
          </div>
          <div className="svc reveal">
            <h3>Výkon bez vyčerpání!</h3>
            <p>„Mám plný kalendář a&nbsp;vysoké nasazení. Chci, aby mi prostor dodával energii&nbsp;– ne brzdil.“</p>
          </div>
        </div>
      </section>
    {/* ================= SOLUTION ================= */}
    
      {/* ================= 4K APPROACH ================= */}
      <section className="k4" id="pristup">
        <div className="wrap">
          <div className="khead"><span className="label reveal">Moje řešení</span><h2 className="reveal">Cesta k&nbsp;prostoru, který vám dobíjí energii</h2><p className="reveal">Můj přístup k&nbsp;návrhu stojí na čtyřech krocích.</p></div>
          <div className="kwheel">
            <svg className="klines" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="188" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".6" />
              <circle cx="200" cy="200" r="174" fill="none" stroke="currentColor" strokeOpacity=".6" strokeWidth=".8" />
              <path d="M200 26V158M200 242V374M26 200H158M242 200H374" stroke="currentColor" strokeOpacity=".6" strokeWidth=".6" />
              <g fill="currentColor"><path d="M197 7l7 5-7 5z" /><path d="M383 197l5 7 5-7z" /><path d="M203 383l-7 5 7 5z" /><path d="M7 203l5-7 5 7z" /></g>
            </svg>
            <svg className="kmark" viewBox="0 0 254 136" aria-hidden="true"><use href="#awa-m" /></svg>
            <div className="kq kq1"><span className="kn">Krok I</span><h3>Smysly</h3><p>Prostor nevnímáme jen očima – zažíváme ho celým tělem. Smysly jsou mostem mezi mozkem, nervovou soustavou a&nbsp;prostředím.</p></div>
            <div className="kq kq2"><span className="kn">Krok II</span><h3>Vnitřní krajina</h3><p>Náš nervový systém se řídí vlastními zákonitostmi. Navrhuji tak, aby prostor tělo zbytečně nepřetěžoval.</p></div>
            <div className="kq kq3"><span className="kn">Krok III</span><h3>Cyklus</h3><p>Světlo a&nbsp;prostor propojené s&nbsp;přirozenými cykly dne i&nbsp;roku – pro denní energii i&nbsp;noční regeneraci.</p></div>
            <div className="kq kq4"><span className="kn">Krok IV</span><h3>Biofilní design</h3><p>Přírodní principy převedené do prostoru: tvar, proměnlivost a&nbsp;lidské měřítko, které souzní s&nbsp;tělem.</p></div>
          </div>
          <p className="knote">Jednotlivé kroky na sebe navazují a&nbsp;krok za krokem prohlubují to, jak prostor vnímáte a&nbsp;prožíváte celým svým tělem.</p>
        </div>
      </section>
    
      {/* ================= CLAIM ================= */}
      <section className="claim">
        <p className="reveal">Společně vytváříme prostor, který nejen dobře vypadá, ale má i&nbsp;pozitivní dopad na zdraví, mysl a&nbsp;tělo člověka.</p>
      </section>
    
      {/* ================= OFFER ================= */}
      <section className="offer" id="offer">
        <div className="khead offer-head"><span className="label reveal">Nabídka spolupráce</span><h2 className="reveal">Jak můžeme spolupracovat</h2><p className="reveal">Ceny v&nbsp;Kč</p></div>
        <div className="cards">
          <div className="card reveal">
            <svg className="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10h32v22H22l-8 7v-7H8z" /><path d="M15 19h18M15 25h11" /></svg>
            <span className="time">20 min</span>
            <h3>Strategický hovor</h3>
            <div className="price">Zdarma</div>
            <p>Krátký úvodní rozstřel: kde jste a&nbsp;co potřebujete.</p>
            <a href="#contact" className="label">Rezervovat &rsaquo;</a>
          </div>
          <div className="card reveal">
            <svg className="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M10 20h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" /><path d="M34 22h3a4 4 0 0 1 0 8h-4M8 42h30M17 8c-2 3 2 5 0 8M24 8c-2 3 2 5 0 8" /></svg>
            <span className="time">90 min</span>
            <h3>První setkání</h3>
            <div className="price">1 200 Kč</div>
            <p>Hloubkové setkání nad vaším prostorem a&nbsp;záměrem.</p>
            <a href="#contact" className="label">Rezervovat &rsaquo;</a>
          </div>
          <div className="card reveal featured">
            <svg className="card-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" /><path d="M24 7v34M7 24h34" /><circle cx="24" cy="24" r="4" /></svg>
            <span className="time">4 × 90 min online</span>
            <h3>Program 4K</h3>
            <div className="price">10 000 Kč</div>
            <p>Čtyři online setkání v&nbsp;průběhu 4–5 týdnů.</p>
            <a href="#contact" className="label">Rezervovat &rsaquo;</a>
          </div>
          <div className="card reveal">
            <svg className="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 40 24 10l18 30z" /><path d="M15 40V28h18v12M24 28v12" /></svg>
            <span className="time">Celý proces</span>
            <h3>Návrh</h3>
            <div className="price">od 25 000 Kč</div>
            <p>Architektonický návrh, konzultace a&nbsp;biofilní analýza vašeho prostoru.</p>
            <a href="#contact" className="label">Poptat &rsaquo;</a>
          </div>
        </div>
      </section>
    
    
      
    
      
      {/* ================= ABOUT ME ================= */}
      <section className="me" id="o-mne">
        <div className="khead"><span className="label reveal">Ahoj!</span><h2 className="reveal">Jsem Julie Anna Salavová, architektka.</h2><p className="reveal">Navrhuji domovy, ve&nbsp;kterých si lidé opravdu odpočinou.</p></div>
        <div className="me-split">
          <div className="portrait reveal"><img src={`${B}/img/profile.jpeg`} alt="Ing. arch. Julie Anna Salavová, architektka studia AWA" loading="lazy" /></div>
          <div className="me-text reveal">
            {/* TODO: doplnit údaje v [hranatých závorkách] */}
            <p>Za [X let] praxe jsem navrhovala [typ projektů, např. byty, rodinné domy, chaty]. Při rozhovorech s&nbsp;klienty jsem si všimla, že spousta interiérů vypadá krásně, a&nbsp;přesto v&nbsp;nich lidé nedokážou vypnout. Při navrhování se totiž často zapomíná na to, jak funguje lidské tělo a&nbsp;mozek.</p>
            <p>Proto jsem se vrátila ke studiu [obor / kurz / instituce] a&nbsp;sestavila vlastní metodu. Spojuje architekturu s&nbsp;poznatky z&nbsp;[neurověd / environmentální psychologie / biofilního designu].</p>
            <ul className="creds">
              <li>Ing. arch., [škola]</li>
              <li>[certifikace / studium, např. biofilní design]</li>
              <li>[počet] realizovaných projektů / konzultací</li>
            </ul>
          </div>
        </div>
      </section>
    
      {/* ================= CONTACT ================= */}
      <section className="contact" id="contact">
        <div className="contact-grid">
          <div className="contact-intro">
            <span className="label reveal">Kontakt</span>
            <h2 className="reveal">Domluvte si setkání</h2>
            {/* TODO: doplnit skutečný e-mail (2×: href i text, také v patičce) */}
            <ol className="ways reveal">
              <li><strong>Jen mi napište.</strong> Popište svůj prostor a&nbsp;ozvu se vám e-mailem.</li>
              <li><strong>Nebo si vyberte termín v&nbsp;kalendáři</strong> a&nbsp;rezervujte online schůzku přes Google Meet: Strategický hovor (20&nbsp;min, zdarma) nebo První setkání (90&nbsp;min).</li>
            </ol>
            <p className="intro reveal">Psát můžete i&nbsp;přímo na <a href="mailto:EMAIL@DOPLNIT.cz">EMAIL@DOPLNIT.cz</a>.</p>
          </div>
    
          <div className="booking-col">
            <div className="booking reveal">
              <h4>Online schůzka: vyberte datum a&nbsp;čas</h4>
              <div className="cal" id="cal">
                <div className="cal-nav">
                  <button type="button" id="calPrev" aria-label="Předchozí měsíc">&lsaquo;</button>
                  <span id="calTitle"></span>
                  <button type="button" id="calNext" aria-label="Další měsíc">&rsaquo;</button>
                </div>
                <div className="cal-grid" id="calGrid"></div>
              </div>
              <div className="slots" id="slots">
                <p id="slotsTitle"></p>
                <div className="slot-list" id="slotList"></div>
              </div>
              <p className="tz">Schůzka proběhne online přes Google Meet. Časy jsou v&nbsp;pražském čase (SEČ).</p>
            </div>
            <div className="picked" id="picked">Bez termínu: odešlete jen zprávu. Pro online schůzku si vyberte termín v&nbsp;kalendáři.</div>
          </div>
    
          <form id="form" noValidate>
            <input type="hidden" name="date" id="fDate" />
            <input type="hidden" name="time" id="fTime" />
            <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <select name="service" id="fService" aria-label="Typ online schůzky" hidden>
              <option>Strategický hovor (20 min, zdarma)</option>
              <option>První setkání (90 min)</option>
            </select>
            <input type="text" name="name" autoComplete="name" placeholder="Jméno" required />
            <input type="email" name="email" autoComplete="email" placeholder="E-mail" required />
            <input type="tel" name="phone" autoComplete="tel" placeholder="Telefon (nepovinné)" />
            <textarea name="message" placeholder="Popište svůj prostor a jak se v něm chcete cítit"></textarea>
            <label className="consent"><input type="checkbox" name="consent" required /> Souhlasím se zpracováním osobních údajů za účelem odpovědi na mou poptávku. <a href={`${B}/subpages/gdpr`} target="_blank">Zásady ochrany osobních údajů</a></label>
            <button className="pill send" id="send" type="submit">Odeslat zprávu &rarr;</button>
            <p className="thanks" id="thanks"></p>
          </form>
        </div>
      </section>
    
      {/* ================= WORK ================= */}
      <section className="work" id="work">
    
        <ul className="strip">
          <li><img src={`${B}/img/hero-interior.jpg`} alt="Chata u jezera" loading="lazy" /></li>
          <li><img src={`${B}/img/forest-cabin.jpg`} alt="Chata v lese" loading="lazy" /></li>
          <li><img src={`${B}/img/lake-cabin.jpg`} alt="Chata u jezera" loading="lazy" /></li>
          <li><img src={`${B}/img/hero_img.jpg`} alt="Obývací pokoj s kuchyní ze světlého dřeva" loading="lazy" /></li>
        </ul>
      </section>
    
      <footer>
        <a href="#home" className="logo" style={{ color: "var(--paper)" }}><svg viewBox="0 0 245 121">
            <use href="#awa" />
          </svg></a>
        <p className="company">Ing. arch. Julie Anna Salavová · IČO 09317678 · Kaprova 42/14, 110&nbsp;00 Praha&nbsp;1 · <a href="mailto:EMAIL@DOPLNIT.cz">EMAIL@DOPLNIT.cz</a></p>
        <nav className="legal" aria-label="Právní informace">
          <a href={`${B}/subpages/cookies`}>Cookies</a>
          <a href={`${B}/subpages/gdpr`}>GDPR</a>
        </nav>
      </footer>      <SiteScript />
    </>
  );
}
