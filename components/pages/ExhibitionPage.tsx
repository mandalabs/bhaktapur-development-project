"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PANELS, qrKit } from "@/lib/data/exhibition";

const css = String.raw`
.xb-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--stroke);border-bottom:1px solid var(--stroke)}
.xb-facts > div{padding:28px 24px;border-left:1px solid var(--stroke)}
.xb-facts > div:first-child{border-left:0;padding-left:0}
@media (max-width:900px){.xb-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.xb-facts > div:nth-child(3){border-left:0;padding-left:0}.xb-facts > div:nth-child(n+3){border-top:1px solid var(--stroke)}}
.xb-look{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
@media (max-width:1100px){.xb-look{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.xb-look{grid-template-columns:minmax(0,1fr)}}
.xb-card{display:flex;flex-direction:column;gap:16px;text-decoration:none;color:inherit}
.xb-card img{width:100%;aspect-ratio:4 / 5;object-fit:cover;display:block;background:#FFFBF4}
a.xb-card:hover .xb-card-t{color:var(--accent-sm)}
.xb-card-t{transition:color .18s ease}
.xb-tabs{display:flex;gap:4px;flex-wrap:wrap}
.xb-tab{font:inherit;font-size:15px;font-weight:500;min-height:44px;padding:0 18px;border:1px solid var(--stroke);background:transparent;color:var(--text);cursor:pointer;transition:color .18s ease}
.xb-tab:hover{color:var(--accent-sm)}
.xb-paint{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:20px}
@media (max-width:1100px){.xb-paint{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.xb-paint{grid-template-columns:repeat(2,minmax(0,1fr))}}
.xb-frame{aspect-ratio:3 / 4;background:var(--bg2);border:1px dashed var(--stroke);display:flex;align-items:center;justify-content:center;text-align:center;padding:16px;box-sizing:border-box;overflow:hidden}
.xb-frame img{width:100%;height:100%;object-fit:cover;display:block}
.xb-frame.has{border:0;padding:0}
.xb-prog{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.xb-prog li{display:grid;grid-template-columns:120px minmax(0,1fr);gap:24px;padding:22px 0;border-top:1px solid var(--stroke)}
.xb-prog li:last-child{border-bottom:1px solid var(--stroke)}

/* Exhibition panels */
.xp-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px 32px}
@media (max-width:1100px){.xp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.xp-grid{grid-template-columns:minmax(0,1fr)}}
.xp-card{display:flex;flex-direction:column;gap:12px}
.xp-open{all:unset;cursor:pointer;display:block;position:relative;aspect-ratio:4 / 3;background:#FFFBF4;padding:10px;box-sizing:border-box}
.xp-open:focus-visible{outline:2px solid var(--accent-sm);outline-offset:3px}
.xp-img{display:block;width:100%;height:100%;object-fit:cover;background:#211E1C;transition:transform .5s ease}
/* Same size for every card: the photo box never grows with the image, titles and captions keep a fixed number of lines, and the buttons sit on one line across a row */
.xp-open{overflow:hidden;min-height:0;height:auto}
.xp-open > .xp-img{position:absolute;inset:10px;width:calc(100% - 20px);height:calc(100% - 20px)}
.xp-grid{align-items:stretch}
.xp-card{height:100%}
.xp-card > h3{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-height:2.3em}
.xp-card > p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;min-height:69px}
.xp-card > .xp-row{margin-top:auto}
.xp-open:hover .xp-img{transform:scale(1.03)}
.xp-split{display:block;position:relative;width:100%;height:100%;overflow:hidden;background:#211E1C}
.xp-split img{position:absolute;top:0;height:100%;width:50%;object-fit:cover}
.xp-split img:first-child{left:0;filter:grayscale(1) sepia(.15)}
.xp-split img:last-child{right:0}
.xp-split:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:#F4EDE1}
.xp-open:hover .xp-split img{transform:scale(1.03)}
.xp-split img{transition:transform .5s ease}
.xp-num{position:absolute;left:20px;top:20px;background:#FFFBF4;color:#5C5C5C;font-size:13px;font-weight:500;padding:3px 9px;border-radius:4px}
.xp-row{display:flex;justify-content:space-between;align-items:center;gap:12px}
.xp-listen{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border:1px solid var(--stroke);background:transparent;color:var(--text);font:inherit;font-size:14px;font-weight:500;cursor:pointer;transition:color .18s ease}
.xp-listen:hover{color:var(--accent-sm)}
.xp-listen[aria-pressed="true"]{background:#B45115;border-color:#B45115;color:#FFFFFF}
.xp-more{font-size:14px;font-weight:500;color:var(--text);background:none;border:0;cursor:pointer;min-height:40px;font-family:inherit;transition:color .18s ease}
.xp-more:hover{color:var(--accent-sm)}
/* Panel detail */
.xd{position:fixed;inset:0;z-index:100;background:#000000;color:#FFFFFF;display:flex;flex-direction:column;overflow:auto}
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
.xd-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:12px 80px 24px;flex:0 0 auto}
.xd-pn{all:unset;cursor:pointer;display:flex;flex-direction:column;gap:4px;max-width:34%}
.xd-pn:hover .xd-pn-t{color:#E07A3C}
.xd-pn:focus-visible{outline:2px solid #E07A3C;outline-offset:4px}
.xd-pn-t{font-size:21px;line-height:29px;color:#ECE3D4;transition:color .18s ease}
@media (max-width:1100px){.xd-main{grid-template-columns:minmax(0,1fr);padding:16px 24px}.xd-thumbs{flex-direction:row;order:2}.xd-thumb{width:84px;height:84px}.xd-bar,.xd-foot{padding-left:24px;padding-right:24px}}
.xb-card{display:flex;flex-direction:column;gap:14px;text-decoration:none;color:inherit;border-top:1px solid var(--stroke);padding-top:24px}
.xb-card .mono{font-size:15px !important}
/* QR codes: one per panel, to print as labels or download */
.xp-tools{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px 24px;margin:-16px 0 36px;padding:16px 0;border-top:1px solid var(--stroke);border-bottom:1px solid var(--stroke)}
.qm{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:24px}
.qm-back{position:absolute;inset:0;background:rgba(0,0,0,.72)}
.qm-box{position:relative;width:min(440px,100%);box-sizing:border-box;background:#FFFBF4;color:#171717;padding:36px 32px 28px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.qm-x{position:absolute;right:14px;top:14px;width:40px;height:40px;border:1px solid #CFCFCF;border-radius:50%;background:transparent;color:#171717;display:grid;place-items:center;cursor:pointer;transition:color .18s ease}
.qm-x:hover{color:#B45115}
.qm-code{width:240px;height:240px;margin:10px 0 4px}
.qm-code img{width:100%;height:100%;display:block}
.qm-acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;margin-top:16px}
.qm-btn{min-height:44px;border:1px solid #CFCFCF;background:transparent;color:#171717;font:inherit;font-size:14px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:color .18s ease,border-color .18s ease,background-color .18s ease}
.qm-btn:hover{color:#B45115;border-color:#B45115}
.qm-btn.pri{background:#171717;border-color:#171717;color:#FFFFFF}
.qm-btn.pri:hover{background:#B45115;border-color:#B45115;color:#FFFFFF}
.qa-box{position:relative;width:min(1160px,100%);max-height:calc(100vh - 48px);overflow:auto;box-sizing:border-box;background:#FFFBF4;color:#171717;padding:40px;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.qa-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 32px;padding:0 56px 24px 0;margin-bottom:28px;border-bottom:1px solid #DDD3C4}
.qa-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
@media (max-width:1000px){.qa-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:720px){.qa-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.qa-box{padding:28px 20px}}
@media (max-width:460px){.qa-grid{grid-template-columns:minmax(0,1fr)}}
.qa-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:20px 14px 14px;border:1px solid #E4DACB;background:#FFFFFF}
.qa-card img{width:150px;height:150px;display:block;margin-bottom:8px}
.qa-num{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#5C5C5C}
.qa-t{font-size:22px;font-weight:600;line-height:1.15}
.qa-meta{font-size:13px;line-height:18px;color:#5C5C5C}
.qa-url{font-size:11px;line-height:16px;color:#A9480F;word-break:break-all;margin-top:4px}
.qa-acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;margin-top:auto;padding-top:12px}
.qa-btn{min-height:36px;font-size:12px;padding:0 6px}
.xp-morebar{display:flex;flex-direction:column;align-items:center;gap:14px;margin-top:56px;padding-top:32px;border-top:1px solid var(--stroke)}
.qr-sheet{display:none}
.qr-label{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2mm;padding:6mm 4mm;border:.3mm dashed #9A9A9A;break-inside:avoid;page-break-inside:avoid;color:#171717;font-family:"DM Sans",Arial,sans-serif}
.qr-label img{width:42mm;height:42mm;display:block;margin:1mm 0}
.qr-k{font-size:7.5pt;letter-spacing:.12em;text-transform:uppercase;color:#5C5C5C}
.qr-t{font-family:"Cormorant Garamond",Georgia,serif;font-size:15pt;font-weight:600;line-height:1.1}
.qr-l{font-size:8.5pt;color:#333333}
.qr-u{font-family:"DM Mono",monospace;font-size:7.5pt;color:#B45115;word-break:break-all}
@media print{
  @page{size:A4;margin:12mm}
  html,body{background:#FFFFFF !important}
  div:has(> .qr-sheet) > *:not(.qr-sheet){display:none !important}
  div:has(> .qr-sheet){background:#FFFFFF !important}
  .qr-sheet{display:grid !important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6mm}
  .qr-sheet.one{grid-template-columns:minmax(0,1fr);max-width:120mm;margin:20mm auto 0}
  .qr-sheet.one .qr-label{padding:12mm 8mm;gap:4mm}
  .qr-sheet.one img{width:80mm;height:80mm}
  .qr-sheet.one .qr-t{font-size:24pt}
  .qr-sheet.one .qr-l{font-size:12pt}
  .qr-sheet.one .qr-u{font-size:10pt}
}
/* Next.js port: the page sits inside <main> in the site shell, so the print sheet hides its siblings there too */
@media print{
  main:has(> .qr-sheet) > *:not(.qr-sheet){display:none !important}
  div:has(> main > .qr-sheet) > *:not(main){display:none !important}
  div:has(> main > .qr-sheet){background:#FFFFFF !important}
}
`;

