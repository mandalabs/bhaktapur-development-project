"use client";

import { useCallback, useRef, useState } from "react";
import type React from "react";
import {
  PHOTO_CREDIT_ARCHIVE,
  PHOTO_CREDIT_TODAY,
  PHOTO_ITEMS,
  PHOTO_THEMES,
  type PhotoItem,
  type PhotoKind,
} from "@/lib/data/photo-archive";

const css = String.raw`
.masonry{list-style:none;margin:0;padding:0;columns:3 340px;column-gap:28px}
.m-item{break-inside:avoid;margin:0 0 36px;display:block}
.m-card{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;width:100%;cursor:zoom-in;color:var(--text);font-family:"DM Sans","Mukta",system-ui,sans-serif}
.m-card:focus-visible{outline:2px solid var(--accent-sm);outline-offset:4px}
.m-img{position:relative;display:block;width:100%;overflow:hidden}
.m-img img{display:block;width:100%;height:100%;transition:transform .6s ease}
.m-card:hover .m-img img{transform:scale(1.04)}
.m-badge{position:absolute;left:10px;top:10px;font-size:12px;font-weight:700;padding:3px 9px;background:rgba(23,23,23,.74);color:#FFFFFF}
.m-zoom{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,251,244,.92);color:#171717;opacity:0;transform:translateY(-4px);transition:opacity .2s ease,transform .2s ease}
.m-card:hover .m-zoom,.m-card:focus-visible .m-zoom{opacity:1;transform:none}
.m-cap{font-size:16px;font-weight:500;line-height:24px;color:var(--text);transition:color .18s ease}
.m-card:hover .m-cap{color:var(--accent-sm)}
.m-meta{font-size:13px;font-weight:500;line-height:18px;color:var(--muted)}
.era-tab{font:inherit;font-size:15px;font-weight:700;min-height:40px;padding:0 16px;border-radius:20px;border:1px solid;cursor:pointer;transition:color .18s ease,border-color .18s ease}
.era-tab[aria-pressed="false"]:hover{color:var(--accent-sm) !important;border-color:var(--accent-sm) !important}

.dlg-backdrop{position:fixed;inset:0;z-index:100;background:rgba(8,8,8,.82);display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;overflow:auto}
.dlg{width:min(1278px,100%);max-height:100%;overflow:auto;background:#171717;color:#FFFBF4;outline:none;font-family:"DM Sans",system-ui,sans-serif;box-shadow:0 24px 80px rgba(0,0,0,.5)}
.dlg-body{display:flex;flex-wrap:wrap;gap:24px;padding:8px 24px 24px}
.dlg-stage{flex:999 1 560px;min-width:0;padding:12px 28px}
.dlg-panel{flex:1 1 300px;max-width:100%;background:#202020;padding:24px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;min-height:560px}
@media (max-width:760px){.dlg-stage{padding:0}.dlg-panel{min-height:0}.dlg-body{padding:8px 12px 12px}}
.dlg-btn{width:36px;height:36px;border-radius:50%;border:.5px solid #4D4D4D;background:transparent;color:#FFFBF4;display:grid;place-items:center;cursor:pointer;transition:border-color .18s ease,color .18s ease}
.dlg-btn:hover{border-color:#E07A3C;color:#E07A3C}
.dlg-cta{flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:12px 16px;border-radius:8px;font:inherit;font-size:14px;letter-spacing:.01em;text-decoration:none;cursor:pointer;white-space:nowrap;box-sizing:border-box}
.dlg-cta:hover{filter:brightness(.92)}
.cmp-tag{position:absolute;top:16px;font-size:14px;font-weight:500;padding:5px 11px;border-radius:4px;background:rgba(255,251,244,.92);color:#4D4D4D;pointer-events:none}
.cmp-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.cmp:focus-within{outline:2px solid #E07A3C;outline-offset:3px}
`;

const SR_ONLY: React.CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" };

function look(p: PhotoItem) {
  return {
    ratio: p.w + " / " + p.h,
    filter: p.kind === "archive" ? "sepia(.18)" : "none",
    fit: (p.kind === "drawing" ? "contain" : "cover") as React.CSSProperties["objectFit"],
    plate: p.plate || "var(--bg2)",
    credit: p.kind === "today" ? PHOTO_CREDIT_TODAY : PHOTO_CREDIT_ARCHIVE,
    alt: p.caption,
  };
}

