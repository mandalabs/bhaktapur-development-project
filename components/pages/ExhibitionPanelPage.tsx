"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PANELS, panelIndex, qrKit } from "@/lib/data/exhibition";

const css = String.raw`
/* Panel detail */
.xd-bar{display:flex;justify-content:space-between;align-items:center;height:64px;padding:0 80px;flex:0 0 auto}
.xd-x{width:40px;height:40px;border-radius:50%;border:1px solid #4D4D4D;background:transparent;color:#FFFFFF;display:grid;place-items:center;cursor:pointer;transition:color .18s ease}
.xd-x:hover{color:#E07A3C}
.xd-main{flex:1 1 auto;display:grid;grid-template-columns:120px minmax(0,1fr) 420px;gap:40px;align-items:center;padding:24px 80px;min-height:0}
.xd-thumbs{display:flex;flex-direction:column;gap:10px}
.xd-thumb{all:unset;cursor:pointer;display:block;width:120px;height:120px;position:relative;overflow:hidden;outline:2px solid transparent;outline-offset:2px;transition:outline-color .18s ease}
.xd-thumb[aria-pressed="true"]{outline-color:#E07A3C}
.xd-thumb:focus-visible{outline-color:#FFFFFF}
.xd-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.xd-thumb .xp-split img{width:50%}
.xd-mount{background:#FFFBF4;padding:20px;box-shadow:0 27px 51px rgba(0,0,0,.36);max-width:100%}
.xd-view{position:relative;aspect-ratio:4 / 3;max-height:calc(100vh - 260px);margin:0 auto;overflow:hidden;background:#211E1C}
.xd-view > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.xd-then{filter:grayscale(1) sepia(.15)}
.xd-tag{position:absolute;top:16px;background:#FFFBF4;color:#5C5C5C;font-size:16px;font-weight:500;padding:4px 12px;border-radius:6px;z-index:2}
.xd-line{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#F4EDE1;pointer-events:none;z-index:2}
.xd-knob{position:absolute;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border:1.5px solid #F4EDE1;border-radius:50%;display:grid;place-items:center;color:#F4EDE1;pointer-events:none;z-index:2;background:rgba(0,0,0,.15)}
.xd-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;z-index:3}
.xd-range:focus-visible + .xd-focus{outline:2px solid #E07A3C;outline-offset:4px}
.xd-focus{position:absolute;inset:0;pointer-events:none}
.xd-panel{background:#202020;padding:36px;display:flex;flex-direction:column;gap:18px;align-self:stretch;overflow:auto}
.xd-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:24px clamp(16px,4.2vw,80px) 80px;border-top:1px solid var(--stroke);margin-top:24px}
.xd-pn{all:unset;cursor:pointer;display:flex;flex-direction:column;gap:4px;max-width:34%}
.xd-pn:hover .xd-pn-t{color:#E07A3C}
.xd-pn:focus-visible{outline:2px solid #E07A3C;outline-offset:4px}
.xd-pn-t{font-size:21px;line-height:29px;color:var(--text);transition:color .18s ease}
@media (max-width:1100px){.xd-main{grid-template-columns:minmax(0,1fr);padding:16px 24px}.xd-thumbs{flex-direction:row;order:2}.xd-thumb{width:84px;height:84px}.xd-bar,.xd-foot{padding-left:24px;padding-right:24px}}
.xp-split{display:block;position:relative;width:100%;height:100%;overflow:hidden;background:#211E1C}
.xp-split img{position:absolute;top:0;height:100%;width:50%;object-fit:cover}
.xp-split img:first-child{left:0;filter:grayscale(1) sepia(.15)}
.xp-split img:last-child{right:0}
.xp-split:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:#F4EDE1}
.bc{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;gap:6px 0;font-size:15px}
.bc li{display:flex;align-items:center;color:var(--muted)}
.bc li + li:before{content:"/";margin:0 10px;color:var(--stroke)}
.bc a{color:var(--text);min-height:32px;display:inline-flex;align-items:center}
.bc [aria-current]{color:var(--accent-sm);font-weight:500}
.xd-page{background:var(--bg)}
.xd-page > .xd-main{padding:24px clamp(16px,4.2vw,80px)}
.xd-view{max-height:none}
.xd-panel{gap:0;padding:0;overflow:hidden}
.xd-panel > h1{flex:0 0 auto;padding:32px 32px 18px}
.xd-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:18px;padding:0 32px 20px;scrollbar-width:thin;scrollbar-color:#4D4D4D transparent}
.xd-actions{flex:0 0 auto;padding:16px 32px 28px;border-top:1px solid #333;background:#202020}
@media (min-width:1101px){
  .xd-page > .xd-main{grid-template-rows:auto;align-items:start}
  .xd-page .xd-thumbs,.xd-page .xd-mount{align-self:start}
  .xd-panel{contain:size;align-self:stretch}
}
.bc-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px 24px}
.bc-pn{display:flex;align-items:center;gap:8px}
.bc-btn{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border:1px solid var(--stroke);background:transparent;color:var(--text);font:inherit;font-size:14px;font-weight:500;cursor:pointer;transition:color .18s ease}
.bc-btn:hover{color:var(--accent-sm)}
.bc-count{min-width:56px;text-align:center;font-size:15px;font-weight:700;color:var(--muted)}
.xd-page{padding-bottom:68px}
.xd-page .xd-view{aspect-ratio:3 / 2}

/* QR code for this panel */
.xq{display:grid;grid-template-columns:112px minmax(0,1fr);gap:16px;align-items:center;padding-top:16px;border-top:.5px solid #4D4D4D}
.xq-code{width:112px;height:112px;background:#FFFFFF}
.xq-code img{width:100%;height:100%;display:block}
.xq-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.xq-btn{font:inherit;font-size:12px;height:32px;padding:0 10px;border:.5px solid #4D4D4D;border-radius:4px;background:transparent;color:#FFFBF4;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:color .18s ease,border-color .18s ease}
.xq-btn:hover{color:#E07A3C;border-color:#E07A3C}
.qr-sheet{display:none}
.qr-label{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4mm;padding:12mm 8mm;border:.3mm dashed #9A9A9A;break-inside:avoid;color:#171717;font-family:"DM Sans",Arial,sans-serif}
.qr-label img{width:80mm;height:80mm;display:block;margin:1mm 0}
.qr-k{font-size:9pt;letter-spacing:.12em;text-transform:uppercase;color:#5C5C5C}
.qr-t{font-family:"Cormorant Garamond",Georgia,serif;font-size:24pt;font-weight:600;line-height:1.1}
.qr-l{font-size:12pt;color:#333333}
.qr-u{font-family:"DM Mono",monospace;font-size:10pt;color:#B45115;word-break:break-all}
@media print{
  @page{size:A4;margin:12mm}
  html,body{background:#FFFFFF !important}
  div:has(> .qr-sheet) > *:not(.qr-sheet){display:none !important}
  div:has(> .qr-sheet){background:#FFFFFF !important}
  .qr-sheet{display:block !important;max-width:120mm;margin:20mm auto 0}
}
/* Next.js port: the page sits inside <main> in the site shell, so the print sheet hides its siblings there too */
@media print{
  main:has(> .qr-sheet) > *:not(.qr-sheet){display:none !important}
  div:has(> main > .qr-sheet) > *:not(main){display:none !important}
  div:has(> main > .qr-sheet){background:#FFFFFF !important}
}
`;

