"use client";

import { useState } from "react";
import type React from "react";
import { VOICE_SPEEDS, VOICE_STORIES } from "@/lib/data/voices";

const css = String.raw`
.vo-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px 72px;align-items:start;padding-bottom:110px;scroll-margin-top:120px}
@media (max-width:1000px){.vo-row{grid-template-columns:minmax(0,1fr);padding-bottom:72px}}
.vo-media{aspect-ratio:750 / 395;background:#FFFBF4;display:flex;align-items:center;justify-content:center;overflow:hidden}
.player{background:#202020;border:1px solid #3A3A3A;border-radius:8px;padding:16px}
.pl-chip{font:inherit;font-size:13px;min-height:32px;padding:0 12px;border:0;border-radius:4px;cursor:pointer;transition:color .18s ease}
.pl-chip[aria-pressed="false"]:hover{color:#FFFFFF !important}
.pl-play{width:46px;height:46px;flex:0 0 auto;border:0;border-radius:4px;background:#B45115;color:#FFFFFF;display:grid;place-items:center;cursor:pointer;transition:filter .18s ease}
.pl-play:hover{filter:brightness(1.12)}
.pl-track{position:relative;height:3px;background:#4D4D4D;border-radius:2px;margin-top:10px}
.pl-dot{position:absolute;left:0;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#FFFFFF}
.vo-transcript p{margin:0 0 14px;font-size:16px;line-height:24px;color:var(--body)}
.vo-transcript p:last-child{margin-bottom:0}
@media (min-width:1001px){
  .vo-row{height:620px;align-items:stretch;margin-bottom:110px;padding-bottom:0}
  .vo-media{aspect-ratio:auto;height:100%}
  .vo-media img{height:100%}
  .vo-side{height:100%;min-height:0}
  .vo-transcript{flex:1 1 auto;min-height:0;overflow-y:auto;padding-right:12px;scrollbar-width:thin;scrollbar-color:var(--stroke) transparent}
}
`;

const SR_ONLY: React.CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" };

type PlayerState = { lang?: "ne" | "en"; speed?: string };

