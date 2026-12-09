"use client";

import { Fragment, useMemo, useState } from "react";
import {
  MAP_LANES, MAP_PATHS, MAP_STREETS, VISIT_CREDIT, VISIT_LBL, VISIT_PLACES, VISIT_ROUTE, VISIT_THEMES,
} from "@/lib/data/visit";

const css = String.raw`
.vi-grid{display:grid;grid-template-columns:minmax(250px,.8fr) minmax(0,2fr) minmax(330px,1fr);gap:24px;align-items:stretch}
@media (max-width:1180px){.vi-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.vi-map-wrap{grid-column:1 / -1;order:-1}}
@media (max-width:760px){.vi-grid{grid-template-columns:minmax(0,1fr)}}
.vi-side{background:#202020;color:#FFFFFF;padding:28px 24px;display:flex;flex-direction:column;min-width:0}
.vi-item{all:unset;box-sizing:border-box;display:grid;grid-template-columns:34px 1fr;gap:12px;width:100%;padding:14px 12px;border-top:1px solid #3A3A3A;cursor:pointer;transition:color .18s ease}
.vi-item:hover .vi-name{color:#E07A3C}
.vi-item:focus-visible{outline:2px solid #E07A3C;outline-offset:2px}
.vi-num{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700}
.vi-name{font-size:17px;font-weight:700;line-height:22px;transition:color .18s ease}
.vi-map-wrap{position:relative;background:#ECE4D7;min-height:640px;overflow:hidden}
.vi-canvas > svg{display:block;width:100%;height:100%;position:absolute;inset:0}
.vi-zoom{position:absolute;right:16px;top:16px;display:flex;flex-direction:column;gap:6px;z-index:3}
.vi-zbtn{width:40px;height:40px;border:1px solid #CFC6B8;background:#FFFFFF;color:#171717;font:inherit;font-size:20px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:color .18s ease}
.vi-zbtn:hover{color:#B45115}
.vi-tip{position:absolute;left:0;bottom:0;width:250px;box-sizing:border-box;background:#171717;color:#FFFFFF;padding:12px 14px;font-family:"DM Sans",sans-serif}
.vi-tip:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#171717}
.vi-panel{background:#202020;color:#FFFFFF;padding:36px 32px;display:flex;flex-direction:column;gap:18px;min-width:0}
.player{background:#202020;border:1px solid #3A3A3A;border-radius:8px;padding:16px}
.pl-chip{font:inherit;font-size:13px;min-height:32px;padding:0 12px;border:0;border-radius:4px;cursor:pointer;transition:color .18s ease}
.pl-chip[aria-pressed="false"]:hover{color:#FFFFFF !important}
.pl-play{width:46px;height:46px;flex:0 0 auto;border:0;border-radius:4px;background:#B45115;color:#FFFFFF;display:grid;place-items:center;cursor:pointer;transition:filter .18s ease}
.pl-play:hover{filter:brightness(1.12)}
.pl-track{position:relative;height:3px;background:#4D4D4D;border-radius:2px;margin-top:10px}
.pl-dot{position:absolute;left:0;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#FFFFFF}
.vi-tr p{margin:0 0 14px;font-size:16px;line-height:24px;color:#FFFFFF}
.vi-tr p:last-child{margin-bottom:0}
.vi-act{flex:1 1 0;min-height:48px;display:flex;align-items:center;justify-content:center;gap:10px;font:inherit;font-size:15px;cursor:pointer;transition:color .18s ease}
.vi-act.solid{background:#FFFFFF;color:#171717;border:1px solid #FFFFFF}
.vi-act.solid:hover{color:#B45115}
.vi-act.ghost{background:transparent;color:#FFFFFF;border:1px solid #3A3A3A}
.vi-act.ghost:hover{color:#E07A3C}
.vi-pn{all:unset;cursor:pointer;display:flex;flex-direction:column;gap:6px;max-width:42%}
.vi-pn:hover .vi-pn-t{color:var(--accent-sm)}
.vi-pn:focus-visible{outline:2px solid var(--accent-sm);outline-offset:4px}
.vi-pn-t{font-size:26px;line-height:1.2;transition:color .18s ease}

.vi-dist{margin:0;display:flex;align-items:flex-start;gap:8px;font-size:14px;line-height:20px;color:#D9D9D9}
.vi-dist svg{flex:0 0 auto;margin-top:2px;color:#E07A3C}
.vinfo{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 36px}
@media (min-width:1100px){.vinfo{grid-template-columns:minmax(0,1.6fr) repeat(4,minmax(0,1fr))}}
.vinfo details{border-top:1px solid var(--stroke);padding:18px 0 22px}
.vinfo summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;line-height:28px}
.vinfo summary::-webkit-details-marker{display:none}
.vinfo summary:before{content:"";width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:9px solid currentColor;transition:transform .18s ease;transform:rotate(-90deg)}
.vinfo details[open] summary:before{transform:none}
.vinfo summary:hover{color:var(--accent-sm)}
.vinfo p{margin:10px 0 0;font-size:16px;line-height:25px}
.vinfo .chk{font-size:14px;color:var(--label)}
.vinfo ol{margin:12px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:15px;line-height:22px}
.vinfo ol li{display:grid;grid-template-columns:26px 1fr auto;gap:8px;align-items:baseline}
.vinfo ol b{color:var(--accent-sm)}
.vinfo ol span:last-child{color:var(--label);font-size:14px;text-align:right}
.vi-fig{margin:0;display:flex;flex-direction:column;gap:8px}
.vi-fig img,.vi-ph{display:block;width:100%;height:auto;object-fit:cover;background:#171717}
.vi-fig.portrait{flex-direction:row;align-items:flex-end;gap:16px}
.vi-fig.portrait img,.vi-fig.portrait .vi-ph{width:auto;height:340px;max-width:62%;flex:0 0 auto}
.vi-fig.portrait figcaption{flex:1 1 0;padding-bottom:2px}
.vi-fig.landscape img,.vi-fig.landscape .vi-ph{max-height:300px}
.vi-ph{display:grid;place-items:center;border:1px dashed #4D4D4D;background:#1A1A1A;color:#8C8C8C;font-size:13px}
.vi-fig figcaption{font-size:13px;line-height:19px;color:#BABABA}
.vi-track{position:relative;timeline-scope:--v1,--v2,--v3,--v4,--v5,--v6}
.vi-stick{position:sticky;top:101px;z-index:2;height:min(calc(100vh - 121px),860px);min-height:600px;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(360px,1fr);gap:24px;box-sizing:border-box;padding-bottom:20px}
.vi-stick .vi-map-wrap{min-height:0;height:100%}
.vi-stack{position:relative;min-width:0;height:100%}
.vi-stack .vi-panel{position:absolute;inset:0;overflow-y:auto;scrollbar-width:thin;box-sizing:border-box}
.vi-steps{margin-top:calc(-1 * min(calc(100vh - 121px),860px));position:relative;z-index:1;pointer-events:none}
.vi-step{height:640px;view-timeline-inset:300px calc(100% - 301px)}
.vi-canvas{position:absolute;left:0;right:0;top:50%;aspect-ratio:1080 / 979;translate:0 -50%;transform-origin:0 0;transition:transform .5s ease}
.vi-pin{all:unset;position:absolute;width:0;height:0;cursor:pointer;z-index:1}
.vi-pin-on{cursor:default;pointer-events:none;z-index:3}
.vi-inner{position:absolute;left:0;top:0;transform-origin:0 0;display:block}
.vi-mk{position:absolute;left:-16px;top:-44px;width:32px;height:46px;display:block}
.vi-mk svg{display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.vi-mk-on{left:-22px;top:-61px;width:44px;height:63px}
.vi-n{position:absolute;left:0;right:0;top:9px;text-align:center;font-size:13px;font-weight:700;line-height:16px;color:#FFFFFF;font-family:"DM Sans",sans-serif}
.vi-mk-on .vi-n{top:13px;font-size:17px;line-height:20px}
.vi-lbl{position:absolute;white-space:nowrap;font-family:"DM Sans",sans-serif;font-size:14px;font-weight:700;line-height:18px;color:#2A2420;background:rgba(255,251,244,.88);padding:2px 6px;border-radius:3px;transition:color .18s ease}
.vi-pin:hover .vi-lbl,.vi-pin:focus-visible .vi-lbl{color:#B45115}
.vi-pin:focus-visible .vi-mk path{stroke:#171717;stroke-width:3.5}
.vi-lbl-on{font-size:16px;line-height:20px;color:#FFFFFF;background:#B45115;padding:4px 10px}
.vi-pulse{position:absolute;left:-18px;top:-9px;width:36px;height:18px;border-radius:50%;background:rgba(180,81,21,.35);box-shadow:0 0 0 6px rgba(180,81,21,.15)}
.vi-on{opacity:0;visibility:hidden}
.vi-on.vi-first{opacity:1;visibility:visible}
@supports (animation-timeline: view()){
  .vi-on.vi-first{opacity:0;visibility:hidden}
  .vi-on{animation:viOn linear none;animation-range:cover 0% cover 100%}
}
@keyframes viOn{from,to{opacity:1;visibility:visible}}
@media (max-width:1100px){.vi-stick{grid-template-columns:minmax(0,1fr) minmax(320px,.9fr)}}
`;

