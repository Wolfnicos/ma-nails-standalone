// AI Chatbot — Léa, the M&A beauty advisor
const { useState: cS, useEffect: cE, useRef: cR } = React;

function ChatBot({ lang, navigate, onPickStyle }) {
  const t = useT(lang);
  const [open, setOpen] = cS(false);
  const [messages, setMessages] = cS([{ role: "bot", text: t("chat_welcome") }]);
  const [input, setInput] = cS("");
  const [loading, setLoading] = cS(false);
  const [showSugg, setShowSugg] = cS(true);
  const bodyRef = cR(null);

  cE(() => {
    // refresh welcome on lang change
    setMessages([{ role: "bot", text: t("chat_welcome") }]);
    setShowSugg(true);
  }, [lang]);

  cE(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, loading]);

  const suggestions = [t("chat_sugg_1"), t("chat_sugg_2"), t("chat_sugg_3"), t("chat_sugg_4")];

  const send = async (textRaw) => {
    const text = (textRaw || input).trim();
    if (!text || loading) return;
    setInput("");
    setShowSugg(false);
    const newMsgs = [...messages, { role: "user", text }];
    setMessages(newMsgs);
    setLoading(true);

    const langName = lang === "ro" ? "Romanian" : lang === "en" ? "English" : "French";
    const services = window.SALON_DATA.services;
    const flatServices = [...services.hands, ...services.art, ...services.feet]
      .map((s) => `- ${(window.I18N[lang][s.key] || s.key)} ${s.sizeKey ? "(" + window.I18N[lang][s.sizeKey] + ")" : ""}: ${s.price}€, ${s.duration}min`)
      .join("\n");

    const styleList = window.SALON_DATA.styleRecs.map((r) => `- ${r.name} (id:${r.id}): ${r.desc[lang]}`).join("\n");

    const prompt = `You are Léa, the AI beauty advisor for M&A Nail Design — a high-end nail studio in Nantes, France.
Brand voice: warm, expert, French elegance, concise (3-5 sentences max).
ALWAYS respond in ${langName}.

Salon info:
- Address: Nantes, France · Tue–Sat 9:30–19:00
- Phone: 06 28 79 96 30 / 07 66 65 99 37
- Instagram: @nailsdesign_madaetana
- Specialties: gel application, semi-permanent, nail art, french, babyboomer, pedicure
- Hygiene: impeccable, single-use tools, professional protocol

Services & prices:
${flatServices}

Available signature styles you can recommend:
${styleList}

When the client describes an occasion, mood, or preference, recommend ONE style from the list above.
End your message with a JSON action block on a new line:
{"action":"recommend_style","styleId":<id>}  — to suggest a style
{"action":"book","serviceId":"<id>"}          — to start booking
{"action":"none"}                              — for general info

Client message: ${text}`;

    try {
      const res = await window.claude.complete(prompt);
      // Extract JSON action
      let action = { action: "none" };
      const jsonMatch = res.match(/\{[^{}]*"action"[^{}]*\}/);
      let displayText = res;
      if (jsonMatch) {
        try { action = JSON.parse(jsonMatch[0]); } catch (e) {}
        displayText = res.replace(jsonMatch[0], "").trim();
      }

      const next = [...newMsgs, { role: "bot", text: displayText }];

      if (action.action === "recommend_style" && action.styleId) {
        const style = window.SALON_DATA.gallery.find((g) => g.id === Number(action.styleId));
        if (style) next.push({ role: "bot", type: "style", style });
      } else if (action.action === "book") {
        next.push({ role: "bot", type: "book" });
      }

      setMessages(next);
    } catch (e) {
      setMessages([...newMsgs, { role: "bot", text: lang === "fr" ? "Désolée, je rencontre un souci. Réessayez dans un instant ou appelez-nous au 06 28 79 96 30." : lang === "ro" ? "Îmi pare rău, am o mică problemă. Reîncearcă sau sună la 06 28 79 96 30." : "Sorry, I'm having trouble. Try again, or call us at 06 28 79 96 30." }]);
    }
    setLoading(false);
  };

  if (!open) {
    return (
      <button className="chat-launcher" onClick={() => setOpen(true)}>
        <span className="chat-launcher__pulse" />
        {t("chat_open")}
      </button>
    );
  }

  return (
    <div className="chat-window" role="dialog">
      <div className="chat-header">
        <div className="chat-header__avatar">L</div>
        <div className="chat-header__title">
          {t("chat_title")}
          <small>{t("chat_subtitle")}</small>
        </div>
        <button className="chat-close" onClick={() => setOpen(false)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6 L18 18 M18 6 L6 18" /></svg>
        </button>
      </div>
      <div className="chat-body" ref={bodyRef}>
        {messages.map((m, i) => {
          if (m.type === "style") {
            return (
              <div key={i} className="chat-style-card" onClick={() => { onPickStyle(m.style); setOpen(false); }}>
                <div className="chat-style-card__art">
                  <NailArtTile colors={m.style.colors} variant={m.style.id} />
                </div>
                <div>
                  <div className="chat-style-card__name">{m.style.name}</div>
                  <div className="chat-style-card__desc">{m.style.tag} · {m.style.occasion}</div>
                  <div className="chat-style-card__cta">{t("chat_view_style")} →</div>
                </div>
              </div>
            );
          }
          if (m.type === "book") {
            return (
              <button key={i} className="chat-msg bot" style={{ alignSelf: "stretch", maxWidth: "100%", textAlign: "left", borderColor: "var(--gold-0)", cursor: "pointer" }} onClick={() => { navigate("booking"); setOpen(false); }}>
                <div className="label" style={{ marginBottom: 4 }}>→ {t("chat_book")}</div>
                <div style={{ fontSize: 12, color: "var(--fg-2)" }}>{lang === "fr" ? "Ouvrir le calendrier" : lang === "ro" ? "Deschide calendarul" : "Open the calendar"}</div>
              </button>
            );
          }
          return <div key={i} className={`chat-msg ${m.role}`}>{m.text}</div>;
        })}
        {loading && <div className="chat-msg bot typing"><span /><span /><span /></div>}
        {showSugg && !loading && (
          <div className="chat-suggestions">
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>
      <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t("chat_input_ph")} />
        <button type="submit" disabled={!input.trim() || loading}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2 L11 13 M22 2 L15 22 L11 13 L2 9 Z" /></svg>
        </button>
      </form>
    </div>
  );
}

window.ChatBot = ChatBot;