const NP = PANELS.length;
const SPEEDS = ["0.75×", "1×", "1.25×", "1.5×", "2×"];

type View = "compare" | "then" | "now";

export default function ExhibitionPanelPage({ slug }: { slug: string }) {
  const router = useRouter();
  const found = panelIndex(slug);
  const di = found >= 0 ? found : 0;
  const dp = PANELS[di];

  const [view, setView] = useState<View>("now");
  const [aLang, setALang] = useState<"en" | "ne">("en");
  const [speed, setSpeed] = useState("1×");
  const [playId, setPlayId] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  // The design's goPanel() reset these when it switched panel; here the panel comes from the route,
  // so reset them whenever the slug changes (aLang and speed carry over, as in the design).
  const [seenSlug, setSeenSlug] = useState(slug);
  if (seenSlug !== slug) {
    setSeenSlug(slug);
    setView("now");
    setShared(false);
    setPlayId(null);
  }

  const goPanel = (i: number) => {
    const n = (i + NP) % NP;
    router.push("/exhibition/" + PANELS[n].slug, { scroll: false });
  };

  const pl = playId === dp.slug;
  const isThen = view === "then", isNow = view === "now";
  const prevP = PANELS[(di - 1 + NP) % NP], nextP = PANELS[(di + 1) % NP];
  const qrNum = String(di + 1).padStart(2, "0");
  const qrUrl = qrKit.url(dp.slug);
  const qrSrc = qrKit.src(qrUrl);
  const qrShort = qrKit.short(dp.slug);
  const qrAlt = "QR code for panel " + (di + 1) + ", " + dp.title + ". It opens " + qrShort;
  const qrName = "qr-panel-" + qrNum + "-" + dp.slug;

  const share = () => {
    try { if (navigator.clipboard) navigator.clipboard.writeText(dp.title + ": " + dp.caption).catch(() => {}); } catch {}
    setShared(true);
  };

  const langBtn = (on: boolean): React.CSSProperties => ({ background: on ? "#FFFBF4" : "transparent", color: on ? "#0D0D0D" : "#BABABA" });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* QR PRINT SHEET (shows only when printing) */}
      <div className="qr-sheet" aria-hidden="true">
        <div className="qr-label">
          <span className="qr-k">Every Brick Tells a Story · Panel {qrNum}</span>
          <strong className="qr-t">{dp.title}</strong>
          <img src={qrSrc} alt="" />
          <span className="qr-l">Scan to see this photograph and hear its story</span>
          <span className="qr-u">{qrShort}</span>
        </div>
      </div>

      {/* BREADCRUMB */}
      <section style={{ background: "var(--bg)", padding: "28px clamp(16px, 4.2vw, 80px) 0" }}>
        <div className="bc-row">
          <nav aria-label="Breadcrumb">
            <ol className="bc">
              <li><Link className="nl" href="/">Home</Link></li>
              <li><Link className="nl" href="/exhibition">Exhibition</Link></li>
              <li><Link className="nl" href="/exhibition#photographs">The photographs</Link></li>
              <li><span aria-current="page">{dp.title}</span></li>
            </ol>
          </nav>
          <nav className="bc-pn" aria-label="Previous and next panel">
            <button type="button" className="bc-btn" onClick={() => goPanel(di - 1)} aria-label={"Previous panel: " + prevP.title} title={prevP.title}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>Previous</button>
            <span className="bc-count">{(di + 1) + " / " + NP}</span>
            <button type="button" className="bc-btn" onClick={() => goPanel(di + 1)} aria-label={"Next panel: " + nextP.title} title={nextP.title}>Next<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </nav>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, marginTop: 28 }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--label)" }}>Exhibition panel · {dp.site}</p>
        </div>
      </section>

      {/* PANEL */}
      <div className="xd-page">
        <div className="xd-main">
          <div className="xd-thumbs" role="group" aria-label="Views of this panel">
            <button type="button" className="xd-thumb" onClick={() => setView("now")} aria-pressed={isNow} aria-label="Today, 2026"><img src={dp.now} alt="" /></button>
            <button type="button" className="xd-thumb" onClick={() => setView("then")} aria-pressed={isThen} aria-label={"Archive photograph, " + dp.year}><img src={dp.then} alt="" style={{ filter: "grayscale(1) sepia(.15)" }} /></button>
          </div>
          <div className="xd-mount">
            <div className="xd-view">
              {isThen && <><img className="xd-then" src={dp.then} alt={"Archive photograph of " + dp.site + ", " + dp.year} /><span className="xd-tag" style={{ left: 16 }}>{dp.year}</span></>}
              {isNow && <><img src={dp.now} alt={dp.site + " today, 2026"} /><span className="xd-tag" style={{ right: 16 }}>2026</span></>}
            </div>
          </div>
          <div className="xd-panel">
            <h1 id="xd-title" className="corm" style={{ margin: 0, fontSize: 32, fontWeight: 400, lineHeight: 1.05, color: "#FFFBF4" }}>{dp.title}</h1>
            <div className="xd-scroll">
              <div className="player" role="group" aria-label="Audio guide" style={{ background: "#1D1D1D", border: "1px solid #4D4D4D", borderRadius: 8, padding: 12, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 14, color: "#FFFBF4" }}>Audio guide</span>
                  <div role="group" aria-label="Recording language" style={{ display: "flex", gap: 4 }}>
                    <button type="button" onClick={() => setALang("ne")} aria-pressed={aLang === "ne"} style={{ font: "inherit", fontSize: 12, height: 32, width: 62, border: 0, borderRadius: 4, cursor: "pointer", ...langBtn(aLang === "ne") }}>Nepali</button>
                    <button type="button" onClick={() => setALang("en")} aria-pressed={aLang === "en"} style={{ font: "inherit", fontSize: 12, height: 32, width: 64, border: 0, borderRadius: 4, cursor: "pointer", ...langBtn(aLang === "en") }}>English</button>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button type="button" onClick={() => setPlayId(pl ? null : dp.slug)} aria-pressed={pl} aria-label={(pl ? "Pause" : "Play") + " the audio guide"} style={{ width: 46, height: 40, border: 0, borderRadius: 4, background: "#B45115", color: "#FFFFFF", display: "grid", placeItems: "center", cursor: "pointer" }}>
                    {!pl && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>}
                    {pl && <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>}
                  </button>
                  <div style={{ flex: "1 1 auto", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#BABABA" }}><span>0:00</span><span>1:00</span></div>
                    <div style={{ position: "relative", height: 4, background: "#4D4D4D", borderRadius: 2 }}><span style={{ position: "absolute", left: 0, top: -2, width: 8, height: 8, borderRadius: "50%", background: "#FFFBF4" }} /></div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: "#BABABA" }}>Speed</span>
                  {SPEEDS.map((v) => (
                    <button key={v} type="button" onClick={() => setSpeed(v)} aria-pressed={v === speed} style={{ font: "inherit", fontSize: 12, height: 28, width: 44, border: 0, borderRadius: 4, cursor: "pointer", ...langBtn(v === speed) }}>{v}</button>
                  ))}
                </div>
                {pl && <p role="status" style={{ margin: 0, fontSize: 12, color: "#E07A3C" }}>{"The " + (aLang === "ne" ? "Nepali" : "English") + " recording for this panel will be added before 19 January. The transcript is below."}</p>}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <p style={{ margin: 0, fontSize: 12, color: "#989898" }}>Transcript</p>
                {dp.paras.map((tp, k) => (
                  <p key={k} style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 500, lineHeight: "22px", color: "#FFFFFF" }}>{tp}</p>
                ))}
              </div>
              <dl style={{ margin: 0, paddingTop: 16, borderTop: ".5px solid #4D4D4D", display: "grid", gridTemplateColumns: "52px 1fr", gap: 12, fontSize: 12 }}>
                <dt style={{ color: "#989898" }}>Panel</dt><dd style={{ margin: 0, color: "#FFFBF4" }}>{dp.caption}</dd>
                <dt style={{ color: "#989898" }}>Credit</dt><dd style={{ margin: 0, color: "#FFFBF4" }}>Bhaktapur Development Project archive / photograph 2026</dd>
                <dt style={{ color: "#989898" }}>Theme</dt><dd style={{ margin: 0, color: "#FFFBF4" }}>{dp.theme}</dd>
              </dl>
              <div className="xq">
                <div className="xq-code"><img src={qrSrc} alt={qrAlt} /></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, color: "#989898" }}>QR code for this panel</p>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: "19px", color: "#FFFBF4" }}>Scan to see this photograph and hear its story</p>
                  <p className="mono" style={{ margin: 0, fontSize: 11, color: "#E07A3C", wordBreak: "break-all" }}>{qrShort}</p>
                  <div className="xq-acts">
                    <button type="button" className="xq-btn" onClick={() => qrKit.pngFile(qrUrl, qrName, [dp.title, "Scan to see this photograph and hear its story", qrShort])} aria-label="Download the QR code as PNG"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>PNG</button>
                    <button type="button" className="xq-btn" onClick={() => qrKit.svgFile(qrUrl, qrName)} aria-label="Download the QR code as SVG"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>SVG</button>
                    <button type="button" className="xq-btn" onClick={() => qrKit.print()} aria-label="Print the QR code"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" /></svg>Print</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="xd-actions" style={{ display: "flex", gap: 8 }}>
              <Link href="/visit" style={{ flex: "1 1 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 44, background: "#FFFBF4", color: "#0D0D0D", fontSize: 14, textDecoration: "none", border: "1px solid #4D4D4D" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>See on the map</Link>
              <button type="button" onClick={share} style={{ flex: "1 1 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 44, background: "transparent", color: "#FFFBF4", font: "inherit", fontSize: 14, border: ".5px solid #4D4D4D", cursor: "pointer" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></svg>{shared ? "Link copied" : "Share"}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