const SPEEDS = ["0.75×", "1×", "1.25×", "1.5×", "2×"];
const VX = 380, VY = -60, VW = 1080, VH = 979;
const PIN_D = "M0 0 C-4 -9 -15 -15 -15 -26 A15 15 0 1 1 15 -26 C15 -15 4 -9 0 0 Z";
const STICK_H = "min(calc(100vh - 121px), 860px)";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const srOnly: React.CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" };
/** Ponds: rect x, y, w, h and the name printed above it (if any). */
const ponds: [number, number, number, number, string?][] = [
  [556, 388, 30, 22], [650, 368, 16, 14], [760, 104, 22, 22, "Byasi Pond"], [975, 96, 24, 26, "Bhoulwa Pukhu"], [1148, 176, 30, 30],
  [1290, 214, 40, 18, "Salan Ganesh Pukhu"], [1378, 22, 30, 22, "Kwathando Pokhari"], [1262, 516, 34, 14, "Khacha Pokhari"],
  [470, 560, 26, 22], [880, 760, 40, 26, "Guhey Pokhari"],
];
const temples: [number, number, number, number][] = [
  [540, 424, 16, 18], [683, 394, 22, 26], [746, 458, 26, 22], [652, 447, 60, 10], [752, 520, 22, 18], [740, 560, 16, 14],
  [445, 378, 12, 14], [1352, 250, 30, 22], [1395, 262, 18, 14],
];
const shrines: [number, number][] = [[526, 420], [548, 412], [570, 438], [664, 430], [676, 420], [690, 392], [1340, 248]];
const areaNames: [number, number, string][] = [
  [600, 476, "DURBAR SQUARE"], [790, 506, "TAUMADHI"], [1360, 300, "DATTATREYA"], [430, 360, "SIDDHA POKHARI ←"],
];

