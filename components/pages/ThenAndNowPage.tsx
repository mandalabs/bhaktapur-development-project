"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PAIRS, THEMES } from "@/lib/data/then-and-now";

const css = String.raw`
.tn-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:72px 34px}
@media (max-width:1100px){.tn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.tn-grid{grid-template-columns:minmax(0,1fr)}}
.tn-card{display:flex;flex-direction:column}
.tn-img{all:unset;box-sizing:border-box;cursor:zoom-in;position:relative;display:grid;grid-template-columns:1fr 1fr;aspect-ratio:455 / 340;width:100%;overflow:hidden;background:#1A1A1A}
.tn-img:focus-visible{outline:2px solid #E07A3C;outline-offset:3px}
.tn-half{display:block;overflow:hidden;position:relative}
.tn-half img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
.tn-img:hover .tn-half img{transform:scale(1.05)}
.tn-seam{position:absolute;top:0;bottom:0;left:50%;width:1px;background:rgba(255,255,255,.75)}
.tn-knob{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:1.5px solid #FFFFFF;display:grid;place-items:center;color:#FFFFFF;background:rgba(0,0,0,.25);transition:transform .2s ease}
.tn-img:hover .tn-knob{transform:scale(1.12)}
.tn-badge{position:absolute;top:10px;font-size:11px;font-weight:500;padding:3px 8px;border-radius:3px;background:rgba(23,23,23,.82);color:#FFFFFF}
.tn-meta{margin:14px 0 0;font-size:12px;font-style:italic;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--muted)}
.tn-title{margin:2px 0 8px;font-size:30px;font-weight:600;line-height:1.2;color:var(--accent)}
.tn-title-btn{all:unset;cursor:pointer}
.tn-title-btn:hover{color:var(--accent-sm)}
.tn-title-btn:focus-visible{outline:2px solid #E07A3C;outline-offset:3px}
.tn-desc{margin:0;font-size:16px;font-weight:500;line-height:24px;color:var(--body);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.tn-foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px solid var(--stroke);font-size:13px;color:var(--muted)}
.corm{font-family:"Cormorant Garamond","Playfair Display",Georgia,serif}
.unused-pair-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px 32px}
@media (max-width:1024px){.unused-pair-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.unused-pair-grid{grid-template-columns:minmax(0,1fr)}}
.pair-card{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;width:100%;cursor:pointer;color:var(--text);font-family:"DM Sans","Mukta",system-ui,sans-serif}
.pair-card:focus-visible{outline:2px solid var(--accent-sm);outline-offset:4px}
.pair-imgs{display:grid;grid-template-columns:1fr 1fr;gap:3px;aspect-ratio:16 / 10;overflow:hidden;background:var(--bg2)}
.pair-half{position:relative;overflow:hidden;display:block}
.pair-half img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
.pair-card:hover .pair-half img{transform:scale(1.05)}
.pair-tag{position:absolute;left:8px;bottom:8px;font-size:12px;font-weight:700;padding:2px 8px;background:rgba(23,23,23,.72);color:#FFFFFF}
.pair-body{display:flex;flex-direction:column;gap:8px}
.pair-meta{display:flex;justify-content:space-between;gap:12px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.pair-title{font-size:24px;font-weight:700;line-height:1.2;color:var(--text);transition:color .18s ease}
.pair-card:hover .pair-title{color:var(--accent-sm)}
.pair-cap{font-size:16px;font-weight:500;line-height:24px;color:var(--body)}
.pair-open{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:700;color:var(--accent-sm);margin-top:4px}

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
.cmp:focus-within{outline:2px solid #E07A3C;outline-offset:3px}`;

const pad2 = (k: number) => (k < 10 ? "0" + k : "" + k);

