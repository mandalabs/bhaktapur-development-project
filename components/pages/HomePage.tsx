"use client";

import Link from "next/link";
import { useSite } from "@/lib/site";

/* Home page CSS (stages, intro word sweep, What/Who/Next, exhibition doors, One building three times, line-drawing hover). */
const css = String.raw`
/* Three stages: plain row by default; scroll-driven where supported */
.stages{position:relative}
.stick{display:flex;flex-wrap:wrap;gap:0}
.stack{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:40px}
.stack figure{margin:0;position:relative}
.stack img{width:100%;height:420px;object-fit:cover;display:block}
.stack figcaption{margin-top:10px;font-size:16px;font-weight:500}
.shade{display:none}
@media (max-width:760px){.stack{grid-template-columns:1fr}.stack img{height:360px}}

@media (prefers-reduced-motion: no-preference){
  @supports (animation-timeline: view()){
    .reveal{animation:bdp-rise linear both;animation-timeline:view();animation-range:entry 0% cover 26%}
    .reveal-2{animation:bdp-rise linear both;animation-timeline:view();animation-range:entry 8% cover 32%}
    .reveal-3{animation:bdp-rise linear both;animation-timeline:view();animation-range:entry 16% cover 38%}
    .progress{animation:bdp-grow linear both;animation-timeline:scroll(root)}
    .hero-img{animation:bdp-zoom linear both;animation-timeline:scroll(root);animation-range:0 900px}
    .hero-copy{animation:bdp-lift linear both;animation-timeline:scroll(root);animation-range:0 700px}

    .stages{height:2400px;view-timeline-name:--stg}
    .stick{position:sticky;top:101px;height:900px;flex-wrap:nowrap}
    .stack{display:block;position:relative;padding:0;height:100%}
    .stack figure{position:absolute;inset:0}
    .stack img{height:100%}
    .stack figcaption{display:none}
    .shade{display:block}
    .st-2{animation:bdp-in linear both;animation-timeline:--stg;animation-range:contain 30% contain 40%}
    .st-3{animation:bdp-in linear both;animation-timeline:--stg;animation-range:contain 63% contain 73%}
    .lb-1{animation:lb-off linear both;animation-timeline:--stg;animation-range:contain 30% contain 40%}
    .lb-2{animation:lb-mid linear both;animation-timeline:--stg;animation-range:contain 30% contain 73%}
    .lb-3{animation:lb-on linear both;animation-timeline:--stg;animation-range:contain 63% contain 73%}
    .bar-1{animation:bar-off linear both;animation-timeline:--stg;animation-range:contain 30% contain 40%}
    .bar-2{animation:bar-mid linear both;animation-timeline:--stg;animation-range:contain 30% contain 73%}
    .bar-3{animation:bar-on linear both;animation-timeline:--stg;animation-range:contain 63% contain 73%}
    @media (max-width:900px){
      .stick{flex-direction:column;height:760px}
      .stick > .stage-text{padding:24px 16px !important;flex:0 0 auto !important}
      .stick > .stage-pics{flex:1 1 auto !important;min-height:0}
    }
  }
}
@keyframes bdp-rise{from{opacity:0;transform:translateY(48px)}to{opacity:1;transform:none}}
@keyframes bdp-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes bdp-zoom{from{transform:scale(1)}to{transform:scale(1.1)}}
@keyframes bdp-lift{from{opacity:1;transform:none}to{opacity:0;transform:translateY(-60px)}}
@keyframes bdp-in{from{opacity:0}to{opacity:1}}
@keyframes lb-off{from{color:var(--accent);font-size:32px}to{color:var(--dim);font-size:24px}}
@keyframes lb-on{from{color:var(--dim);font-size:24px}to{color:var(--accent);font-size:32px}}
@keyframes lb-mid{0%{color:var(--dim);font-size:24px}23%,77%{color:var(--accent);font-size:32px}100%{color:var(--dim);font-size:24px}}
@keyframes bar-off{from{background:var(--accent-bar);width:6px}to{background:transparent;width:4px}}
@keyframes bar-on{from{background:transparent;width:4px}to{background:var(--accent-bar);width:6px}}
@keyframes bar-mid{0%{background:transparent;width:4px}23%,77%{background:var(--accent-bar);width:6px}100%{background:transparent;width:4px}}

.intro2{display:grid;grid-template-columns:minmax(0,720fr) minmax(0,976fr);gap:64px;align-items:center;min-height:840px}
.intro2-art{position:relative;width:100%;aspect-ratio:976 / 680}
@media (max-width:900px){.intro2{grid-template-columns:minmax(0,1fr);min-height:0}}

.sw-wrap{view-timeline-name:--intro-text}
@supports (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference){
    .sw{color:color-mix(in srgb, var(--text) 32%, var(--bg));animation:swIn linear both;animation-timeline:--intro-text}
    .sw-o{animation-name:swInO}
    @keyframes swIn{from{color:color-mix(in srgb, var(--text) 32%, var(--bg))}to{color:var(--text)}}
    @keyframes swInO{from{color:color-mix(in srgb, var(--text) 32%, var(--bg))}to{color:var(--accent-sm)}}
  }
}

/* What / Who / Next: stacked by default; pinned slide-in where scroll timelines work */
.ww{padding:0 30px 40px}
.ww-item{display:flex;flex-direction:column}
.ww-img{overflow:hidden}
.ww-img img{display:block;width:100%;height:560px;object-fit:cover}
.ww-text{display:flex;flex-direction:column;gap:20px;padding:56px clamp(0px,2.6vw,50px) 80px;background:var(--bg)}
@supports (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference) and (min-width: 761px){
    .ww{height:3600px;view-timeline-name:--ww;padding:0}
    .ww-stick{position:sticky;top:101px;height:calc(100vh - 101px);min-height:640px;overflow:hidden;padding:0 30px 30px;box-sizing:border-box}
    .ww-item{position:absolute;inset:0 30px 30px;display:grid;grid-template-rows:minmax(0,1fr) auto}
    .ww-img img{height:100%}
    .ww-text{padding:40px clamp(0px,2.6vw,50px) 24px}
    .ww-2 .ww-img,.ww-3 .ww-img{animation:wwWipe linear both;animation-timeline:--ww}
    .ww-2 .ww-text,.ww-3 .ww-text{animation:wwIn linear both;animation-timeline:--ww}
    .ww-1 .ww-text{animation:wwOut linear both;animation-timeline:--ww;animation-range:contain 0% contain 50.1%}
    .ww-2 .ww-img,.ww-2 .ww-text{animation-range:contain 0% contain 50.1%}
    .ww-2 .ww-text{animation-name:wwIn,wwOut2;animation-range:contain 0% contain 50.1%,contain 50% contain 100%}
    .ww-3 .ww-img,.ww-3 .ww-text{animation-range:contain 50% contain 100%}
    @keyframes wwWipe{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}
    @keyframes wwIn{from{transform:translateX(100%);opacity:0}to{transform:none;opacity:1}}
    @keyframes wwOut{from{transform:none;opacity:1}to{transform:translateX(-25%);opacity:0}}
    @keyframes wwOut2{from{opacity:1}to{opacity:0}}
  }
}

.ex{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,.75fr) minmax(0,1fr);gap:60px;align-items:stretch}
@media (max-width:900px){.ex{grid-template-columns:minmax(0,1fr);gap:40px}.ex .ex-l,.ex .ex-r{height:420px !important}}
/* Exhibition CTA: the two pictures meet in the middle, then part like doors as it scrolls in */
@supports (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference) and (min-width: 1240px){
    .ex{view-timeline-name:--ex}
    .ex-l,.ex-r{position:relative;z-index:2;animation:linear both;animation-timeline:--ex;animation-range:entry 35% cover 52%}
    .ex-l{animation-name:exL}
    .ex-r{animation-name:exR}
    .ex-t{animation:exT linear both;animation-timeline:--ex;animation-range:cover 38% cover 55%}
    @keyframes exL{from{transform:translateX(calc((100vw - 180px) * .13636 + 78px))}to{transform:none}}
    @keyframes exR{from{transform:translateX(calc((100vw - 180px) * -.13636 - 78px))}to{transform:none}}
    @keyframes exT{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
  }
}

/* One building, three times: three columns; a black panel rises over each in turn */
.bt-intro{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px 64px;padding:110px clamp(16px,4.2vw,80px) 48px}
.bt-track{padding:0 clamp(0px,1.6vw,30px) 40px}
.bt-stick{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px}
.bt-col{position:relative;overflow:hidden;display:flex;flex-direction:column;background:#171717}
.bt-col img{display:block;width:100%;height:520px;object-fit:cover}
.bt-panel{background:#0B0B0B;color:#FFFFFF;padding:32px 36px 36px;display:flex;flex-direction:column;gap:12px;flex:1 1 auto}
.bt-step{margin:0;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#BABABA}
.bt-step span{color:#E07A3C}
.bt-h{margin:0;font-size:38px;font-weight:500;line-height:1.08;color:#FFFFFF}
.bt-p{margin:0;font-size:16px;line-height:25px;color:#D9D9D9}
.bt-dl{display:grid;grid-template-columns:auto 1fr;gap:10px 18px;margin:auto 0 0;padding-top:16px;font-size:14px}
.bt-dl dt{color:#8C8C8C;padding-bottom:10px;border-bottom:1px solid #333}
.bt-dl dd{margin:0;padding-bottom:10px;border-bottom:1px solid #333}
@media (max-width:900px){.bt-stick{grid-template-columns:minmax(0,1fr)}}
@supports (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference) and (min-width: 901px){
    .bt-track{height:2400px;view-timeline-name:--bt;padding-bottom:0}
    .bt-stick{position:sticky;top:101px;height:calc(100vh - 101px);min-height:640px}
    .bt-col img{position:absolute;inset:0;height:100%}
    .bt-panel{position:absolute;left:0;right:0;bottom:0;min-height:52%;box-sizing:border-box;transform:translateY(101%);animation:btUp linear both;animation-timeline:--bt}
    .bt-1 .bt-panel{animation-range:contain 0% contain 33.4%}
    .bt-2 .bt-panel{animation-range:contain 33.3% contain 66.7%}
    .bt-3 .bt-panel{animation-range:contain 66.6% contain 100%}
    @keyframes btUp{from{transform:translateY(101%)}to{transform:translateY(0)}}
  }
}

/* Home, second section: on hover the drawing comes to life, the craftspeople at work */
.bld{position:absolute;left:26.64%;top:8.68%;width:67.01%;height:auto;aspect-ratio:654 / 555;overflow:visible;pointer-events:none;opacity:0;transition:opacity .35s ease}
.bld *{transform-box:view-box}
.intro2-art{cursor:default}
@media (prefers-reduced-motion: no-preference){
  .bld-lift{animation:bldLift 3s ease-in-out infinite}
  .bld-brick{animation:bldBrick 2.4s ease-in-out infinite}
  .bld-tap{opacity:0;animation:bldFlash 2.4s linear infinite}
  .bld-dust{opacity:0;transform-origin:150px 505px;animation:bldDust 2.4s ease-out infinite}
  .bld-dust.d2{animation-delay:.15s}
  .bld-hammer{transform-origin:484px 392px;animation:bldHammer .8s cubic-bezier(.5,0,.6,1) infinite}
  .bld-spark{opacity:0;animation:bldSpark .8s linear infinite}
  .bld-wall{stroke-dasharray:70;stroke-dashoffset:70;fill:rgba(224,122,60,0);animation:bldWall 4s ease infinite}
  .bld-wall.w2{animation-delay:.45s}.bld-wall.w3{animation-delay:.9s}.bld-wall.w4{animation-delay:1.35s}.bld-wall.w5{animation-delay:1.8s}
  .bld *{animation-play-state:paused}
  .intro2-art:hover .bld,.intro2:focus-within .bld{opacity:1}
  .intro2-art:hover .bld *,.intro2:focus-within .bld *{animation-play-state:running}
}
@keyframes bldLift{0%,10%{transform:translateY(0)}50%,60%{transform:translateY(-206px)}100%{transform:translateY(0)}}
@keyframes bldBrick{0%{transform:translate(0,0);opacity:0}8%{opacity:1}35%{transform:translate(52px,-46px)}60%,82%{transform:translate(110px,-62px);opacity:1}100%{transform:translate(110px,-62px);opacity:0}}
@keyframes bldFlash{0%,58%{opacity:0}62%{opacity:1}70%,100%{opacity:0}}
@keyframes bldDust{0%{opacity:0;transform:scale(.4)}6%{opacity:.9}30%,100%{opacity:0;transform:scale(1.8)}}
@keyframes bldHammer{0%{transform:rotate(-28deg)}55%{transform:rotate(-28deg)}75%{transform:rotate(6deg)}100%{transform:rotate(-28deg)}}
@keyframes bldSpark{0%,72%{opacity:0}76%{opacity:1}90%,100%{opacity:0}}
@keyframes bldWall{0%{stroke-dashoffset:70;fill:rgba(224,122,60,0)}18%{stroke-dashoffset:0;fill:rgba(224,122,60,0)}28%,80%{stroke-dashoffset:0;fill:rgba(224,122,60,.28)}100%{stroke-dashoffset:0;fill:rgba(224,122,60,0);opacity:0}}`;