type Painting = { award: string; who: string; school: string; img?: string; alt?: string };

const PAINTINGS: Painting[] = [
  { award: "Winner", who: "[Student name], grade [8 to 10]", school: "[Community school], Bhaktapur", img: "/images/a493dfa71a287e0b1fc2492c880d1bf0.jpg", alt: "Painting of children flying kites in a Bhaktapur square, with solar panels on the temple roofs" },
  { award: "Winner", who: "[Student name], grade [8 to 10]", school: "[Community school], Bhaktapur" },
  { award: "Winner", who: "[Student name], grade [8 to 10]", school: "[Community school], Bhaktapur" },
];
for (let k = 0; k < 7; k++) PAINTINGS.push({ award: "Special mention", who: "[Student name], grade [8 to 10]", school: "[Community school], Bhaktapur" });

const LOOKS = [
  { n: "01", title: "One building, three times", text: "The same building photographed falling down, drawn in pencil by the project’s own team, and photographed standing today.", img: "/images/608a5bbc2cc93b369ebf39cba1c32e3b.png", alt: "Pencil measured drawing of a shikhara temple", href: "/then-and-now" },
  { n: "02", title: "The Wall of Stories", text: "At the end of the corridor, visitors write what they want for the city. The cards are copied onto this website.", img: "/images/0e24c04c8d324110e90975b401feee82.jpg", alt: "An old Bhaktapur lane in the 1970s", href: "/voices#wall" },
  { n: "03", title: "The Story Brick", text: "Laid at the opening by the Mayor, the German Ambassador and a student, and kept afterwards by the Municipality.", img: "/images/a930eda73959962412e35353f1eff2be.jpg", alt: "A Bhaktapur craftsman at work", href: "#open-h" },
  { n: "04", title: "Listen as you walk", text: "Scan the code beside a photograph to hear from someone who was there, in Nepali with an English transcript.", img: "/images/fcc28a865d12cd3d74406ed7f18dd34d.jpg", alt: "Pujari Math at Dattatreya Square in 1971", href: "/voices" },
];

