// Main app composer for M&A Nail Design
const { useState: aS, useEffect: aE } = React;

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#d4a857",
  "navyDepth": "#0a1929",
  "fontDisplay": "Cormorant Garamond",
  "showLines": true,
  "compact": false
}/*EDITMODE-END*/;

function App() {
  const [lang, setLang] = aS(localStorage.getItem("ma_lang") || "fr");
  const [page, setPage] = aS("home");
  const [user, setUser] = aS(null);
  const [liked, setLiked] = aS([]);
  const [toast, setToast] = aS("");
  const [pickedService, setPickedService] = aS(null);
  const [pickedStyle, setPickedStyle] = aS(null);
  const [settings, setSettings] = aS({ email: true, sms: true, news: false });
  const [tweaks, setTweak] = window.useTweaks ? window.useTweaks(TWEAKS_DEFAULTS) : [TWEAKS_DEFAULTS, () => {}];

  const t = useT(lang);

  aE(() => { localStorage.setItem("ma_lang", lang); }, [lang]);

  // Apply tweak vars
  aE(() => {
    document.documentElement.style.setProperty("--gold-0", tweaks.accentColor);
    document.documentElement.style.setProperty("--navy-1", tweaks.navyDepth);
    document.documentElement.style.setProperty("--font-display", `"${tweaks.fontDisplay}", Georgia, serif`);
  }, [tweaks]);

  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const toggleLike = (id) => setLiked((ls) => ls.includes(id) ? ls.filter((x) => x !== id) : [...ls, id]);

  const onPickService = (s) => { setPickedService(s); navigate("booking"); };
  const onPickStyle = (s) => { setPickedStyle(s); navigate("style-detail"); };

  const onBuyGift = (amount) => { setToast(`${amount}€ — ${lang === "fr" ? "carte ajoutée au panier" : lang === "ro" ? "card adăugat în coș" : "card added to cart"}`); };

  const navItems = [
    ["home", "nav_home"], ["services", "nav_services"], ["gallery", "nav_gallery"],
    ["booking", "nav_booking"], ["about", "nav_about"], ["journal", "nav_journal"],
    ["contact", "nav_contact"],
  ];

  return (
    <>
      {tweaks.showLines && <BackgroundLines />}

      <header className="site-header">
        <div className="site-header__inner">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate("home"); }} className="brand">
            <LogoMark size={42} color={tweaks.accentColor} />
            <div>
              M&A
              <small>NAIL DESIGN</small>
            </div>
          </a>
          <nav className="nav">
            {navItems.map(([id, key]) => (
              <button key={id} className={page === id ? "active" : ""} onClick={() => navigate(id)}>{t(key)}</button>
            ))}
          </nav>
          <div className="header-right">
            <div className="lang-switch">
              {["fr", "ro", "en"].map((l) => (
                <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate("account")} title={t("nav_account")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 21 Q4 14 12 14 Q20 14 20 21" /></svg>
              <span style={{ display: "none" }}>{t("nav_account")}</span>
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate("settings")} title={t("settings_title")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        {page === "home" && (
          <>
            <HeroSection lang={lang} navigate={navigate} />
            <ServicesSection lang={lang} navigate={navigate} onPickService={onPickService} />
            <GallerySection lang={lang} navigate={navigate} liked={liked} toggleLike={toggleLike} onPickStyle={onPickStyle} />
            <ReviewsSection lang={lang} />
            <InstagramSection lang={lang} />
            <ContactSection lang={lang} />
          </>
        )}
        {page === "services" && <ServicesSection lang={lang} navigate={navigate} onPickService={onPickService} />}
        {page === "gallery" && <GallerySection lang={lang} navigate={navigate} liked={liked} toggleLike={toggleLike} onPickStyle={onPickStyle} />}
        {page === "booking" && <BookingSection lang={lang} preselectedService={pickedService} onBooked={() => setToast(t("booked"))} />}
        {page === "about" && <AboutSection lang={lang} />}
        {page === "contact" && <ContactSection lang={lang} />}
        {page === "journal" && <BlogSection lang={lang} />}
        {page === "gift" && <GiftSection lang={lang} onBuy={onBuyGift} />}
        {page === "account" && <AccountSection lang={lang} user={user} setUser={setUser} />}
        {page === "settings" && <SettingsSection lang={lang} setLang={setLang} settings={settings} setSettings={setSettings} />}
        {page === "style-detail" && pickedStyle && <StyleDetail lang={lang} style={pickedStyle} navigate={navigate} onBook={() => navigate("booking")} />}
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}>
              <LogoMark size={42} color={tweaks.accentColor} />
              <div>M&A<small>NAIL DESIGN</small></div>
            </div>
            <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--fg-1)", maxWidth: 320, lineHeight: 1.6, fontSize: 15 }}>{t("foot_tag")}</p>
          </div>
          <div>
            <h5>{t("foot_explore")}</h5>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("services"); }}>{t("nav_services")}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("gallery"); }}>{t("nav_gallery")}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("booking"); }}>{t("nav_booking")}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("gift"); }}>{t("gift_title")}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("journal"); }}>{t("nav_journal")}</a></li>
            </ul>
          </div>
          <div>
            <h5>{t("foot_visit")}</h5>
            <ul>
              <li>Nantes, France</li>
              <li>{t("contact_hours_v")}</li>
              <li>06 28 79 96 30</li>
              <li>07 66 65 99 37</li>
              <li>designnail469@gmail.com</li>
            </ul>
          </div>
          <div>
            <h5>{t("foot_follow")}</h5>
            <ul>
              <li><a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="https://maps.google.com" target="_blank" rel="noopener">Google Maps</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("contact"); }}>{t("nav_contact")}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 M&A Nail Design · {t("foot_rights")}</div>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#">{t("foot_legal")}</a>
            <a href="#">{t("foot_privacy")}</a>
          </div>
        </div>
      </footer>

      <ChatBot lang={lang} navigate={navigate} onPickStyle={onPickStyle} />

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection title={lang === "fr" ? "Apparence" : lang === "ro" ? "Aspect" : "Appearance"}>
            <window.TweakColor label={lang === "fr" ? "Couleur accent" : lang === "ro" ? "Culoare accent" : "Accent color"} value={tweaks.accentColor} onChange={(v) => setTweak("accentColor", v)} />
            <window.TweakColor label={lang === "fr" ? "Bleu marine" : lang === "ro" ? "Bleu marin" : "Navy depth"} value={tweaks.navyDepth} onChange={(v) => setTweak("navyDepth", v)} />
            <window.TweakSelect label={lang === "fr" ? "Police display" : lang === "ro" ? "Font titluri" : "Display font"} value={tweaks.fontDisplay} onChange={(v) => setTweak("fontDisplay", v)} options={[{value:"Cormorant Garamond",label:"Cormorant"},{value:"Playfair Display",label:"Playfair"},{value:"DM Serif Display",label:"DM Serif"},{value:"Italiana",label:"Italiana"}]} />
            <window.TweakToggle label={lang === "fr" ? "Lignes décoratives" : lang === "ro" ? "Linii decorative" : "Decorative lines"} value={tweaks.showLines} onChange={(v) => setTweak("showLines", v)} />
          </window.TweakSection>
          <window.TweakSection title={lang === "fr" ? "Navigation" : lang === "ro" ? "Navigare" : "Navigation"}>
            <window.TweakRadio label="Lang" value={lang} onChange={setLang} options={[{value:"fr",label:"FR"},{value:"ro",label:"RO"},{value:"en",label:"EN"}]} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
              {[["home","Home"],["services","Services"],["gallery","Gallery"],["booking","Booking"],["about","About"],["journal","Blog"],["gift","Gift"],["account","Account"],["settings","Settings"]].map(([id,label]) => (
                <button key={id} onClick={() => navigate(id)} className="btn btn-ghost btn-sm" style={{ fontSize: 10, padding: "6px 8px" }}>{label}</button>
              ))}
            </div>
          </window.TweakSection>
        </window.TweaksPanel>
      )}

      <Toast message={toast} onDone={() => setToast("")} />
    </>
  );
}