/** One word of the scroll-driven colour sweep: [word, animation-range, line break after]. */
type SwWord = [string, string, boolean?];

const SW_LEAD: SwWord[] = [
  ["This", "cover 18.0% cover 26.0%"],
  ["is", "cover 18.7% cover 26.7%"],
  ["an", "cover 19.4% cover 27.4%"],
  ["archive", "cover 20.0% cover 28.0%"],
  ["of", "cover 20.7% cover 28.7%"],
  ["that", "cover 21.4% cover 29.4%"],
  ["work,", "cover 22.1% cover 30.1%", true],
  ["and", "cover 22.8% cover 30.8%"],
  ["of", "cover 23.4% cover 31.4%"],
  ["the", "cover 24.1% cover 32.1%"],
  ["people", "cover 24.8% cover 32.8%"],
  ["who", "cover 25.5% cover 33.5%"],
  ["carried", "cover 26.2% cover 34.2%"],
  ["it", "cover 26.8% cover 34.8%"],
  ["on.", "cover 27.5% cover 35.5%"],
];
const SW_BODY: SwWord[] = [
  ["In", "cover 28.2% cover 36.2%"],
  ["1970,", "cover 28.9% cover 36.9%"],
  ["Germany", "cover 29.6% cover 37.6%"],
  ["marked", "cover 30.2% cover 38.2%"],
  ["a", "cover 30.9% cover 38.9%"],
  ["royal", "cover 31.6% cover 39.6%"],
  ["wedding", "cover 32.3% cover 40.3%"],
  ["by", "cover 33.0% cover 41.0%"],
  ["paying", "cover 33.6% cover 41.6%"],
  ["to", "cover 34.3% cover 42.3%"],
  ["restore", "cover 35.0% cover 43.0%"],
  ["one", "cover 35.7% cover 43.7%"],
  ["ruined", "cover 36.4% cover 44.4%"],
  ["building", "cover 37.0% cover 45.0%"],
  ["in", "cover 37.7% cover 45.7%"],
  ["Bhaktapur.", "cover 38.4% cover 46.4%"],
  ["That", "cover 39.1% cover 47.1%"],
  ["building", "cover 39.8% cover 47.8%"],
  ["led", "cover 40.4% cover 48.4%"],
  ["to", "cover 41.1% cover 49.1%"],
  ["a", "cover 41.8% cover 49.8%"],
  ["twelve", "cover 42.5% cover 50.5%"],
  ["year", "cover 43.2% cover 51.2%"],
  ["project.", "cover 43.8% cover 51.8%"],
  ["The", "cover 44.5% cover 52.5%"],
  ["project", "cover 45.2% cover 53.2%"],
  ["ended", "cover 45.9% cover 53.9%"],
  ["in", "cover 46.6% cover 54.6%"],
  ["1986.", "cover 47.2% cover 55.2%"],
  ["Bhaktapur", "cover 47.9% cover 55.9%"],
  ["has", "cover 48.6% cover 56.6%"],
  ["been", "cover 49.3% cover 57.3%"],
  ["restoring", "cover 50.0% cover 58.0%"],
  ["itself", "cover 50.6% cover 58.6%"],
  ["ever", "cover 51.3% cover 59.3%"],
  ["since.", "cover 52.0% cover 60.0%"],
];