export default function PhotoArchivePage() {
  const [q, setQ] = useState("");
  const [themeFilter, setThemeFilter] = useState("all");
  const [era, setEra] = useState<"all" | PhotoKind>("all");
  const [open, setOpen] = useState<number | null>(null);
  const [shared, setShared] = useState(false);

  // Focus the dialog when it mounts (same as the design's dlgRef).
  const dlgEl = useRef<HTMLDivElement | null>(null);
  const dlgRef = useCallback((el: HTMLDivElement | null) => {
    if (el && el !== dlgEl.current) {
      dlgEl.current = el;
      try { el.focus(); } catch {}
    }
    if (!el) dlgEl.current = null;
  }, []);

  const qn = q.trim().toLowerCase();
  const tf = themeFilter || "all";
  const matchQT = (p: PhotoItem) =>
    (tf === "all" || p.theme === tf) &&
    (!qn || (p.title + " " + p.place + " " + p.caption + " " + p.theme).toLowerCase().indexOf(qn) !== -1);
  const list = PHOTO_ITEMS.filter((p) => matchQT(p) && (era === "all" || p.kind === era));
  const total = PHOTO_ITEMS.length;

  const openIdx = open === null || open >= list.length ? null : open;
  const sp = openIdx === null ? null : list[openIdx];
  const sel = sp
    ? { ...sp, ...look(sp), plate: sp.plate || "transparent" }
    : { src: "", alt: "", title: "", place: "", theme: "", caption: "", era: "", credit: "", filter: "none", plate: "transparent" };

  const go = (d: number) => {
    if (openIdx === null || !list.length) return;
    setOpen((openIdx + d + list.length) % list.length);
    setShared(false);
  };
  const close = () => setOpen(null);

  const countNum = list.length === total ? "" + total : list.length + " of " + total;
  const themeOptions = [{ value: "all", label: "All themes" }].concat(PHOTO_THEMES.map((t) => ({ value: t, label: t })));

  const onQ = (e: React.ChangeEvent<HTMLInputElement>) => { setQ(e.target.value); setOpen(null); };
  const onTheme = (e: React.ChangeEvent<HTMLSelectElement>) => { setThemeFilter(e.target.value); setOpen(null); };
  const clearFilters = () => { setQ(""); setThemeFilter("all"); setEra("all"); };

  const dlgKeys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  };

  const share = () => {
    const url = "photo-archive/" + (openIdx === null ? "" : openIdx + 1);
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => setShared(true), () => setShared(true));
      } else {
        setShared(true);
      }
    } catch {
      setShared(true);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", flexWrap: "wrap", gap: 16, padding: "10px clamp(16px, 4vw, 80px)" }}>
        <p role="status" style={{ margin: "0 auto 0 0", fontSize: 16, fontWeight: 500, color: "var(--muted)" }}>
          <span style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 600, color: "var(--text)" }}>{countNum}</span> photographs
        </p>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-search" style={SR_ONLY}>Search photographs by place or name</label>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", left: 12, top: 13, color: "var(--text)", pointerEvents: "none" }}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input id="tb-search" className="tool-in" type="search" value={q} onChange={onQ} placeholder="Search" style={{ width: "100%", padding: "0 12px 0 36px" }} />
        </div>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-theme" style={SR_ONLY}>Select theme</label>
          <select id="tb-theme" className="tool-in" value={tf} onChange={onTheme} style={{ width: "100%", padding: "0 40px 0 12px", appearance: "none", WebkitAppearance: "none", cursor: "pointer" }}>
            {themeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", right: 14, top: 13, pointerEvents: "none" }}><path d="M6 9l6 6 6-6" /></svg>
        </div>
      </div>

      <h1 style={{ ...SR_ONLY, margin: 0 }}>Photo Archive</h1>

      {/* MASONRY GRID */}
      <section aria-label="Photographs" style={{ padding: "32px clamp(16px, 4.2vw, 80px) 140px", background: "var(--bg)" }}>
        <div>
          {list.length > 0 && (
            <ul className="masonry">
              {list.map((p, i) => {
                const it = look(p);
                return (
                  <li key={p.src} className="m-item">
                    <button type="button" className="m-card" onClick={() => { setOpen(i); setShared(false); }} aria-label={"View larger: " + p.caption}>
                      <span className="m-img" style={{ aspectRatio: it.ratio, background: it.plate }}>
                        { }
                        <img src={p.src} alt={it.alt} width={p.w} height={p.h} loading="lazy" style={{ filter: it.filter, objectFit: it.fit }} />
                        <span className="m-badge">{p.era}</span>
                        <span className="m-zoom" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                        </span>
                      </span>
                      <span className="m-cap">{p.caption}</span>
                      <span className="m-meta">{p.place} · {p.theme}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {list.length === 0 && (
            <div style={{ border: "1px dashed var(--stroke)", padding: "48px 24px", textAlign: "center" }}>
              <p className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>No photographs match</p>
              <p style={{ margin: "10px 0 20px", fontSize: 16, color: "var(--body)" }}>Try another place name, or show every theme.</p>
              <button type="button" className="btn" onClick={clearFilters} style={{ border: 0, cursor: "pointer", background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Show all photographs</button>
            </div>
          )}
        </div>
      </section>

      {/* PHOTO VIEWER */}
      {openIdx !== null && (
        <div className="dlg-backdrop" onClick={close}>
          <div className="dlg" role="dialog" aria-modal="true" aria-labelledby="pv-title" tabIndex={-1} ref={dlgRef} onKeyDown={dlgKeys} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 32px", gap: 16 }}>
              <p aria-live="polite" style={{ margin: 0, fontSize: 12, letterSpacing: ".01em", color: "#989898" }}>{(openIdx + 1) + " / " + list.length}</p>
              <div style={{ display: "flex", gap: 4 }}>
                <button type="button" className="dlg-btn" onClick={() => go(-1)} aria-label="Previous photograph">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
                </button>
                <button type="button" className="dlg-btn" onClick={() => go(1)} aria-label="Next photograph">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
                <button type="button" className="dlg-btn" onClick={close} aria-label="Close">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
            </div>
            <div className="dlg-body">
              <div className="dlg-stage" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "#FFFBF4", padding: 17, boxShadow: "0 12px 40px rgba(0,0,0,.45)", maxWidth: "100%", boxSizing: "border-box" }}>
                  { }
                  <img src={sel.src} alt={sel.alt} style={{ display: "block", maxWidth: "100%", maxHeight: "64vh", width: "auto", height: "auto", margin: "0 auto", filter: sel.filter, background: sel.plate }} />
                </div>
              </div>
              <aside className="dlg-panel">
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#E07A3C" }}>{sel.era}</p>
                  <h2 id="pv-title" className="corm" style={{ margin: 0, fontSize: 32, fontWeight: 400, lineHeight: "34px", letterSpacing: "-0.015em", color: "#FFFBF4" }}>{sel.title}</h2>
                  <p style={{ margin: 0, fontSize: 12, lineHeight: "18px", letterSpacing: ".01em", color: "#989898" }}>{sel.place}</p>
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: "22px", letterSpacing: ".01em", color: "#A8A8A8" }}>{sel.caption}</p>
                <dl style={{ margin: 0, borderTop: ".5px solid #4D4D4D", paddingTop: 16, display: "grid", gridTemplateColumns: "52px minmax(0, 1fr)", gap: 12, fontSize: 12, lineHeight: "16px" }}>
                  <dt style={{ color: "#989898" }}>Credit</dt><dd style={{ margin: 0, color: "#FFFBF4" }}>{sel.credit}</dd>
                  <dt style={{ color: "#989898" }}>Theme</dt><dd style={{ margin: 0, color: "#FFFBF4" }}>{sel.theme}</dd>
                </dl>
                <div style={{ flex: "1 1 auto", minHeight: 24 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <a href="#map" className="dlg-cta" style={{ background: "#FFFBF4", color: "#0D0D0D", border: ".5px solid #FFFBF4" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    See on the map
                  </a>
                  <button type="button" className="dlg-cta" onClick={share} style={{ background: "transparent", color: "#FFFBF4", border: ".5px solid #4D4D4D" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></svg>
                    {shared ? "Link copied" : "Share"}
                  </button>
                </div>
                <p style={{ margin: 0, fontSize: 12, lineHeight: "18px", color: "#989898" }}>Free for personal and educational use.</p>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
