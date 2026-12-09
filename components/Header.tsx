"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LEFT, NAV_RIGHT, activeFromPath, useSite } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const { c, dark, ne, setTheme, setLang } = useSite();
  const active = activeFromPath(pathname);

  const navLink = (n: (typeof NAV_LEFT)[number]) => {
    const on = n.id === active;
    return (
      <Link
        className="nl"
        href={n.href}
        aria-current={on ? "page" : undefined}
        style={{
          display: "inline-flex", alignItems: "center", minHeight: 59, height: "100%", boxSizing: "border-box",
          padding: "0 8px", fontSize: 16, fontWeight: on ? 700 : 500,
          color: on ? c.accentSm : "var(--nav-fg)", background: on ? c.activeBg : "transparent",
          outline: `1px solid ${on ? c.stroke : "transparent"}`, outlineOffset: -1,
        }}
      >
        {ne ? n.ne : n.en}
      </Link>
    );
  };

  const visitOn = active === "visit";

  return (
    <header className={active === "home" ? "hdr hdr-over" : "hdr"} style={{ position: "sticky", top: 0, zIndex: 30, background: "var(--bg)" }}>
      <div className="topbar">
        <div className="cell cell-wide" role="group" aria-label="Theme" style={{ width: 227, borderRight: "1px solid var(--stroke)" }}>
          <button type="button" className="tbtn" onClick={() => setTheme("light")} aria-pressed={!dark} aria-label="Light theme" style={{ color: dark ? "var(--nav-fg)" : c.accentSm }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <span aria-hidden="true" style={{ color: "var(--muted)" }}>|</span>
          <button type="button" className="tbtn" onClick={() => setTheme("dark")} aria-pressed={dark} aria-label="Dark theme" style={{ color: dark ? c.accentSm : "var(--nav-fg)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "stretch" }}>
          <div className="cell cell-wide" role="group" aria-label="Language" style={{ borderLeft: "1px solid var(--stroke)", width: 209, boxSizing: "border-box" }}>
            <button type="button" className="tbtn" onClick={() => setLang("en")} aria-pressed={!ne} style={{ width: "auto", padding: "0 6px", fontSize: 15, fontWeight: 700, color: ne ? c.muted : c.accentSm }}>EN</button>
            <span aria-hidden="true" style={{ color: "var(--muted)" }}>|</span>
            <button type="button" className="tbtn" lang="ne" onClick={() => setLang("ne")} aria-pressed={ne} style={{ width: "auto", padding: "0 6px", fontFamily: "Mukta, sans-serif", fontSize: 16, fontWeight: 600, color: ne ? c.accentSm : c.muted }}>नेपाली</button>
          </div>
        </div>
      </div>
      <div className="mainrow">
        <nav aria-label="Main" className="nav-left scrollx">
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "stretch", gap: 0, whiteSpace: "nowrap" }}>
            {NAV_LEFT.map((n) => <li key={n.id} style={{ display: "flex" }}>{navLink(n)}</li>)}
            {NAV_RIGHT.map((n) => <li key={n.id} className="extra" style={{ display: "none" }}>{navLink(n)}</li>)}
          </ul>
        </nav>
        <Link href="/" className="logo-cell" aria-label="Bhaktapur Development Project, home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--nav-fg)", padding: "8px 0" }}>
          <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "26px 26px", gridTemplateRows: "13px 13px", columnGap: 3, rowGap: 3 }}>
            <span style={{ background: "currentColor" }} />
            <span style={{ border: "1px solid currentColor" }} />
            <span style={{ border: "1px solid currentColor" }} />
            <span style={{ background: "currentColor" }} />
          </span>
          <span style={{ lineHeight: 1 }}>
            <span style={{ display: "block", fontSize: 17, fontWeight: 500, letterSpacing: ".2em", marginRight: "-.2em" }}>BHAKTAPUR</span>
            <span aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", fontSize: 9, fontWeight: 500, marginTop: 5 }}>
              {"DEVELOPMENT PROJECT".split("").map((ch, i) => (ch === " " ? <span key={i} style={{ width: 4 }} /> : <span key={i}>{ch}</span>))}
            </span>
          </span>
        </Link>
        <div className="nav-right">
          <ul className="navlinks scrollx" style={{ listStyle: "none", margin: 0, padding: "0 4px 0 0", display: "flex", gap: 0, whiteSpace: "nowrap", alignItems: "stretch" }}>
            {NAV_RIGHT.map((n) => <li key={n.id} style={{ display: "flex" }}>{navLink(n)}</li>)}
          </ul>
          <Link href="/visit" className="visit nl" aria-current={visitOn ? "page" : undefined} style={{ color: visitOn ? c.accentSm : "var(--nav-fg)", background: visitOn ? c.activeBg : "transparent" }}>VISIT</Link>
        </div>
      </div>
    </header>
  );
}