const ROWS = [
  { label: "What the project did", title: "Temples and sewers under one project.", text: "Water, drains, paving and waste rebuilt alongside the maths (priests’ houses) and the monuments.", cta: "Read About The Project", href: "/project", cls: "ww-item ww-1", num: "01", img: "/images/fe6978b239ac0d4859ec1fc509daceb1.jpg", alt: "The carved Peacock Window of Pujari Math set in old brickwork" },
  { label: "Who kept it going", title: "Four decades without a project.", text: "Artisans, the Municipality, and residents who rebuilt again after 2015.", cta: "Listen To The Voices", href: "/voices", cls: "ww-item ww-2", num: "02", img: "/images/a930eda73959962412e35353f1eff2be.jpg", alt: "A Bhaktapur woodcarver at work on a carved timber panel" },
  { label: "What comes next", title: "The city in ten years.", text: "Thirty Bhaktapur students painted the city they want in ten years. Here is what they drew.", cta: "See The Paintings", href: "/exhibition#paintings", cls: "ww-item ww-3", num: "03", img: "/images/a493dfa71a287e0b1fc2492c880d1bf0.jpg", alt: "Painting of children flying kites in a Bhaktapur square, with solar panels on the temple roofs" },
];

function Sweep({ words, cls }: { words: SwWord[]; cls: string }) {
  return (
    <span aria-hidden="true">
      {words.map(([w, range, br], i) => (
        <span key={i}>
          <span className={cls} style={{ animationRange: range }}>{w}</span>
          {br ? <br /> : i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

function UpRight() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;
}

export default function HomePage() {
  const { ne } = useSite();
  const t = ne ? { title: "हरेक इँटाको एउटा कथा छ", titleLang: "ne" } : { title: "Every Brick Tells a Story", titleLang: "en" };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* INTRO */}
      <section id="top" className="hero-under" style={{ position: "relative", height: 953, overflow: "hidden", background: "#000000", color: "#FFFFFF", padding: 0, boxSizing: "border-box" }}>
        <div style={{ position: "relative", height: "100%", overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 24, padding: "160px clamp(16px, 4vw, 80px) 80px", boxSizing: "border-box" }}>
          <img className="hero-img" src="/images/5f4e9d08ce1c24c5c511b85a30403e1c.jpg" alt="A tiered temple on a brick-paved Bhaktapur square, seen through a carved wooden window, with one man standing in the square" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 22%), linear-gradient(62deg, rgba(0,0,0,.7) 1%, rgba(0,0,0,.25) 45%, rgba(0,0,0,0) 99%)" }} />
          <div className="hero-copy" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start", maxWidth: 667 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 500, lineHeight: "20px" }}>Bhaktapur Durbar Square, 19 to 24 January 2027</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <h1 className="serif" lang={t.titleLang} style={{ margin: 0, fontSize: "clamp(48px, 5vw, 72px)", fontWeight: 500, lineHeight: 1.17 }}>{t.title}</h1>
              <p style={{ margin: 0, fontSize: 20, fontWeight: 500, lineHeight: "30px" }}>Bhaktapur Development Project: Then, Now and Next</p>
            </div>
            <a className="btn" href="#story" style={{ background: "#FFFFFF", color: "#171717" }}><span>Explore Exhibition</span> <UpRight /></a>
          </div>
          <a href="#story" className="nl" style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4, padding: "12px 0", fontSize: 12, fontWeight: 500, letterSpacing: ".04em", color: "#FFFFFF" }}>SCROLL TO EXPLORE
            {" "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </a>
        </div>
      </section>
      <section id="story" className="intro2" style={{ background: "var(--bg)", padding: "80px clamp(16px, 4vw, 80px)", boxSizing: "border-box" }}>
        <div className="sw-wrap" style={{ display: "flex", flexDirection: "column", gap: 32, minWidth: 0 }}>
          <p aria-label="This is an archive of that work, and of the people who carried it on." style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "32px", color: "var(--accent-sm)" }}><Sweep words={SW_LEAD} cls="sw sw-o" /></p>
          <p className="serif" aria-label="In 1970, Germany marked a royal wedding by paying to restore one ruined building in Bhaktapur. That building led to a twelve year project. The project ended in 1986. Bhaktapur has been restoring itself ever since." style={{ margin: 0, fontSize: 32, fontWeight: 400, lineHeight: 1.33, color: "var(--text)", width: 604, maxWidth: "100%" }}><Sweep words={SW_BODY} cls="sw" /></p>
        </div>
        <div className="intro2-art reveal-2" role="img" aria-label="Line drawing of a Newar house under repair: bamboo scaffolding, carved windows and two craftspeople at work">
          <img src="/images/a78e8083e1ff22cc61e124a70ad65bfa.png" alt="" style={{ position: "absolute", left: "26.64%", top: "8.68%", width: "67.01%", height: "auto", filter: "var(--art-filter)" }} />
          {/* on hover: the craftspeople get to work */}
          <svg className="bld" viewBox="0 0 654 555" aria-hidden="true">
            <g fill="none" stroke="#E07A3C" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              {/* pulley on the scaffolding: a basket of bricks goes up and comes down */}
              <line x1="78" y1="178" x2="78" y2="440" strokeDasharray="3 4" strokeWidth={1.4} />
              <circle cx="78" cy="172" r="6" />
              <g className="bld-lift"><rect x="68" y="404" width="20" height="14" fill="rgba(224,122,60,.22)" /><path d="M68 404 L78 394 L88 404" /></g>
              {/* left mason: carries a brick from the pile to the wall */}
              <rect className="bld-brick" x="122" y="484" width="22" height="10" fill="rgba(224,122,60,.3)" />
              <g className="bld-tap"><path d="M248 412 l7 -6 M252 424 l9 0 M248 436 l7 6" /></g>
              {/* dust from the brick pile */}
              <circle className="bld-dust d1" cx="140" cy="503" r="5" strokeWidth={1.4} />
              <circle className="bld-dust d2" cx="158" cy="508" r="4" strokeWidth={1.4} />
              {/* right carpenter: hammer strikes the window frame */}
              <g className="bld-hammer"><path d="M484 392 L500 366" strokeWidth={2.6} /><rect x="493" y="356" width="16" height="9" rx="1" transform="rotate(30 501 360)" fill="rgba(224,122,60,.35)" /></g>
              <g className="bld-spark"><path d="M512 356 l8 -6 M516 366 l10 0 M512 376 l8 6" /></g>
              {/* the wall fills in, brick by brick */}
              <rect className="bld-wall w1" x="548" y="398" width="24" height="11" />
              <rect className="bld-wall w2" x="575" y="398" width="24" height="11" />
              <rect className="bld-wall w3" x="561" y="412" width="24" height="11" />
              <rect className="bld-wall w4" x="548" y="426" width="24" height="11" />
              <rect className="bld-wall w5" x="575" y="426" width="24" height="11" />
            </g>
          </svg>
        </div>
      </section>

      {/* ONE BUILDING, THREE TIMES */}
      <section id="stages" className="bt" aria-labelledby="stages-h" style={{ background: "var(--bg)" }}>
        <div className="bt-intro">
          <div>
            <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--accent-sm)" }}>Ganesh Mandir, Bholachhen</p>
            <h2 id="stages-h" className="serif" style={{ margin: 0, fontSize: 44, fontWeight: 600, lineHeight: 1.1 }}>One building, three times</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20, maxWidth: 520 }}>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>Between the first photograph and the last, fifty years and four generations of masons, carpenters and carvers.</p>
            <Link className="btn" href="/then-and-now" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>View All 40 Photographs
              {" "}<UpRight />
            </Link>
          </div>
        </div>
        <div className="bt-track">
          <ol className="bt-stick">
            <li className="bt-col bt-1">
              <img src="/images/44c392e4b8f4d3c099177213aeeb4d5e.jpg" alt="Ganesh Mandir, Bholachhen, in the 1970s: its brick shikhara cracked and its base strewn with rubble" style={{ filter: "sepia(.2)" }} />
              <div className="bt-panel">
                <p className="bt-step"><span>01</span> / 03 · Then</p>
                <h3 className="corm bt-h">The building, falling</h3>
                <p className="bt-p">Ganesh Mandir in the 1970s. Its shikhara of shaped terracotta brick is cracked, and rubble lies around the base.</p>
                <dl className="bt-dl"><dt>Photograph</dt><dd>1970s, project archive</dd></dl>
              </div>
            </li>
            <li className="bt-col bt-2" style={{ background: "#F2EFEA" }}>
              <img src="/images/f31d851d64d022ba66e87b01c9690025.jpg" alt="Front elevation of Ganesh Mandir at Bholachhen Square, ink drawing at 1:20 by the Bhaktapur Development Project, 1977" style={{ objectPosition: "50% 12%" }} />
              <div className="bt-panel">
                <p className="bt-step"><span>02</span> / 03 · The drawing</p>
                <h3 className="corm bt-h">How it was measured</h3>
                <p className="bt-p">Before any work began, the project team measured the temple and drew it by hand: front elevation and boundary wall, at 1:20.</p>
                <dl className="bt-dl"><dt>Drawn by</dt><dd>B. N. Karmacharya, 12 August 1977</dd><dt>Architects</dt><dd>W. Korn, R. Becker-Ritterspach</dd></dl>
              </div>
            </li>
            <li className="bt-col bt-3">
              <img src="/images/05694bbd9be2901ed7e46a593120e62f.jpg" alt="Ganesh Mandir today, its red brick shikhara standing among houses" />
              <div className="bt-panel">
                <p className="bt-step"><span>03</span> / 03 · Now</p>
                <h3 className="corm bt-h">The building, standing</h3>
                <p className="bt-p">Masons rebuilt the damaged brickwork and carving. The temple stands today among the houses of Bholachhen, in daily use.</p>
                <dl className="bt-dl"><dt>Photograph</dt><dd>2026</dd></dl>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* WHAT / WHO / NEXT: pinned, each slides in from the right */}
      <section className="ww" aria-label="What the project did, who kept it going, what comes next" style={{ background: "var(--bg)" }}>
        <div className="ww-stick">
          {ROWS.map((r) => (
            <div key={r.num} className={r.cls}>
              <div className="ww-img"><img src={r.img} alt={r.alt} /></div>
              <article className="ww-text">
                <p style={{ margin: 0, fontSize: 20, fontWeight: 700, lineHeight: "30px", letterSpacing: ".02em", textTransform: "uppercase", color: "var(--label)" }}><span style={{ color: "var(--accent-sm)" }}>{r.num}</span> / 03 · {r.label}</p>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "24px 48px" }}>
                  <h2 className="serif" style={{ margin: 0, flex: "1 1 420px", maxWidth: 800, fontSize: 36, fontWeight: 700, lineHeight: "44px", color: "var(--accent)" }}>{r.title}</h2>
                  <p style={{ margin: 0, flex: "1 1 360px", maxWidth: 600, fontSize: 20, fontWeight: 500, lineHeight: "30px", color: "var(--body)" }}>{r.text}</p>
                  <Link className="btn" href={r.href} style={{ width: 248, background: "var(--btn-bg)", color: "var(--btn-fg)" }}>{r.cta} <UpRight /></Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* EXHIBITION */}
      <section id="exhibition" className="ex" aria-labelledby="ex-h" style={{ background: "var(--bg)", padding: "0 30px 40px", overflow: "hidden" }}>
        <img className="ex-l" src="/images/e30409874f405735c69afdf4ecd401eb.jpg" alt="A carved window with two peacocks in an old brick wall" style={{ width: "100%", height: 746, objectFit: "cover", display: "block" }} />
        <div className="ex-t" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40, textAlign: "center", padding: "40px 0" }}>
          <p style={{ margin: 0, fontSize: 20, fontWeight: 700, lineHeight: "30px" }}>The exhibition</p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%", maxWidth: 520 }}>
            <h2 id="ex-h" className="serif" style={{ margin: 0, width: "100%", fontSize: 32, fontWeight: 600, lineHeight: "48px", paddingBottom: 12, borderBottom: "1px solid var(--stroke)" }}>Bhaktapur Durbar Square</h2>
            <p style={{ margin: "8px 0 0", fontSize: 20, fontWeight: 500, lineHeight: "30px" }}>19 to 24 January 2027</p>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 500, lineHeight: "30px" }}>Free entry</p>
          </div>
          <Link className="btn" href="/visit" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Plan your visit <UpRight /></Link>
        </div>
        <img className="ex-r" src="/images/a493dfa71a287e0b1fc2492c880d1bf0.jpg" alt="Painting of children flying kites in a Bhaktapur square, with solar panels on the temple roofs" style={{ width: "100%", height: 746, objectFit: "cover", display: "block" }} />
      </section>
    </>
  );
}