export default function VoicesPage() {
  const [q, setQ] = useState("");
  const [themeFilter, setThemeFilter] = useState("all");
  const [players, setPlayers] = useState<Record<string, PlayerState>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [card, setCard] = useState("");
  const [sent, setSent] = useState(false);

  const qn = q.trim().toLowerCase();
  const tf = themeFilter || "all";
  const list = VOICE_STORIES.filter(
    (s) => (tf === "all" || s.theme === tf) && (!qn || (s.title + " " + s.meta + " " + s.paras.join(" ")).toLowerCase().indexOf(qn) !== -1),
  );
  const setP = (id: string, patch: PlayerState) => setPlayers((st) => ({ ...st, [id]: { ...(st[id] || {}), ...patch } }));
  const clearFilters = () => { setQ(""); setThemeFilter("all"); };
  const sendCard = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); if (card.trim()) setSent(true); };
  const resetCard = () => { setSent(false); setCard(""); };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* PAGE HEAD */}
      <section style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 48px" }}>
        <p style={{ margin: "0 0 16px", fontSize: 18, fontStyle: "italic", fontWeight: 500, textTransform: "uppercase", color: "var(--text)" }}>Audio narration &amp; transcripts · QR exhibition companion</p>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(48px, 4.4vw, 64px)", fontWeight: 700, lineHeight: 1.1 }}>Voices</h1>
        <p style={{ margin: "20px 0 0", maxWidth: "48rem", fontSize: 22, fontWeight: 500, lineHeight: "32px", color: "var(--muted)" }}>Recorded accounts from the exhibition, a voice from the project years and a young painter, recorded in Nepali with full written transcripts.</p>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 16, padding: "10px clamp(16px, 4vw, 80px)" }}>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-search" style={SR_ONLY}>Search recordings and transcripts</label>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", left: 12, top: 13, color: "var(--text)", pointerEvents: "none" }}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input id="tb-search" className="tool-in" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" style={{ width: "100%", padding: "0 12px 0 36px" }} />
        </div>
      </div>

      {/* STORIES */}
      <section aria-label="Recordings" style={{ background: "var(--bg)", padding: "60px clamp(16px, 4.2vw, 80px) 80px" }}>
        {list.length === 0 && (
          <div style={{ border: "1px dashed var(--stroke)", padding: "48px 24px", textAlign: "center", marginBottom: 40 }}>
            <p className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>No recordings match</p>
            <p style={{ margin: "10px 0 20px", fontSize: 16, color: "var(--muted)" }}>Try another word, or show every theme.</p>
            <button type="button" className="btn" onClick={clearFilters} style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Show all recordings</button>
          </div>
        )}
        {list.map((s) => {
          const p = players[s.id] || {};
          const lang = p.lang || "ne";
          const speed = p.speed || "1×";
          const playing = playingId === s.id;
          const hid = s.id + "-h";
          return (
            <article key={s.id} id={s.id} className="vo-row reveal" aria-labelledby={hid}>
              <div className="vo-media">
                {s.img ? (
                  <img src={s.img} alt={s.alt || ""} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                ) : (
                  <span style={{ fontSize: 14, color: "#6B6B6B", padding: 24, textAlign: "center" }}>{s.imgNote || ""}</span>
                )}
              </div>
              <div className="vo-side" style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12 }}>
                  <p style={{ margin: 0, fontSize: 13, fontStyle: "italic", fontWeight: 500, letterSpacing: ".02em", textTransform: "uppercase", color: "var(--text)" }}>{s.meta}</p>
                  <h2 id={hid} className="corm" style={{ margin: 0, fontSize: "clamp(28px, 2.2vw, 34px)", fontWeight: 600, lineHeight: 1.15, color: "var(--accent)" }}>{s.title}</h2>
                </div>

                <div className="player" role="group" aria-label={"Audio player: " + s.title}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 15, fontWeight: 500, color: "#FFFFFF" }}>Audio guide</span>
                    <div role="group" aria-label="Recording language" style={{ display: "flex", gap: 4 }}>
                      <button type="button" className="pl-chip" onClick={() => setP(s.id, { lang: "ne" })} aria-pressed={lang === "ne"} style={{ background: lang === "ne" ? "#FFFFFF" : "transparent", color: lang === "ne" ? "#171717" : "#BABABA" }}>Nepali</button>
                      <button type="button" className="pl-chip" onClick={() => setP(s.id, { lang: "en" })} aria-pressed={lang === "en"} style={{ background: lang === "en" ? "#FFFFFF" : "transparent", color: lang === "en" ? "#171717" : "#BABABA" }}>English</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                    <button type="button" className="pl-play" onClick={() => setPlayingId(playing ? null : s.id)} aria-label={(playing ? "Pause " : "Play ") + s.title} aria-pressed={playing}>
                      {!playing && (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
                      )}
                      {playing && (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
                      )}
                    </button>
                    <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#BABABA" }}><span>0:00</span><span>{s.length}</span></div>
                      <div className="pl-track"><span className="pl-dot" /></div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginTop: 14 }}>
                    <span style={{ fontSize: 13, color: "#BABABA", marginRight: 6 }}>Speed</span>
                    {VOICE_SPEEDS.map((v) => {
                      const on = v === speed;
                      return (
                        <button key={v} type="button" className="pl-chip" onClick={() => setP(s.id, { speed: v })} aria-pressed={on} style={{ background: on ? "#FFFFFF" : "transparent", color: on ? "#171717" : "#BABABA" }}>{v}</button>
                      );
                    })}
                  </div>
                  {playing && (
                    <p aria-live="polite" style={{ margin: "12px 0 0", fontSize: 13, color: "#E07A3C" }}>
                      {"The " + (lang === "ne" ? "Nepali" : "English") + " recording will be added here before 19 January. The transcript is below."}
                    </p>
                  )}
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--muted)" }}>{s.transcriptEn}</p>
                <div className="vo-transcript">
                  {s.paras.map((para, i) => <p key={i}>{para}</p>)}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* WALL OF STORIES */}
      <section id="wall" aria-labelledby="wall-h" style={{ background: "var(--bg)", borderTop: "1px solid var(--stroke)", padding: "100px clamp(16px, 4.2vw, 80px)", scrollMarginTop: 110 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 380px", maxWidth: 560 }}>
            <p style={{ margin: "0 0 12px", fontSize: 13, fontStyle: "italic", fontWeight: 500, textTransform: "uppercase" }}>At the exhibition and from your phone</p>
            <h2 id="wall-h" className="serif" style={{ margin: 0, fontSize: 40, fontWeight: 700, lineHeight: 1.15, color: "var(--accent)" }}>The Wall of Stories</h2>
            <p style={{ margin: "20px 0 0", fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>Write what you want for this city. Cards written at Bhaktapur Durbar Square are pinned to the wall and copied here.</p>
          </div>
          <div style={{ flex: "1 1 420px", maxWidth: 640 }}>
            {!sent && (
              <form onSubmit={sendCard} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <label htmlFor="wall-card" style={{ fontSize: 15, fontWeight: 700 }}>Your card</label>
                <textarea id="wall-card" rows={5} maxLength={280} value={card} onChange={(e) => setCard(e.target.value)} placeholder="What do you want for Bhaktapur?" className="tool-in" style={{ height: "auto", padding: 14, fontSize: 16, lineHeight: "24px", resize: "vertical" }} />
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{card.length} / 280 · Shown after a quick check</span>
                  <button type="submit" className="btn" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Add my card</button>
                </div>
              </form>
            )}
            {sent && (
              <div role="status" style={{ border: "1px solid var(--stroke)", padding: 28 }}>
                <p className="serif" style={{ margin: 0, fontSize: 26, fontWeight: 600 }}>Card added</p>
                <p style={{ margin: "8px 0 18px", fontSize: 16, lineHeight: "24px", color: "var(--muted)" }}>It will appear on this page after a quick check.</p>
                <button type="button" className="btn" onClick={resetCard} style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Write another card</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
