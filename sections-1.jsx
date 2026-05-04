// Page sections for M&A Nail Design
const { useState: useS2, useEffect: useE2, useRef: useR2, useMemo: useM2 } = React;

// === HOME / HERO ===
function HeroSection({ lang, navigate }) {
  const t = useT(lang);
  return (
    <section className="hero" data-screen-label="01 Home">
      <div>
        <div className="eyebrow left">{t("hero_eyebrow")}</div>
        <h1 className="serif" style={{ marginTop: 24 }}>
          {t("hero_title_1")}
          <span className="script" style={{ fontFamily: "var(--font-script)" }}>{t("hero_title_2")}</span>
        </h1>
        <p className="lead">{t("hero_lead")}</p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => navigate("booking")}>{t("hero_cta_book")}</button>
          <button className="btn btn-ghost" onClick={() => navigate("gallery")}>{t("hero_cta_styles")}</button>
        </div>
        <dl className="hero-meta">
          <div><dt className="tabular">8+</dt><dd>{t("hero_meta_1")}</dd></div>
          <div><dt className="tabular">2.4k+</dt><dd>{t("hero_meta_2")}</dd></div>
          <div><dt className="tabular">4.9★</dt><dd>{t("hero_meta_3")}</dd></div>
        </dl>
      </div>
      <div className="hero-visual">
        <HeroVisual />
      </div>
    </section>
  );
}