export default function ThenAndNowPage() {
  const [q, setQState] = useState("");
  const [themeFilter, setThemeFilterState] = useState("all");

  const list = useMemo(() => {
    const qq = (q || "").trim().toLowerCase();
    const tf = themeFilter || "all";
    return PAIRS.filter((p) => (tf === "all" || p.theme === tf) && (!qq || (p.title + " " + p.place + " " + p.caption + " " + p.theme).toLowerCase().indexOf(qq) !== -1));
  }, [q, themeFilter]);

  const total = PAIRS.length;
  const shown = list.map((p) => ({
    ...p,
    numLabel: pad2(PAIRS.indexOf(p) + 1),
    meta: p.place + " · " + p.thenLabel,
    openLabel: "Open " + p.title + ", then and now",
    href: "/then-and-now/" + p.slug,
  }));
  const hasResults = shown.length > 0;
  const noResults = shown.length === 0;
  const headCount = (list.length === total ? total : list.length + " of " + total) + " photograph pairs";
  const searchLabel = "Search pairs by place or name";
  const themeOptions = [{ value: "all", label: "All themes" }].concat(THEMES.map((t) => ({ value: t, label: t })));

  const setQ = (e: React.ChangeEvent<HTMLInputElement>) => setQState(e.target.value);
  const setThemeFilter = (e: React.ChangeEvent<HTMLSelectElement>) => setThemeFilterState(e.target.value);
  const clearFilters = () => { setQState(""); setThemeFilterState("all"); };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* PAGE HEAD */}
      <section style={{ background: "var(--bg)", padding: "80px clamp(16px, 4.2vw, 80px) 72px" }}>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(44px, 4vw, 56px)", fontWeight: 700, lineHeight: 1.1 }}>Then and Now</h1>
        <p style={{ margin: "20px 0 0", maxWidth: "40rem", fontSize: 20, fontWeight: 500, lineHeight: "30px", color: "var(--muted)" }}>Photographs from the Bhaktapur Development Project archive placed beside contemporary views of the same buildings, squares, and lanes.</p>
      </section>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, padding: "10px clamp(16px, 4vw, 80px)", alignItems: "flex-start", flexDirection: "row" }}>
        <p style={{ margin: "0 0 16px", fontSize: 16, fontStyle: "italic", fontWeight: 500, textTransform: "uppercase", color: "var(--text)", width: "100%" }}>{headCount}</p>

        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-theme" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Select theme</label>
          <select id="tb-theme" className="tool-in" value={themeFilter} onChange={setThemeFilter} style={{ width: "100%", padding: "0 40px 0 12px", appearance: "none", WebkitAppearance: "none", cursor: "pointer" }}>
            {themeOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", right: 14, top: 13, pointerEvents: "none" }}><path d="M6 9l6 6 6-6" /></svg>
        </div>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-search" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{searchLabel}</label>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", left: 12, top: 13, color: "var(--text)", pointerEvents: "none" }}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input id="tb-search" className="tool-in" type="search" value={q} onChange={setQ} placeholder="Search" style={{ width: "100%", padding: "0 12px 0 36px" }} />
        </div>
      </div>

      {/* GRID */}
      <section aria-label="Photograph pairs" style={{ background: "var(--bg)", padding: "40px clamp(16px, 5.6vw, 108px) 160px" }}>
        {hasResults && (
          <ul className="tn-grid">
            {shown.map((p) => (
              <li key={p.slug} className="tn-card" style={{ gap: 10, paddingTop: 12, paddingRight: 12, paddingBottom: 12, paddingLeft: 12, color: "#4d4d4d" }}>
                <Link className="tn-img" href={p.href} aria-label={p.openLabel}>
                  <span className="tn-half"><img src={p.then} alt="" style={{ filter: "sepia(.25)" }} /></span>
                  <span className="tn-half"><img src={p.now} alt="" /></span>
                  <span className="tn-seam" aria-hidden="true" />
                  <span className="tn-knob" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg></span>
                  <span className="tn-badge" style={{ left: 10 }}>{p.thenLabel}</span>
                  <span className="tn-badge" style={{ right: 10 }}>Today</span>
                </Link>
                <p className="tn-meta">{p.meta}</p>
                <h2 className="corm tn-title"><Link href={p.href} className="tn-title-btn" style={{ color: "inherit", textDecoration: "none" }}>{p.title}</Link></h2>
                <p className="tn-desc">{p.text}</p>
                <div className="tn-foot">
                  <span className="mono">Credit: BDP Archive / GIZ Nepal</span>
                  <Link className="nl mono" href="/voices" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--accent-sm)", fontWeight: 500 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z" /><path d="M3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z" /></svg>
                    Audio Story
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
        {noResults && (
          <div style={{ border: "1px dashed var(--stroke)", padding: "48px 24px", textAlign: "center" }}>
            <p className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>No pairs match</p>
            <p style={{ margin: "10px 0 20px", fontSize: 16, color: "var(--muted)" }}>Try another place name, or show every theme.</p>
            <button type="button" className="btn" onClick={clearFilters} style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Show all pairs</button>
          </div>
        )}
      </section>
    </>
  );
}