export default function VisitPage() {
  const [q, setQ] = useState("");
  const [themeFilter, setThemeFilter] = useState("all");
  const [sel, setSel] = useState<string>("pujari-math");
  const [zoom, setZoom] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [audioLang, setAudioLang] = useState<"en" | "ne">("ne");
  const [speed, setSpeed] = useState("1×");
  const [shared, setShared] = useState(false);

  const qq = q.trim().toLowerCase();
  const tf = themeFilter || "all";
  const list = useMemo(
    () => VISIT_PLACES.filter((p) => (tf === "all" || p.theme === tf) && (!qq || (p.name + " " + p.place + " " + p.title + " " + p.line + " " + p.paras.join(" ")).toLowerCase().indexOf(qq) !== -1)),
    [tf, qq],
  );
  let selId: string | null = sel;
  if (!list.some((p) => p.id === selId)) selId = list.length ? list[0].id : null;
  const si = list.findIndex((p) => p.id === selId);
  const sp = si === -1 ? null : list[si];
  const z = zoom || 1;
  const cx = (sp && z > 1 ? sp.x : 950) - VX, cy = (sp && z > 1 ? sp.y : 330) - VY;
  const tx = clamp(VW / 2 - cx * z, VW - VW * z, 0), ty = clamp(VH / 2 - cy * z, VH - VH * z, 0);
  const mapTransform = "translate(" + (tx / VW * 100) + "%, " + (ty / VH * 100) + "%) scale(" + z + ")";
  const routeW = 4 / z;
  const routeDash = (10 / z) + " " + (8 / z);

  const pick = (id: string) => { setSel(id); setPlaying(false); setShared(false); };
  const goTo = (id: string) => {
    pick(id);
    try { const el = document.getElementById("vi-step-" + id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {}
  };

  const isPlaying = playing && !!sp;
  const pendingNote = "The " + (audioLang === "ne" ? "Nepali" : "English") + " recording for this site will be added before 19 January. The transcript is below.";
  const playLabel = (isPlaying ? "Pause " : "Play ") + (sp ? sp.title : "");
  const share = () => {
    try { if (navigator.clipboard && sp) navigator.clipboard.writeText(sp.name + ", " + sp.place + ": " + sp.title).catch(() => {}); } catch {}
    setShared(true);
  };
  const clearFilters = () => { setQ(""); setThemeFilter("all"); };
  const themeOptions = [{ value: "all", label: "All themes" }].concat(VISIT_THEMES.map((t) => ({ value: t, label: t })));

  const pins = list.map((p, i) => {
    const L = VISIT_LBL[p.id] || { a: "start", dx: 20, dy: -18 };
    const end = L.a === "end";
    const n = VISIT_PLACES.indexOf(p) + 1;
    return {
      id: p.id, n, name: p.name, left: ((p.x - VX) / VW * 100) + "%", top: ((p.y - VY) / VH * 100) + "%", inv: String(1 / z),
      lx: L.dx + "px", ly: (L.dy - 10) + "px", lxOn: (L.dx + (end ? -6 : 6)) + "px", lyOn: (L.dy - 13) + "px", lt: end ? "-100% 0" : "0 0",
      cls: i === 0 ? "vi-first" : "", tl: "--v" + (i + 1),
      label: n + ". " + p.name + ". " + p.line + " " + p.year,
    };
  });

  const details = list.map((p, i) => ({
    id: p.id, name: p.name, title: p.title, paras: p.paras,
    img: p.img, hasImg: !!p.img, alt: p.alt, cap: p.cap, ratio: p.iw + " / " + p.ih, orient: p.ih > p.iw ? "portrait" : "landscape",
    theme: p.theme, year: p.year, credit: VISIT_CREDIT,
    kicker: "Stop " + (VISIT_PLACES.indexOf(p) + 1) + " of " + VISIT_PLACES.length + " · " + p.place,
    dist: i === 0 ? "Start here. The whole route is about 2.3 km, about 30 minutes on foot." : (p.walk + " from " + list[i - 1].name + ", approximately"),
    playerLabel: "Audio guide: " + p.title,
    hint: i < list.length - 1 ? "Keep scrolling for " + list[i + 1].name + " ↓" : "That is the end of the route.",
    cls: i === 0 ? "vi-first" : "", tl: "--v" + (i + 1), stepId: "vi-step-" + p.id,
    h: i === list.length - 1 ? "calc(640px + " + STICK_H + " - 340px)" : "640px",
  }));

  const chip = (on: boolean): React.CSSProperties => ({ background: on ? "#FFFFFF" : "transparent", color: on ? "#171717" : "#BABABA" });
  const svgText = { fontFamily: "DM Sans, sans-serif" };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div style={{ display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 16, padding: "10px clamp(16px, 4vw, 80px)" }}>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-search" style={srOnly}>Search sites by name or place</label>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", left: 12, top: 13, color: "var(--text)", pointerEvents: "none" }}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input id="tb-search" className="tool-in" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" style={{ width: "100%", padding: "0 12px 0 36px" }} />
        </div>
        <div style={{ position: "relative", width: "min(305px, 100%)" }}>
          <label htmlFor="tb-theme" style={srOnly}>Select theme</label>
          <select id="tb-theme" className="tool-in" value={themeFilter} onChange={(e) => setThemeFilter(e.target.value)} style={{ width: "100%", padding: "0 40px 0 12px", appearance: "none", WebkitAppearance: "none", cursor: "pointer" }}>
            {themeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", right: 14, top: 13, pointerEvents: "none" }}><path d="M6 9l6 6 6-6" /></svg>
        </div>
      </div>

      <section aria-label="Walking map" style={{ background: "var(--bg)", padding: "40px clamp(16px, 4.2vw, 80px) 0" }}>
        {!!sp && (
          <div className="vi-track">
            <div className="vi-stick">
              <div className="vi-map-wrap" role="region" aria-label="Map of the walking route">
                <div className="vi-canvas" style={{ transform: mapTransform }}>
                  <svg viewBox="380 -60 1080 979" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="vi-map-t">
                    <title id="vi-map-t">Schematic map of Bhaktapur old town with every site on the walking route marked and named</title>
                    <rect x="300" y="-260" width="1320" height="1200" fill="#ECE4D7" />
                    <path d="M1340 860 C 1400 780, 1450 760, 1560 740" fill="none" stroke="#9EC2CC" strokeWidth={26} strokeLinecap="round" />
                    <text x="1380" y="815" fontSize="13" fill="#4F7A88" fontStyle="italic" fontFamily="DM Sans, sans-serif">Hanumante River</text>
                    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d={MAP_LANES} stroke="#DCD1C1" strokeWidth={7.5} />
                      <path d={MAP_STREETS} stroke="#D6CAB8" strokeWidth={12} />
                      <path d={MAP_LANES} stroke="#FFFFFF" strokeWidth={5} />
                      <path d={MAP_STREETS} stroke="#FFFFFF" strokeWidth={9} />
                      <path d={MAP_PATHS} stroke="#8C7B66" strokeWidth={1.6} strokeDasharray="3 4" />
                    </g>
                    <path d="M560 412 L700 432 L712 456 L640 452 L566 440 Z" fill="#F4E9DA" stroke="#E2D2BB" strokeWidth={1.5} />
                    <path d="M728 458 L790 470 L782 492 L734 484 Z" fill="#F4E9DA" stroke="#E2D2BB" strokeWidth={1.5} />
                    <path d="M1320 258 L1400 246 L1404 272 L1328 282 Z" fill="#F4E9DA" stroke="#E2D2BB" strokeWidth={1.5} />
                    {ponds.map(([x, y, w, h, name]) => (
                      <Fragment key={"pond" + x}>
                        <rect x={x} y={y} width={w} height={h} rx="2" fill="#9EC2CC" stroke="#7FA9B5" strokeWidth={1.5} />
                        {name && <text x={x + w / 2} y={y - 7} textAnchor="middle" fontSize="12.5" fill="#3F6B7A" {...svgText}>{name}</text>}
                      </Fragment>
                    ))}
                    {temples.map(([x, y, w, h], i) => (
                      <rect key={"tmp" + i} x={x} y={y} width={w} height={h} fill="#A33A26" stroke="#7E2A1A" strokeWidth={1} />
                    ))}
                    {shrines.map(([x, y], i) => (
                      <path key={"shr" + i} d="M0 0 L-6 0 L-6 -3 L-9 -3 L0 -9 L9 -3 L6 -3 L6 0 Z M-4 -9 L0 -14 L4 -9 Z" transform={`translate(${x} ${y})`} fill="#1F3A5F" />
                    ))}
                    {areaNames.map(([x, y, t]) => (
                      <text key={t} x={x} y={y} fontSize="12" letterSpacing="1.5" fill="#7A6A55" fontWeight="600" {...svgText}>{t}</text>
                    ))}
                    <path d={VISIT_ROUTE} fill="none" stroke="#B45115" strokeWidth={routeW} strokeDasharray={routeDash} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {/* every site: map marker and name */}
                  {pins.map((p) => (
                    <button key={p.id} type="button" className="vi-pin" style={{ left: p.left, top: p.top }} onClick={() => goTo(p.id)} aria-label={p.label}>
                      <span className="vi-inner" style={{ scale: p.inv }}>
                        <span className="vi-mk"><svg viewBox="-16 -44 32 46" width="32" height="46" aria-hidden="true"><path d={PIN_D} fill="#B45115" stroke="#FFFFFF" strokeWidth={2.5} /></svg><span className="vi-n">{p.n}</span></span>
                        <span className="vi-lbl" style={{ left: p.lx, top: p.ly, translate: p.lt }}>{p.name}</span>
                      </span>
                    </button>
                  ))}
                  {/* the active site, drawn on top while its step is in view */}
                  {pins.map((p) => (
                    <span key={"on-" + p.id} className={"vi-pin vi-pin-on vi-on " + p.cls} style={{ left: p.left, top: p.top, animationTimeline: p.tl }} aria-hidden="true">
                      <span className="vi-inner" style={{ scale: p.inv }}>
                        <span className="vi-pulse" />
                        <span className="vi-mk vi-mk-on"><svg viewBox="-16 -44 32 46" width="44" height="63" aria-hidden="true"><path d={PIN_D} fill="#171717" stroke="#E07A3C" strokeWidth={2.5} /></svg><span className="vi-n">{p.n}</span></span>
                        <span className="vi-lbl vi-lbl-on" style={{ left: p.lxOn, top: p.lyOn, translate: p.lt }}>{p.name}</span>
                      </span>
                    </span>
                  ))}
                </div>
                <div className="vi-zoom" role="group" aria-label="Map zoom">
                  <button type="button" className="vi-zbtn" onClick={() => setZoom(Math.min(3, z + 0.6))} aria-label="Zoom in">+</button>
                  <button type="button" className="vi-zbtn" onClick={() => setZoom(Math.max(1, z - 0.6))} aria-label="Zoom out">−</button>
                  <button type="button" className="vi-zbtn" onClick={() => setZoom(1)} aria-label="Show the whole route" style={{ fontSize: 13, fontWeight: 700 }}>Fit</button>
                </div>
                <div style={{ position: "absolute", left: 16, bottom: 16, background: "rgba(255,255,255,.92)", color: "#171717", padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6, fontSize: 13, zIndex: 2 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}><svg width="14" height="18" viewBox="-16 -42 32 44" aria-hidden="true"><path d={PIN_D} fill="#B45115" /></svg>Site on the route</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}><svg width="14" height="18" viewBox="-16 -42 32 44" aria-hidden="true"><path d={PIN_D} fill="#171717" stroke="#E07A3C" strokeWidth={3} /></svg>Site you are reading about</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}><svg width="22" height="6" aria-hidden="true"><line x1="1" y1="3" x2="21" y2="3" stroke="#B45115" strokeWidth={2.5} strokeDasharray="5 4" /></svg>Walking route</span>
                  <span style={{ color: "#6B6B6B" }}>Scroll to walk the route. Schematic, positions approximate.</span>
                </div>
              </div>
              <div className="vi-stack" aria-live="polite">
                {details.map((d) => (
                  <article key={d.id} className={"vi-panel vi-on " + d.cls} style={{ animationTimeline: d.tl }} aria-label={d.name}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <h2 className="corm" style={{ margin: 0, fontSize: 40, fontWeight: 500, lineHeight: 1.1 }}>{d.name}</h2>
                      <p style={{ margin: 0, fontSize: 13, fontStyle: "italic", fontWeight: 500, letterSpacing: ".04em", textTransform: "uppercase", color: "#E07A3C" }}>{d.kicker}</p>
                    </div>
                    <p className="vi-dist"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="13" cy="4" r="2" /><path d="M9 21l2-6 3 3v3M7 12l3-4 3 1 2 3 3 1M10 8l-1 5" /></svg><span>{d.dist}</span></p>
                    <figure className={"vi-fig " + d.orient}>
                      {d.hasImg ? (
                        <img src={d.img} alt={d.alt} loading="lazy" style={{ aspectRatio: d.ratio }} />
                      ) : (
                        <div className="vi-ph" style={{ aspectRatio: d.ratio }}>Photograph to come</div>
                      )}
                      <figcaption>{d.cap}</figcaption>
                    </figure>
                    <div className="player" role="group" aria-label={d.playerLabel}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 15, fontWeight: 500 }}>Audio guide</span>
                        <div role="group" aria-label="Recording language" style={{ display: "flex", gap: 4 }}>
                          <button type="button" className="pl-chip" onClick={() => setAudioLang("ne")} aria-pressed={audioLang === "ne"} style={chip(audioLang === "ne")}>Nepali</button>
                          <button type="button" className="pl-chip" onClick={() => setAudioLang("en")} aria-pressed={audioLang === "en"} style={chip(audioLang === "en")}>English</button>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                        <button type="button" className="pl-play" onClick={() => setPlaying(!isPlaying)} aria-label={playLabel} aria-pressed={isPlaying}>
                          {!isPlaying && (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
                          )}
                          {isPlaying && (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
                          )}
                        </button>
                        <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#BABABA" }}><span>0:00</span><span>--:--</span></div>
                          <div className="pl-track"><span className="pl-dot" /></div>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginTop: 14 }}>
                        <span style={{ fontSize: 13, color: "#BABABA", marginRight: 6 }}>Speed</span>
                        {SPEEDS.map((v) => (
                          <button key={v} type="button" className="pl-chip" onClick={() => setSpeed(v)} aria-pressed={v === speed} style={chip(v === speed)}>{v}</button>
                        ))}
                      </div>
                      {isPlaying && <p style={{ margin: "12px 0 0", fontSize: 13, color: "#E07A3C" }}>{pendingNote}</p>}
                    </div>
                    <div>
                      <p style={{ margin: "0 0 8px", fontSize: 13, color: "#8C8C8C" }}>Transcript</p>
                      <div className="vi-tr">
                        {d.paras.map((tp, k) => <p key={k}>{tp}</p>)}
                      </div>
                    </div>
                    <dl style={{ margin: 0, paddingTop: 16, borderTop: "1px solid #3A3A3A", display: "grid", gridTemplateColumns: "72px 1fr", gap: "8px 12px", fontSize: 13 }}>
                      <dt style={{ color: "#8C8C8C" }}>Credit</dt><dd style={{ margin: 0 }}>{d.credit}</dd>
                      <dt style={{ color: "#8C8C8C" }}>Theme</dt><dd style={{ margin: 0 }}>{d.theme}</dd>
                      <dt style={{ color: "#8C8C8C" }}>Worked on</dt><dd style={{ margin: 0 }}>{d.year}</dd>
                    </dl>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button type="button" className="vi-act solid" onClick={() => { setSel(d.id); setZoom(2.2); }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                        Zoom in on the map
                      </button>
                      <button type="button" className="vi-act ghost" onClick={share}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></svg>
                        {shared ? "Link copied" : "Share"}
                      </button>
                    </div>
                    <p style={{ margin: "auto 0 0", paddingTop: 8, fontSize: 13, color: "#8C8C8C" }}>{d.hint}</p>
                  </article>
                ))}
              </div>
            </div>
            {/* scroll steps: one per site; each one's pass through the reading line makes its site active */}
            <div className="vi-steps" aria-hidden="true">
              {details.map((d) => (
                <div key={d.stepId} className="vi-step" id={d.stepId} style={{ viewTimelineName: d.tl, height: d.h } as React.CSSProperties} />
              ))}
            </div>
          </div>
        )}
        {list.length === 0 && (
          <p style={{ margin: 0, padding: "80px 0", fontSize: 18 }}>No sites match. <button type="button" onClick={clearFilters} style={{ font: "inherit", color: "var(--accent-sm)", background: "none", border: 0, padding: 0, textDecoration: "underline", cursor: "pointer" }}>Clear the search</button></p>
        )}
      </section>

      <section aria-labelledby="vinfo-h" style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 0" }}>
        <p id="vinfo-h" style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--accent-sm)" }}>Visitor information</p>
        <div className="vinfo">
          <details open>
            <summary>The walking route</summary>
            <p>Six stops, about 2.3 km and about 30 minutes on foot, starting at Pujari Math on Dattatreya Square. There is far more than this. Turn down a lane.</p>
            <ol>
              <li><b>1</b><span>Pujari Math</span><span>Start</span></li>
              <li><b>2</b><span>Chyasilin Mandap</span><span>1.25 km · 17 min</span></li>
              <li><b>3</b><span>Nag Pokhari</span><span>100 m · 2 min</span></li>
              <li><b>4</b><span>Pottery Square</span><span>300 m · 4 min</span></li>
              <li><b>5</b><span>Taumadhi Square</span><span>220 m · 3 min</span></li>
              <li><b>6</b><span>Bholachhen</span><span>390 m · 5 min</span></li>
            </ol>
            <p className="chk">Distances are approximate, measured along the route. Last checked: to be confirmed before launch</p>
          </details>
          <details open>
            <summary>Getting there</summary>
            <p>Bhaktapur is about 12 km east of Kathmandu, reached by bus or taxi. Allow about an hour. The exhibition is at Bhaktapur Durbar Square, a short walk from stop 2.</p>
            <p className="chk">Last checked: to be confirmed before launch</p>
          </details>
          <details open>
            <summary>Entry fee</summary>
            <p>Visitors from outside Nepal pay a fee on entering the old town. It pays for the upkeep of monuments and streets. Check the current amount with Bhaktapur Municipality. Entry to the exhibition is free.</p>
            <p className="chk">Last checked: to be confirmed before launch</p>
          </details>
          <details open>
            <summary>Festivals</summary>
            <p>Bisket Jatra at the Nepali new year, in April, and Gai Jatra, in August or September. Squares and lanes are crowded on festival days.</p>
            <p className="chk">Last checked: to be confirmed before launch</p>
          </details>
          <details open>
            <summary>Visiting respectfully</summary>
            <p>Some temples are open to Hindus only. Ask before photographing people and rituals.</p>
            <p className="chk">Last checked: to be confirmed before launch</p>
          </details>
        </div>
      </section>
    </>
  );
}
