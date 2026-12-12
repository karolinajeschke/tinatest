import type { Metadata } from "next";
import Footer from "@/components/Footer";
import OfferIcon from "@/components/OfferIcon";
import SiteScript from "@/components/SiteScript";
import { homepage as c, settings, src, t } from "@/lib/content";
import "./home.css";

// Homepage of the AWA site. Texts and photos come from content/homepage.json (edited in TinaCMS),
// layout and markup stay here. Interactivity (menu, scroll reveal, booking calendar, form) is the
// original script in public/js/awa.js; it relies on the ids and classes below.

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
};

const roman = ["I", "II", "III", "IV"];

export default function Home() {
  const { hero, problems, approach, offer, about, contact } = c;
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
            <li><a href="#o-mne">AWA</a></li>
            <li><a href="#contact">Kontakt</a></li>
          </ul>
          <button className="burger" id="burger" aria-label="Menu">Menu</button>
        </nav>

        <img className="scene" src={src(hero.image)} alt={hero.imageAlt ?? ""} />

        <div className="hero-copy">
          {hero.eyebrow && <p className="eyebrow reveal">{t(hero.eyebrow)}</p>}
          <h1 className="reveal">{(hero.titleLines ?? []).map((line, i) => <span key={i}>{t(line)}</span>)}</h1>
          {hero.sub && <p className="sub reveal">{t(hero.sub)}</p>}
        </div>
        <div className="hero-side reveal">
          {hero.sideText && <p>{t(hero.sideText)}</p>}
          <a href="#offer" className="pill">{hero.button}</a>
        </div>
      </header>

      {/* ================= PROBLEM ================= */}
      <section className="outcomes">
        <div className="khead">
          {problems.label && <span className="label reveal">{t(problems.label)}</span>}
          <h2 className="reveal">{t(problems.title)}</h2>
        </div>
        <div className="grid4 grid3">
          {(problems.items ?? []).map((item, i) => (
            <div className="svc reveal" key={i}>
              <h3>{t(item.title)}</h3>
              {item.quote && <p>„{t(item.quote)}“</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ================= 4K APPROACH ================= */}
      <section className="k4" id="pristup">
        <div className="wrap">
          <div className="khead">
            {approach.label && <span className="label reveal">{t(approach.label)}</span>}
            <h2 className="reveal">{t(approach.title)}</h2>
            {approach.intro && <p className="reveal">{t(approach.intro)}</p>}
          </div>
          <div className="kwheel">
            <svg className="klines" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="188" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".6" />
              <circle cx="200" cy="200" r="174" fill="none" stroke="currentColor" strokeOpacity=".6" strokeWidth=".8" />
              <path d="M200 26V158M200 242V374M26 200H158M242 200H374" stroke="currentColor" strokeOpacity=".6" strokeWidth=".6" />
              <g fill="currentColor"><path d="M197 7l7 5-7 5z" /><path d="M383 197l5 7 5-7z" /><path d="M203 383l-7 5 7 5z" /><path d="M7 203l5-7 5 7z" /></g>
            </svg>
            <svg className="kmark" viewBox="0 0 254 136" aria-hidden="true"><use href="#awa-m" /></svg>
            {/* The wheel has four quadrants: only the first 4 steps are shown. */}
            {(approach.steps ?? []).slice(0, 4).map((step, i) => (
              <div className={`kq kq${i + 1}`} key={i}>
                <span className="kn">Krok {roman[i]}</span>
                <h3>{t(step.title)}</h3>
                {step.text && <p>{t(step.text)}</p>}
              </div>
            ))}
          </div>
          {approach.note && <p className="knote">{t(approach.note)}</p>}
        </div>
      </section>

      {/* ================= CLAIM ================= */}
      <section className="claim">
        <p className="reveal">{t(c.claim)}</p>
      </section>

      {/* ================= OFFER ================= */}
      <section className="offer" id="offer">
        <div className="khead offer-head">
          {offer.label && <span className="label reveal">{t(offer.label)}</span>}
          <h2 className="reveal">{t(offer.title)}</h2>
          {offer.note && <p className="reveal">{t(offer.note)}</p>}
        </div>
        <div className="cards">
          {(offer.cards ?? []).map((card, i) => (
            <div className={`card reveal${card.featured ? " featured" : ""}`} key={i}>
              <OfferIcon name={card.icon} />
              {card.time && <span className="time">{t(card.time)}</span>}
              <h3>{t(card.title)}</h3>
              {card.price && <div className="price">{t(card.price)}</div>}
              {card.text && <p>{t(card.text)}</p>}
              {/* data-service: which online meeting the booking form preselects (see awa.js). */}
              <a
                href="#contact"
                className="label"
                data-service={card.booking && card.booking !== "none" ? card.booking : undefined}
              >
                {card.link} &rsaquo;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ME ================= */}
      <section className="me" id="o-mne">
        <div className="khead">
          {about.label && <span className="label reveal">{t(about.label)}</span>}
          <h2 className="reveal">{t(about.title)}</h2>
          {about.intro && <p className="reveal">{t(about.intro)}</p>}
        </div>
        <div className="me-split">
          <div className="portrait reveal"><img src={src(about.image)} alt={about.imageAlt ?? ""} loading="lazy" /></div>
          <div className="me-text reveal">
            {(about.paragraphs ?? []).map((p, i) => <p key={i}>{t(p)}</p>)}
            {(about.credentials ?? []).length > 0 && (
              <ul className="creds">
                {about.credentials!.map((item, i) => <li key={i}>{t(item)}</li>)}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="contact" id="contact">
        <div className="contact-grid">
          <div className="contact-intro">
            {contact.label && <span className="label reveal">{t(contact.label)}</span>}
            <h2 className="reveal">{t(contact.title)}</h2>
            {/* awa.js lines the calendar up with the 2nd item of this list (when there is one). */}
            <ol className="ways reveal">
              {(contact.ways ?? []).map((way, i) => (
                <li key={i}><strong>{t(way.lead)}</strong> {t(way.text)}</li>
              ))}
            </ol>
            <p className="intro reveal">
              {t(contact.emailIntro)} <a href={`mailto:${settings.email}`}>{settings.email}</a>.
            </p>
          </div>

          {/* Booking calendar and form: texts stay in code, awa.js changes them as you pick a slot. */}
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
            {/* Option texts must start with the meeting names in apps-script/Code.gs (DURATIONS). */}
            <select name="service" id="fService" aria-label="Typ online schůzky" hidden>
              <option>Strategický hovor (20 min, zdarma)</option>
              <option>První setkání (90 min)</option>
            </select>
            <input type="text" name="name" autoComplete="name" placeholder="Jméno" required />
            <input type="email" name="email" autoComplete="email" placeholder="E-mail" required />
            <input type="tel" name="phone" autoComplete="tel" placeholder="Telefon (nepovinné)" />
            <textarea name="message" placeholder="Popište svůj prostor a jak se v něm chcete cítit"></textarea>
            <label className="consent"><input type="checkbox" name="consent" required /> Souhlasím se zpracováním osobních údajů za účelem odpovědi na mou poptávku. <a href={src("/subpages/gdpr")} target="_blank">Zásady ochrany osobních údajů</a></label>
            <button className="pill send" id="send" type="submit">Odeslat zprávu &rarr;</button>
            <p className="thanks" id="thanks"></p>
          </form>
        </div>
      </section>

      {/* ================= WORK ================= */}
      {(c.gallery ?? []).length > 0 && (
        <section className="work" id="work">
          <ul className="strip">
            {c.gallery!.map((photo, i) => (
              <li key={i}><img src={src(photo.image)} alt={photo.alt ?? ""} loading="lazy" /></li>
            ))}
          </ul>
        </section>
      )}

      <Footer home />
      <SiteScript />
    </>
  );
}