// === SERVICES ===
function ServicesSection({ lang, navigate, onPickService }) {
  const t = useT(lang);
  const data = window.SALON_DATA.services;
  const groups = [
    { key: "services_cat_hands", items: data.hands },
    { key: "services_cat_art", items: data.art },
    { key: "services_cat_feet", items: data.feet },
  ];
  return (
    <section className="section" data-screen-label="02 Services" id="services-section">
      <SectionHead eyebrow={t("services_eyebrow")} title={t("services_title")} lead={t("services_lead")} />
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {groups.map((g) => (
          <div key={g.key} style={{ marginBottom: 48 }}>
            <div className="service-cat">
              <span className="label">{t(g.key)}</span>
              <div style={{ flex: 1, height: 1, background: "var(--bd-gold)" }} />
              <span className="tabular" style={{ color: "var(--fg-3)", fontSize: 12, letterSpacing: "0.16em" }}>{g.items.length} ·</span>
            </div>
            <div className="services-grid">
              {g.items.map((s) => (
                <button key={s.id} className="service-row" onClick={() => onPickService(s)} style={{ textAlign: "left", border: "none", cursor: "pointer", color: "inherit" }}>
                  <div className="service-row__name">
                    {t(s.key)}
                    <small>
                      {s.sizeKey && t(s.sizeKey) + " · "}
                      {s.descKey && t(s.descKey) + " · "}
                      <span className="tabular">{s.duration} {t("duration_min")}</span>
                    </small>
                  </div>
                  <div className="service-row__price tabular">{s.price}€</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === GALLERY ===
function GallerySection({ lang, navigate, liked, toggleLike, onPickStyle }) {
  const t = useT(lang);
  const [filter, setFilter] = useS2("all");
  const filters = [
    { id: "all", key: "g_all" },
    { id: "french", key: "g_french" },
    { id: "baby", key: "g_baby" },
    { id: "art", key: "g_art" },
    { id: "natural", key: "g_natural" },
    { id: "chrome", key: "g_chrome" },
    { id: "color", key: "g_color" },
    { id: "mariage", key: "g_mariage" },
  ];
  const items = window.SALON_DATA.gallery.filter((g) => filter === "all" || g.tag === filter || g.occasion === filter);
  return (
    <section className="section" data-screen-label="03 Gallery">
      <SectionHead eyebrow={t("gallery_eyebrow")} title={t("gallery_title")} lead={t("gallery_lead")} />
      <div className="gallery-filters">
        {filters.map((f) => (
          <button key={f.id} className={filter === f.id ? "active" : ""} onClick={() => setFilter(f.id)}>{t(f.key)}</button>
        ))}
      </div>
      <div className="gallery-grid">
        {items.map((it) => (
          <div key={it.id} className="gallery-item" onClick={() => onPickStyle(it)}>
            <button className={`gallery-item__heart ${liked.includes(it.id) ? "liked" : ""}`} onClick={(e) => { e.stopPropagation(); toggleLike(it.id); }}>
              <HeartIcon filled={liked.includes(it.id)} />
            </button>
            <div className="gallery-item__art">
              <NailArtTile colors={it.colors} variant={it.id} />
            </div>
            <div className="gallery-item__meta">
              <div>
                <div className="gallery-item__name">{it.name}</div>
              </div>
              <div className="gallery-item__tag">{it.tag}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === BOOKING ===
function BookingSection({ lang, preselectedService, onBooked }) {
  const t = useT(lang);
  const [service, setService] = useS2(preselectedService || null);
  const [date, setDate] = useS2(null);
  const [time, setTime] = useS2(null);
  const [form, setForm] = useS2({ first: "", last: "", email: "", phone: "", notes: "" });
  const [confirmed, setConfirmed] = useS2(false);
  const [monthOffset, setMonthOffset] = useS2(0);

  useE2(() => { if (preselectedService) setService(preselectedService); }, [preselectedService]);

  const allServices = [...window.SALON_DATA.services.hands, ...window.SALON_DATA.services.art, ...window.SALON_DATA.services.feet];

  const today = new Date();
  const cur = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const monthName = cur.toLocaleDateString(lang === "ro" ? "ro-RO" : lang === "en" ? "en-GB" : "fr-FR", { month: "long", year: "numeric" });
  const daysInMonth = new Date(cur.getFullYear(), cur.getMonth() + 1, 0).getDate();
  const firstDay = (new Date(cur.getFullYear(), cur.getMonth(), 1).getDay() + 6) % 7; // mon=0
  const dows = lang === "ro" ? ["Lu","Ma","Mi","Jo","Vi","Sâ","Du"] : lang === "en" ? ["Mo","Tu","We","Th","Fr","Sa","Su"] : ["Lu","Ma","Me","Je","Ve","Sa","Di"];

  const slots = ["09:30", "10:30", "11:30", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
  const taken = ["10:30", "14:00", "17:00"];

  const isPast = (d) => {
    const t = new Date(cur.getFullYear(), cur.getMonth(), d);
    const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return t < todayMid;
  };
  const isSunday = (d) => new Date(cur.getFullYear(), cur.getMonth(), d).getDay() === 0;
  const isMonday = (d) => new Date(cur.getFullYear(), cur.getMonth(), d).getDay() === 1;

  const canSubmit = service && date && time && form.first && form.last && form.email;

  if (confirmed) {
    return (
      <section className="section" data-screen-label="04 Booking">
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", padding: "80px 24px", border: "1px solid var(--bd-gold-strong)", background: "var(--navy-1)" }}>
          <div style={{ width: 56, height: 56, border: "1px solid var(--gold-0)", borderRadius: 999, display: "grid", placeItems: "center", margin: "0 auto 24px", color: "var(--gold-0)", fontSize: 24 }}>✓</div>
          <h2 className="serif">{t("b_confirmed")}</h2>
          <p style={{ marginTop: 16, color: "var(--fg-1)", fontSize: 16, lineHeight: 1.6 }}>{t("b_confirmed_msg")}</p>
          <div style={{ marginTop: 32, padding: 24, border: "1px solid var(--bd-gold)", textAlign: "left" }}>
            <div className="label" style={{ marginBottom: 12 }}>{t("b_summary")}</div>
            <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
              <div><span style={{ color: "var(--fg-2)" }}>•</span> {service && t(service.key)} — <span className="tabular" style={{ color: "var(--gold-0)" }}>{service && service.price}€</span></div>
              <div><span style={{ color: "var(--fg-2)" }}>•</span> {date && date.toLocaleDateString(lang === "ro" ? "ro-RO" : lang === "en" ? "en-GB" : "fr-FR", { weekday: "long", day: "numeric", month: "long" })} · <span className="tabular">{time}</span></div>
              <div><span style={{ color: "var(--fg-2)" }}>•</span> {form.first} {form.last} · {form.email}</div>
            </div>
          </div>
          <button className="btn btn-ghost" style={{ marginTop: 32 }} onClick={() => { setConfirmed(false); setService(null); setDate(null); setTime(null); setForm({ first: "", last: "", email: "", phone: "", notes: "" }); }}>← {t("back")}</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section" data-screen-label="04 Booking">
      <SectionHead eyebrow={t("booking_eyebrow")} title={t("booking_title")} lead={t("booking_lead")} />
      <div className="booking-grid">
        <div>
          {/* Step 1 — service */}
          <div className="booking-step">
            <div className="booking-step__num"><span>1</span><span>{t("b_step_1")}</span></div>
            <select value={service?.id || ""} onChange={(e) => setService(allServices.find((s) => s.id === e.target.value) || null)}>
              <option value="">{t("b_select_service")}</option>
              {allServices.map((s) => (
                <option key={s.id} value={s.id}>{t(s.key)} {s.sizeKey ? `(${t(s.sizeKey)})` : ""} — {s.price}€</option>
              ))}
            </select>
          </div>

          {/* Step 2 — date + time */}
          <div className="booking-step">
            <div className="booking-step__num"><span>2</span><span>{t("b_step_2")}</span></div>
            <div className="calendar">
              <div className="calendar-head">
                <button onClick={() => setMonthOffset((o) => Math.max(0, o - 1))} disabled={monthOffset === 0}>‹</button>
                <h4>{monthName}</h4>
                <button onClick={() => setMonthOffset((o) => o + 1)}>›</button>
              </div>
              <div className="calendar-grid">
                {dows.map((d) => <div key={d} className="dow">{d}</div>)}
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} className="calendar-day empty" />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const d = i + 1;
                  const dt = new Date(cur.getFullYear(), cur.getMonth(), d);
                  const disabled = isPast(d) || isMonday(d) || isSunday(d);
                  const isToday = dt.toDateString() === today.toDateString();
                  const selected = date && dt.toDateString() === date.toDateString();
                  return (
                    <div key={d}
                      className={`calendar-day ${disabled ? "disabled" : ""} ${isToday ? "today" : ""} ${selected ? "selected" : ""}`}
                      onClick={() => !disabled && setDate(dt)}>
                      {d}
                    </div>
                  );
                })}
              </div>
            </div>

            {date && (
              <div style={{ marginTop: 24 }}>
                <div className="label" style={{ marginBottom: 12 }}>{date.toLocaleDateString(lang === "ro" ? "ro-RO" : lang === "en" ? "en-GB" : "fr-FR", { weekday: "long", day: "numeric", month: "long" })}</div>
                <div className="time-slots">
                  {slots.map((s) => (
                    <div key={s}
                      className={`time-slot ${taken.includes(s) ? "taken" : ""} ${time === s ? "selected" : ""}`}
                      onClick={() => !taken.includes(s) && setTime(s)}>{s}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Step 3 — form */}
          <div className="booking-step">
            <div className="booking-step__num"><span>3</span><span>{t("b_step_3")}</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <label className="field"><span>{t("b_first_name")}</span><input value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })} /></label>
              <label className="field"><span>{t("b_last_name")}</span><input value={form.last} onChange={(e) => setForm({ ...form, last: e.target.value })} /></label>
              <label className="field" style={{ gridColumn: "1 / -1" }}><span>{t("b_email")}</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label className="field" style={{ gridColumn: "1 / -1" }}><span>{t("b_phone")}</span><input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="07 43 63 96 03" /></label>
              <label className="field" style={{ gridColumn: "1 / -1" }}><span>{t("b_notes")}</span><textarea rows="3" value={form.notes} placeholder={t("b_notes_ph")} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div style={{ position: "sticky", top: 100, alignSelf: "flex-start" }}>
          <div className="label" style={{ marginBottom: 24 }}>{t("b_summary")}</div>
          <div style={{ display: "grid", gap: 20 }}>
            <SummaryRow label={t("nav_services")} value={service ? `${t(service.key)} — ${service.price}€` : <em style={{ color: "var(--fg-3)", fontStyle: "italic" }}>{t("b_no_service")}</em>} />
            <SummaryRow label={t("b_step_2")} value={date && time ? `${date.toLocaleDateString(lang === "ro" ? "ro-RO" : lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long" })} · ${time}` : <em style={{ color: "var(--fg-3)", fontStyle: "italic" }}>{t("b_no_date")}</em>} />
            <SummaryRow label={t("b_step_3")} value={form.first ? `${form.first} ${form.last}` : <em style={{ color: "var(--fg-3)", fontStyle: "italic" }}>—</em>} />
            <div style={{ height: 1, background: "var(--bd-gold)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span className="label">Total</span>
              <span className="serif tabular" style={{ fontSize: 36, color: "var(--gold-0)" }}>{service ? service.price : 0}€</span>
            </div>
            <button className="btn btn-primary" disabled={!canSubmit} onClick={() => { setConfirmed(true); onBooked && onBooked(); }} style={{ opacity: canSubmit ? 1 : 0.4, cursor: canSubmit ? "pointer" : "not-allowed" }}>{t("b_confirm")}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14 }}>{value}</div>
    </div>
  );
}

window.HeroSection = HeroSection;
window.ServicesSection = ServicesSection;
window.GallerySection = GallerySection;
window.BookingSection = BookingSection;