const PROGRAMME = [
  { time: "13:00", what: "Guests arrive" },
  { time: "13:30", what: "Lighting of the panas and opening remarks" },
  { time: "14:20", what: "Painting competition awards, with the students present" },
  { time: "14:40", what: "Laying the Story Brick" },
  { time: "14:55", what: "Group photograph at the Wall of Stories" },
  { time: "15:05", what: "Exhibition walk" },
  { time: "15:40", what: "Close" },
];

const NP = PANELS.length;

/** One entry per panel: QR code, labels and download/print actions (the design's QL list). */
const QL = PANELS.map((p, i) => {
  const num = String(i + 1).padStart(2, "0"), url = qrKit.url(p.slug), name = "qr-panel-" + num + "-" + p.slug;
  const lines: [string, string, string] = [p.title, "Scan to see this photograph and hear its story", qrKit.short(p.slug)];
  return {
    site: p.site, year: p.year, theme: p.theme,
    pngLabel: "Download the QR code for panel " + (i + 1) + " as PNG", svgLabel: "Download the QR code for panel " + (i + 1) + " as SVG", printLabel: "Print the QR code for panel " + (i + 1),
    slug: p.slug, num, title: p.title, short: qrKit.short(p.slug), url,
    alt: "QR code for panel " + (i + 1) + ", " + p.title + ". It opens " + qrKit.short(p.slug),
    png: () => qrKit.pngFile(url, name, lines), svg: () => qrKit.svgFile(url, name),
  };
});

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
const PrintIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" /></svg>
);
const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);
const QrIcon = ({ size, sw }: { size: number; sw: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" /></svg>
);
const ArrowUR = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
);

