// More sections: About, Instagram, Reviews, Contact, Gift, Blog, Account, Settings
const { useState: uS3, useEffect: uE3, useRef: uR3 } = React;

// === ABOUT ===
function AboutSection({ lang }) {
  const t = useT(lang);
  const team = window.SALON_DATA.team;
  return (
    <section className="section" data-screen-label="05 About">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", marginBottom: 80 }} className="about-split">
        <div>
          <div className="eyebrow left">{t("about_eyebrow")}</div>
          <h2 className="serif" style={{ marginTop: 16 }}>{t("about_title")}</h2>
          <p style={{ marginTop: 24, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 19, color: "var(--fg-1)", lineHeight: 1.6 }}>{t("about_p1")}</p>
          <p style={{ marginTop: 16, fontSize: 15, color: "var(--fg-1)", lineHeight: 1.7 }}>{t("about_p2")}</p>
          <div style={{ marginTop: 32, display: "flex", gap: 24, flexWrap: "wrap" }}>
            <div><div className="serif tabular" style={{ fontSize: 36, color: "var(--gold-0)" }}>2400+</div><div className="label" style={{ marginTop: 4 }}>{t("hero_meta_2")}</div></div>
            <div style={{ width: 1, background: "var(--bd-gold)" }} />
            <div><div className="serif tabular" style={{ fontSize: 36, color: "var(--gold-0)" }}>4.9</div><div className="label" style={{ marginTop: 4 }}>★ Google</div></div>
            <div style={{ width: 1, background: "var(--bd-gold)" }} />
            <div><div className="serif tabular" style={{ fontSize: 36, color: "var(--gold-0)" }}>8</div><div className="label" style={{ marginTop: 4 }}>{t("hero_meta_1")}</div></div>
          </div>
        </div>
        <div style={{ aspectRatio: "4/5", border: "1px solid var(--gold-0)", padding: 16, position: "relative" }}>
          <div style={{ width: "100%", height: "100%", background: "var(--navy-2)", display: "grid", placeItems: "center" }}>
            <NailArtTile colors={["#fdfaf3", "#d4a857", "#0a1929"]} variant={4} size="80%" />
          </div>
          {/* corner decorations */}
          <svg style={{ position: "absolute", top: -8, left: -8, width: 24, height: 24 }} viewBox="0 0 24 24"><path d="M0 12 L12 0 M0 6 L6 0 M0 18 L18 0" stroke="#d4a857" strokeWidth="1" fill="none" /></svg>
          <svg style={{ position: "absolute", bottom: -8, right: -8, width: 24, height: 24 }} viewBox="0 0 24 24"><path d="M24 12 L12 24 M24 18 L18 24 M24 6 L6 24" stroke="#d4a857" strokeWidth="1" fill="none" /></svg>
        </div>
      </div>

      <h3 className="serif" style={{ textAlign: "center", marginBottom: 40 }}>{t("about_team_title")}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
        {team.map((m) => (
          <div key={m.id} className="card cornered" style={{ padding: 32, textAlign: "center" }}>
            <span className="corner-tl" /><span className="corner-br" />
            <div style={{ width: 96, height: 96, margin: "0 auto 20px", borderRadius: 999, border: "1px solid var(--gold-0)", display: "grid", placeItems: "center", background: "var(--navy-2)", fontFamily: "var(--font-display)", fontSize: 32, color: "var(--gold-0)" }}>{m.name[0]}</div>
            <div className="serif" style={{ fontSize: 24 }}>{m.name}</div>
            <div className="label" style={{ marginTop: 6 }}>{m.role}</div>
            <div style={{ marginTop: 16, fontSize: 13, color: "var(--fg-2)" }}><span className="tabular">{m.years}</span> {lang === "ro" ? "ani" : lang === "en" ? "years" : "ans"} · {m.instagram}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === INSTAGRAM ===
function InstagramSection({ lang }) {
  const t = useT(lang);
  const tiles = window.SALON_DATA.gallery.slice(0, 8);
  return (
    <section className="section tight" data-screen-label="06 Instagram">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 32 }}>
        <div>
          <div className="eyebrow left">{t("ig_eyebrow")}</div>
          <h2 className="serif" style={{ marginTop: 12 }}>{t("ig_title")}</h2>
          <p style={{ marginTop: 12, color: "var(--fg-2)", maxWidth: 520 }}>{t("ig_lead")}</p>
        </div>
        <a href="https://instagram.com" target="_blank" rel="noopener" className="btn btn-ghost">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>
          {t("ig_follow")}
        </a>
      </div>
      <div className="ig-grid">
        {tiles.map((tile) => (
          <div key={tile.id} className="ig-tile">
            <div style={{ width: "100%", height: "100%" }}>
              <NailArtTile colors={tile.colors} variant={tile.id} />
            </div>
            <div className="ig-tile__overlay">
              <div className="ig-tile__stats">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <HeartIcon filled size={14} /> {Math.floor(120 + tile.id * 47 % 800)}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                  {Math.floor(8 + tile.id * 13 % 80)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === REVIEWS ===
function ReviewsSection({ lang }) {
  const t = useT(lang);
  const reviews = window.SALON_DATA.reviews;
  return (
    <section className="section" data-screen-label="07 Reviews">
      <SectionHead eyebrow={t("reviews_eyebrow")} title={t("reviews_title")} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {reviews.map((r, i) => (
          <div key={i} className="review">
            <Stars n={r.stars} />
            <div className="review__quote">« {r.quote[lang]} »</div>
            <div className="review__author"><strong>{r.name}</strong>{r.date[lang]}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 40, color: "var(--fg-2)" }}>
        <a href="#" className="btn-link">Google · 4.9 ★ · 248 avis</a>
      </div>
    </section>
  );
}

// === CONTACT ===
function ContactSection({ lang }) {
  const t = useT(lang);
  return (
    <section className="section" data-screen-label="08 Contact">
      <SectionHead eyebrow={t("contact_eyebrow")} title={t("contact_title")} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 1, background: "var(--bd-gold)", border: "1px solid var(--bd-gold)" }} className="contact-grid">
        <div style={{ background: "var(--navy-1)", padding: 40 }}>
          <div style={{ display: "grid", gap: 28 }}>
            <ContactRow label={t("contact_address")} value={<>M&A Nail Design<br />Nantes, 44000<br />France</>} />
            <ContactRow label={t("contact_hours")} value={<>{t("contact_hours_v")}<br /><span style={{ color: "var(--fg-3)" }}>Dim · {lang === "fr" ? "fermé" : lang === "ro" ? "închis" : "closed"}</span></>} />
            <ContactRow label={t("contact_phone")} value={<>06 28 79 96 30<br />07 66 65 99 37</>} />
            <ContactRow label={t("contact_email")} value="designnail469@gmail.com" />
            <ContactRow label="Instagram" value="@nailsdesign_madaetana" />
          </div>
        </div>
        <div style={{ background: "var(--navy-1)", padding: 0, position: "relative" }}>
          <div className="map-frame" style={{ width: "100%", height: "100%", aspectRatio: "auto", border: "none" }}>
            <svg width="100%" height="100%" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
              {/* abstract street map */}
              <rect width="600" height="400" fill="#0f2238" />
              <g stroke="#163049" strokeWidth="1" fill="none" opacity="0.8">
                <path d="M0 80 L600 100" /><path d="M0 200 L600 220" /><path d="M0 320 L600 300" />
                <path d="M120 0 L130 400" /><path d="M280 0 L290 400" /><path d="M420 0 L440 400" />
                <path d="M50 0 Q60 200 100 400" /><path d="M520 0 Q540 180 580 400" />
              </g>
              <g stroke="#1f3d5c" strokeWidth="0.5" fill="none">
                {Array.from({ length: 30 }).map((_, i) => (
                  <rect key={i} x={50 + (i % 6) * 90} y={40 + Math.floor(i / 6) * 70} width={20 + (i * 13 % 30)} height={15 + (i * 7 % 25)} />
                ))}
              </g>
              {/* pin */}
              <g transform="translate(300 200)">
                <circle r="40" fill="#d4a857" opacity="0.15" />
                <circle r="20" fill="#d4a857" opacity="0.3" />
                <path d="M0 -10 Q-12 -10 -12 2 Q-12 14 0 26 Q12 14 12 2 Q12 -10 0 -10 Z" fill="#d4a857" />
                <circle r="4" cy="2" fill="#0a1929" />
              </g>
              <text x="320" y="200" fill="#fdfaf3" fontFamily="Cormorant Garamond, serif" fontSize="14">M&amp;A Nail Design</text>
            </svg>
          </div>
          <div style={{ position: "absolute", bottom: 16, right: 16 }}>
            <a href="https://maps.google.com" target="_blank" rel="noopener" className="btn btn-primary btn-sm">{t("contact_directions")} →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, value }) {
  return (
    <div>
      <div className="label" style={{ marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 16, lineHeight: 1.6, color: "var(--fg-0)" }}>{value}</div>
    </div>
  );
}

// === GIFT CARDS ===
function GiftSection({ lang, onBuy }) {
  const t = useT(lang);
  const cards = [50, 80, 120, 200];
  return (
    <section className="section" data-screen-label="09 Gift">
      <SectionHead eyebrow={t("gift_eyebrow")} title={t("gift_title")} lead={t("gift_lead")} />
      <div className="gift-grid">
        {cards.map((amount) => (
          <div key={amount} className="gift-card" onClick={() => onBuy(amount)}>
            <svg viewBox="0 0 200 30" style={{ position: "absolute", top: 0, left: 0, right: 0, opacity: 0.4 }}>
              <path d="M0 15 L40 5 L80 15 L120 5 L160 15 L200 5" stroke="#d4a857" strokeWidth="0.5" fill="none" />
            </svg>
            <div>
              <div className="label">M&A Nail Design</div>
              <div style={{ marginTop: 8, fontFamily: "var(--font-display)", fontSize: 14, color: "var(--fg-2)", fontStyle: "italic" }}>Une équipe dédiée à votre beauté.</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <div style={{ fontSize: 10, letterSpacing: "0.18em", color: "var(--fg-3)", textTransform: "uppercase" }}>{t("gift_buy")}</div>
                <div className="gift-card__amount tabular">{amount}€</div>
              </div>
              <LogoMark size={48} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === BLOG ===
function BlogSection({ lang }) {
  const t = useT(lang);
  const posts = window.SALON_DATA.blog;
  return (
    <section className="section" data-screen-label="10 Blog">
      <SectionHead eyebrow={t("blog_eyebrow")} title={t("blog_title")} />
      <div className="blog-grid">
        {posts.map((p, i) => (
          <article key={p.id} className="blog-post">
            <div className="blog-post__hero">
              <NailArtTile colors={[["#fdfaf3","#d4a857"],["#0a1929","#d4a857"],["#e8d4b8","#d4b896"]][i]} variant={i + 2} size="60%" />
            </div>
            <div className="blog-post__body">
              <div className="blog-post__meta">{p.cat[lang]} · <span className="tabular">{p.date}</span> · {p.read} min</div>
              <h3 className="blog-post__title">{p.title[lang]}</h3>
              <p className="blog-post__excerpt">{p.excerpt[lang]}</p>
              <div style={{ marginTop: 20 }}>
                <span className="btn-link" style={{ fontSize: 11 }}>{t("learn_more")} →</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// === ACCOUNT ===
function AccountSection({ lang, user, setUser }) {
  const t = useT(lang);
  const [tab, setTab] = uS3("login");
  const [form, setForm] = uS3({ email: "", password: "", first: "", last: "" });

  if (user) {
    return (
      <section className="section" data-screen-label="11 Account">
        <SectionHead eyebrow={t("account_title")} title={`${t("a_dash_welcome")}, ${user.first}.`} align="center" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, maxWidth: 960, margin: "0 auto" }}>
          <div className="card cornered" style={{ padding: 32 }}>
            <span className="corner-tl" /><span className="corner-br" />
            <div className="label">{t("a_dash_next")}</div>
            <div className="serif" style={{ fontSize: 28, marginTop: 12 }}>15 mai · 14:00</div>
            <div style={{ marginTop: 8, color: "var(--fg-2)" }}>Pose complète gel · Taille S/M</div>
            <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
              <button className="btn btn-ghost btn-sm">Modifier</button>
              <button className="btn btn-ghost btn-sm" style={{ borderColor: "rgba(255,80,80,0.4)", color: "rgba(255,150,150,0.9)" }}>{t("cancel")}</button>
            </div>
          </div>
          <div className="card cornered" style={{ padding: 32 }}>
            <span className="corner-tl" /><span className="corner-br" />
            <div className="label">{t("a_dash_loyalty")}</div>
            <div className="serif tabular" style={{ fontSize: 56, color: "var(--gold-0)", marginTop: 12 }}>7<span style={{ fontSize: 28, color: "var(--fg-2)" }}>/10</span></div>
            <div style={{ marginTop: 8, color: "var(--fg-2)", fontSize: 13 }}>{lang === "fr" ? "3 visites avant -20%" : lang === "ro" ? "3 vizite până la -20%" : "3 visits to -20%"}</div>
            <div style={{ marginTop: 16, height: 4, background: "var(--navy-3)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ width: "70%", height: "100%", background: "var(--gold-0)" }} />
            </div>
          </div>
          <div className="card cornered" style={{ padding: 32 }}>
            <span className="corner-tl" /><span className="corner-br" />
            <div className="label">{t("a_dash_history")}</div>
            <div style={{ marginTop: 16, display: "grid", gap: 10, fontSize: 13 }}>
              {[{ d: "12.04", s: "Remplissage", p: 35 }, { d: "22.03", s: "Pose complète L", p: 55 }, { d: "01.03", s: "Manucure", p: 20 }].map((h, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--bd-light)" }}>
                  <span><span style={{ color: "var(--fg-3)" }} className="tabular">{h.d}</span> · {h.s}</span>
                  <span className="tabular" style={{ color: "var(--gold-0)" }}>{h.p}€</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="btn btn-ghost" onClick={() => setUser(null)}>{t("a_dash_logout")}</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section" data-screen-label="11 Account">
      <SectionHead eyebrow={t("account_title")} title={tab === "login" ? t("a_login") : t("a_register")} align="center" />
      <div style={{ maxWidth: 440, margin: "0 auto" }}>
        <div className="tabs">
          <button className={tab === "login" ? "active" : ""} onClick={() => setTab("login")}>{t("a_login")}</button>
          <button className={tab === "register" ? "active" : ""} onClick={() => setTab("register")}>{t("a_register")}</button>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          {tab === "register" && (
            <>
              <label className="field"><span>{t("b_first_name")}</span><input value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })} /></label>
              <label className="field"><span>{t("b_last_name")}</span><input value={form.last} onChange={(e) => setForm({ ...form, last: e.target.value })} /></label>
            </>
          )}
          <label className="field"><span>{t("b_email")}</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label className="field"><span>{t("a_password")}</span><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          {tab === "login" && <a href="#" className="btn-link" style={{ alignSelf: "flex-start", fontSize: 11, padding: "4px 0" }}>{t("a_forgot")}</a>}
          <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => setUser({ first: form.first || "Camille", last: form.last || "R.", email: form.email || "client@email.com" })}>
            {tab === "login" ? t("a_login_btn") : t("a_register_btn")}
          </button>
        </div>
      </div>
    </section>
  );
}

// === SETTINGS ===
function SettingsSection({ lang, setLang, settings, setSettings }) {
  const t = useT(lang);
  const flip = (k) => setSettings({ ...settings, [k]: !settings[k] });
  return (
    <section className="section" data-screen-label="12 Settings">
      <SectionHead eyebrow={t("settings_title")} title={t("settings_title")} align="center" />
      <div style={{ maxWidth: 600, margin: "0 auto", border: "1px solid var(--bd-gold)", padding: "8px 32px", background: "var(--navy-1)" }}>
        <div className="settings-row">
          <div>
            <div className="settings-row__label">{t("set_lang")}</div>
            <div className="settings-row__hint">{t("set_lang_h")}</div>
          </div>
          <div className="lang-switch">
            {["fr", "ro", "en"].map((l) => (
              <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <SettingsToggle label={t("set_notif_email")} hint={t("set_notif_email_h")} value={settings.email} onChange={() => flip("email")} />
        <SettingsToggle label={t("set_notif_sms")} hint={t("set_notif_sms_h")} value={settings.sms} onChange={() => flip("sms")} />
        <SettingsToggle label={t("set_news")} hint={t("set_news_h")} value={settings.news} onChange={() => flip("news")} />
      </div>
    </section>
  );
}

function SettingsToggle({ label, hint, value, onChange }) {
  return (
    <div className="settings-row">
      <div>
        <div className="settings-row__label">{label}</div>
        <div className="settings-row__hint">{hint}</div>
      </div>
      <div className={`toggle ${value ? "on" : ""}`} onClick={onChange} role="switch" aria-checked={value} />
    </div>
  );
}

window.AboutSection = AboutSection;
window.InstagramSection = InstagramSection;
window.ReviewsSection = ReviewsSection;
window.ContactSection = ContactSection;
window.GiftSection = GiftSection;
window.BlogSection = BlogSection;
window.AccountSection = AccountSection;
window.SettingsSection = SettingsSection;