// Style detail (when clicking a gallery item or chat suggestion)
function StyleDetail({ lang, style, navigate, onBook }) {
  const t = useT(lang);
  return (
    <section className="section" data-screen-label="13 Style detail">
      <button className="btn btn-ghost btn-sm" onClick={() => navigate("gallery")} style={{ marginBottom: 32 }}>← {t("back")}</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="style-detail-grid">
        <div style={{ aspectRatio: "3/4", border: "1px solid var(--gold-0)", padding: 24, background: "var(--navy-2)" }}>
          <NailArtTile colors={style.colors} variant={style.id} size="100%" />
        </div>
        <div>
          <div className="eyebrow left">{style.tag} · {style.occasion}</div>
          <h2 className="serif" style={{ marginTop: 16 }}>{style.name}</h2>
          <p style={{ marginTop: 24, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 19, color: "var(--fg-1)", lineHeight: 1.6 }}>
            {lang === "fr" ? "Un style sur-mesure, exécuté avec précision dans notre salon de Nantes." : lang === "ro" ? "Un stil personalizat, executat cu precizie în salonul nostru din Nantes." : "A custom style, executed with precision in our Nantes studio."}
          </p>
          <div style={{ marginTop: 32, padding: "20px 0", borderTop: "1px solid var(--bd-light)", borderBottom: "1px solid var(--bd-light)", display: "flex", gap: 32 }}>
            <div><div className="label">{t("starting_from")}</div><div className="serif tabular" style={{ fontSize: 32, color: "var(--gold-0)", marginTop: 4 }}>45€</div></div>
            <div><div className="label">{t("duration_min")}</div><div className="serif tabular" style={{ fontSize: 32, marginTop: 4 }}>~90</div></div>
          </div>
          <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
            <button className="btn btn-primary" onClick={onBook}>{t("hero_cta_book")}</button>
            <button className="btn btn-ghost" onClick={() => navigate("gallery")}>{lang === "fr" ? "Voir d'autres styles" : lang === "ro" ? "Vezi alte stiluri" : "See other styles"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