export default function ExhibitionPage() {
  const [pf] = useState<"all" | "win" | "men">("all");
  const [qrOpen, setQrOpen] = useState<number | null>(null);
  const [qrPrint, setQrPrint] = useState<string>("all");
  const [qrAll, setQrAll] = useState(false);
  const [playId, setPlayId] = useState<string | null>(null);
  const [pAll, setPAll] = useState(false);

  const qrSrc = useMemo(() => QL.map((l) => qrKit.src(l.url)), []);

  const plist = PAINTINGS.filter((p) => pf === "all" || (pf === "win" ? p.award === "Winner" : p.award === "Special mention"));

  const qi = typeof qrOpen === "number" ? qrOpen : -1;
  const q = qi >= 0 ? QL[qi] : null;
  const qmClose = () => setQrOpen(null);
  const qmKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") setQrOpen(null); };
  const printOne = (slug: string) => { setQrPrint(slug); qrKit.print(); };
  const qrPrintAll = () => { setQrPrint("all"); qrKit.print(); };
  const qaClose = () => setQrAll(false);
  const qaKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") setQrAll(false); };

  const qrSheet = qrPrint === "all" ? QL.map((l, i) => ({ l, i })) : QL.map((l, i) => ({ l, i })).filter(({ l }) => l.slug === qrPrint);
  const qrSheetCls = qrPrint === "all" ? "qr-sheet" : "qr-sheet one";

  const panels = PANELS.slice(0, pAll ? NP : 6);
  const pMore = NP > 6;
  const pShown = String(pAll ? NP : Math.min(6, NP));
  const pToggle = () => {
    const open = !pAll;
    setPAll(open);
    if (!open) { try { const el = document.getElementById("photographs"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {} }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* QR PRINT SHEET (shows only when printing) */}
      <div className={qrSheetCls} aria-hidden="true">
        {qrSheet.map(({ l: s, i }) => (
          <div className="qr-label" key={s.slug}>
            <span className="qr-k">Every Brick Tells a Story · Panel {s.num}</span>
            <strong className="qr-t">{s.title}</strong>
            <img src={qrSrc[i]} alt="" />
            <span className="qr-l">Scan to see this photograph and hear its story</span>
            <span className="qr-u">{s.short}</span>
          </div>
        ))}
      </div>

      {/* ALL QR CODES */}
      {qrAll && (
        <div className="qm" role="dialog" aria-modal="true" aria-labelledby="qa-h" onKeyDown={qaKey}>
          <div className="qm-back" onClick={qaClose} />
          <div className="qa-box">
            <button type="button" className="qm-x" onClick={qaClose} aria-label="Close"><CloseIcon /></button>
            <div className="qa-head">
              <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: "40rem" }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#5C5C5C" }}>Every Brick Tells a Story · {String(QL.length)} panels</p>
                <h2 id="qa-h" className="corm" style={{ margin: 0, fontSize: 40, fontWeight: 500, lineHeight: 1.1 }}>All QR codes</h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: "23px", color: "#333333" }}>Each code hangs beside its photograph and opens that panel’s page, with the photograph, its caption and the audio guide. The web address under each code can be typed in instead.</p>
              </div>
              <button type="button" className="qm-btn pri" onClick={qrPrintAll} style={{ padding: "0 18px" }}><PrintIcon />Print all as labels</button>
            </div>
            <ul className="qa-grid">
              {QL.map((a, i) => (
                <li className="qa-card" key={a.slug}>
                  <img src={qrSrc[i]} alt={a.alt} />
                  <span className="qa-num">Panel {a.num}</span>
                  <strong className="corm qa-t">{a.title}</strong>
                  <span className="qa-meta">{a.site} · {a.year}</span>
                  <span className="qa-meta">{a.theme}</span>
                  <span className="mono qa-url">{a.short}</span>
                  <span className="qa-acts">
                    <button type="button" className="qm-btn qa-btn" onClick={a.png} aria-label={a.pngLabel}>PNG</button>
                    <button type="button" className="qm-btn qa-btn" onClick={a.svg} aria-label={a.svgLabel}>SVG</button>
                    <button type="button" className="qm-btn qa-btn" onClick={() => printOne(a.slug)} aria-label={a.printLabel}>Print</button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* QR DIALOG */}
      {q && (
        <div className="qm" role="dialog" aria-modal="true" aria-labelledby="qm-h" onKeyDown={qmKey}>
          <div className="qm-back" onClick={qmClose} />
          <div className="qm-box">
            <button type="button" className="qm-x" onClick={qmClose} aria-label="Close"><CloseIcon /></button>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#5C5C5C" }}>Panel {q.num} · QR code</p>
            <h2 id="qm-h" className="corm" style={{ margin: 0, fontSize: 30, fontWeight: 500, lineHeight: 1.15 }}>{q.title}</h2>
            <div className="qm-code"><img src={qrSrc[qi]} alt={q.alt} /></div>
            <p style={{ margin: 0, fontSize: 15, color: "#333333" }}>Scan to see this photograph and hear its story</p>
            <p className="mono" style={{ margin: 0, fontSize: 13, color: "#B45115", wordBreak: "break-all" }}>{q.short}</p>
            <div className="qm-acts">
              <button type="button" className="qm-btn pri" onClick={q.png}><DownloadIcon />PNG</button>
              <button type="button" className="qm-btn" onClick={q.svg}><DownloadIcon />SVG</button>
              <button type="button" className="qm-btn" onClick={() => printOne(q.slug)}><PrintIcon />Print</button>
            </div>
          </div>
        </div>
      )}

      {/* HEAD */}
      <section style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 48px", paddingTop: 60 }}>
        <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, minHeight: 391 }}>
          <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 0 }}>
            <h1 className="serif" style={{ margin: 0, maxWidth: "min(16ch, 100%)", fontSize: 56, fontWeight: 600, lineHeight: 1.1, fontFamily: "Playfair Display, serif", width: 913 }}>Every Brick Tells a Story</h1>
            <p style={{ margin: "28px 0 0", maxWidth: "min(46rem, 100%)", fontSize: 20, fontWeight: 500, lineHeight: "30px", color: "var(--body)", width: 846 }}>Forty photographs at Bhaktapur Durbar Square, from the project archive and from today, hung along the corridor and in the courtyard. Beside them, ten paintings by Bhaktapur schoolchildren of the city they want in 2037.</p>
          </div>
          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 16 }}>
            <Link className="btn" href="/visit" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Plan your visit <ArrowUR /></Link>
            <a className="btn" href="#paintings" style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--stroke)" }}>See the paintings</a>
            <button type="button" className="btn" onClick={() => setQrAll(true)} style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--stroke)" }}><QrIcon size={20} sw={1.8} />All QR codes</button>
          </div>
        </div>

        <div className="xb-facts">
          <div><p style={{ margin: "0 0 8px", fontSize: 14, color: "var(--label)" }}>Where</p><p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>Bhaktapur Durbar Square, corridor and courtyard</p></div>
          <div><p style={{ margin: "0 0 8px", fontSize: 14, color: "var(--label)" }}>When</p><p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>Tuesday 19 - Sunday 24 January 2027</p></div>
          <div><p style={{ margin: "0 0 8px", fontSize: 14, color: "var(--label)" }}>Entry</p><p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>Free</p></div>
          <div><p style={{ margin: "0 0 8px", fontSize: 14, color: "var(--label)" }}>Access</p><p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>The corridor is reached by a ramp and can be seen from a wheelchair</p></div>
        </div>
      </section>

      <section aria-label="Bhaktapur Durbar Square" style={{ background: "var(--bg)", padding: "0 30px" }} />

      {/* FACTS */}
      <section aria-label="Visiting" style={{ background: "var(--bg)", padding: "48px clamp(16px, 4.2vw, 80px) 0" }} />

      {/* WHAT TO LOOK FOR */}
      <section aria-labelledby="look-h" style={{ background: "var(--bg)", padding: "80px clamp(16px, 4.2vw, 80px) 0", height: 384 }}>
        <h2 id="look-h" className="serif" style={{ margin: "0 0 48px", fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>What to look for</h2>
        <div className="xb-look">
          {LOOKS.map((l) => {
            const inner = (
              <>
                <p className="mono" style={{ margin: 0, fontSize: 13, color: "var(--accent-sm)" }}>{l.n}</p>
                <h3 className="xb-card-t serif" style={{ margin: 0, fontSize: 26, fontWeight: 600, lineHeight: 1.25 }}>{l.title}</h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", color: "var(--body)" }}>{l.text}</p>
              </>
            );
            return l.href.startsWith("#")
              ? <a key={l.n} className="xb-card reveal" href={l.href}>{inner}</a>
              : <Link key={l.n} className="xb-card reveal" href={l.href}>{inner}</Link>;
          })}
        </div>
      </section>

      {/* THE PHOTOGRAPHS */}
      <section id="photographs" aria-labelledby="photos-h" style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 40px", scrollMarginTop: 110 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px 80px", alignItems: "end", marginBottom: 48 }}>
          <div>
            <h2 id="photos-h" className="serif" style={{ margin: 0, fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>The photographs</h2>
          </div>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>Each panel hangs a photograph from the project archive beside the same place today. Open a panel to see both photographs, read its caption and hear its audio guide, or listen right here.</p>
        </div>
        <div className="xp-tools">
          <p style={{ margin: 0, fontSize: 15, lineHeight: "22px", color: "var(--muted)" }}>Every panel has its own QR code, linking to its page on this website. Print them all as labels, or open a panel’s QR code to download it.</p>
          <button type="button" className="xp-listen" onClick={qrPrintAll}><PrintIcon />Print all QR codes</button>
        </div>
        <ul className="xp-grid" id="xp-list">
          {panels.map((p, i) => {
            const on = playId === p.slug;
            const href = "/exhibition/" + p.slug;
            return (
              <li className="xp-card reveal" key={p.slug}>
                <Link className="xp-open" href={href} aria-label={"Open panel " + (i + 1) + ": " + p.title}>
                  <img className="xp-img" src={p.now} alt="" />
                  <span className="xp-num">{String(i + 1).padStart(2, "0") + " / " + NP}</span>
                </Link>
                <h3 className="corm" style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 500, lineHeight: 1.15 }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: "23px", color: "var(--muted)" }}>{p.caption}</p>
                <div className="xp-row">
                  <button type="button" className="xp-listen" onClick={() => setPlayId(on ? null : p.slug)} aria-pressed={on} aria-label={(on ? "Pause the audio guide for " : "Listen to the audio guide for ") + p.title}>
                    {!on && <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg> Listen · 1:00</>}
                    {on && <><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg> Pause</>}
                  </button>
                  <button type="button" className="xp-listen" onClick={() => setQrOpen(i)} aria-label={"QR code for panel " + (i + 1) + ": " + p.title}><QrIcon size={16} sw={2} />QR</button>
                  <Link className="xp-more" href={href} style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Open panel →</Link>
                </div>
                {on && <p role="status" style={{ margin: 0, fontSize: 13, color: "var(--accent-sm)" }}>The recording for this panel will be added before 19 January. Open the panel for the transcript.</p>}
              </li>
            );
          })}
        </ul>
        {pMore && (
          <div className="xp-morebar">
            <p role="status" style={{ margin: 0, fontSize: 15, color: "var(--muted)" }}>Showing {pShown} of {String(NP)} photographs</p>
            <button type="button" className="btn" onClick={pToggle} aria-expanded={pAll} aria-controls="xp-list" style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--stroke)" }}>
              {pAll ? "Show less" : "Show all " + NP + " photographs"}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: `rotate(${pAll ? "180deg" : "0deg"})`, transition: "transform .2s ease" }}><path d="M6 9l6 6 6-6" /></svg>
            </button>
          </div>
        )}
      </section>

      {/* STUDENTS' VISION */}
      <section id="paintings" aria-labelledby="paint-h" style={{ background: "var(--bg)", padding: "110px clamp(16px, 4.2vw, 80px) 40px", scrollMarginTop: 110 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px 80px", alignItems: "end", marginBottom: 48 }}>
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 700, letterSpacing: ".02em", textTransform: "uppercase", color: "var(--label)" }}>Students’ vision</p>
            <h2 id="paint-h" className="serif" style={{ margin: 0, fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>How I want to see Bhaktapur in the next ten years</h2>
          </div>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>On 29 December, thirty students in grades 8 to 10, two from each of fifteen community schools in Bhaktapur, half of them girls, painted an answer to one question. A jury of a local artist, a heritage professional and a teacher chose three winners and seven special mentions. All ten hang beside the photographs.</p>
        </div>

        <div className="xb-paint">
          {plist.map((p, k) => (
            <figure key={k} style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div className={p.img ? "xb-frame has" : "xb-frame"}>
                {p.img && <img src={p.img} alt={p.alt || ""} />}
                {!p.img && <span style={{ fontSize: 13, lineHeight: "19px", color: "var(--muted)" }}>[Painting to be photographed after the jury]</span>}
              </div>
              <figcaption style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-sm)" }}>{p.award}</span>
                <span style={{ fontSize: 15, fontWeight: 500 }}>{p.who}</span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{p.school}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* OPENING DAY */}
      <section aria-labelledby="open-h" style={{ background: "var(--bg)", padding: "110px clamp(16px, 4.2vw, 80px) 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px 80px", alignItems: "start" }}>
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 700, letterSpacing: ".02em", textTransform: "uppercase", color: "var(--label)" }}>Opening day · Tuesday 19 January 2027</p>
            <h2 id="open-h" className="serif" style={{ margin: "0 0 20px", fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>A brick, not a ribbon</h2>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>The exhibition opens with the laying of the Story Brick. The Mayor, the German Ambassador and a Bhaktapur student each place one brick into a replica heritage structure. The brick stays with the Municipality afterwards.</p>
          </div>
          <ol className="xb-prog">
            {PROGRAMME.map((g) => (
              <li key={g.time}><span className="mono" style={{ fontSize: 16, color: "var(--accent-sm)" }}>{g.time}</span><span style={{ fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>{g.what}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 120px" }}>
        <div style={{ borderTop: "1px solid var(--stroke)", paddingTop: 56, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
          <p className="serif" style={{ margin: 0, maxWidth: "34rem", fontSize: 32, lineHeight: 1.3 }}>Every brick in this square was made by hand. When one fails, somebody makes another.</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link className="btn" href="/visit" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Walk the route <ArrowUR /></Link>
            <Link className="btn" href="/voices" style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--stroke)" }}>Listen to the voices</Link>
          </div>
        </div>
      </section>
    </>
  );
}
