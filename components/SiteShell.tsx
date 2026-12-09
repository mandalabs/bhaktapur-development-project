"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useSite } from "@/lib/site";

/** The logo's four bricks drop into place, then the page shows. Replays on every route change. */
function Loader() {
  return (
    <div className="ld" aria-hidden="true">
      <div className="ld-in">
        <span className="ld-stack"><span className="ld-b f" /><span className="ld-b o" /><span className="ld-b o" /><span className="ld-b f" /></span>
      </div>
    </div>
  );
}

/** Reveal-on-scroll fallback where CSS scroll-driven animations are not supported. */
function useRevealFallback(pathname: string) {
  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    document.documentElement.classList.add("no-sda");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in),.reveal-2:not(.in),.reveal-3:not(.in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { c } = useSite();
  useRevealFallback(pathname);

  const vars = {
    "--bg": c.bg, "--bg2": c.bg2, "--text": c.text, "--body": c.body, "--muted": c.muted, "--label": c.label,
    "--dim": c.dim, "--accent": c.accent, "--accent-sm": c.accentSm, "--accent-bar": "#B45115", "--stroke": c.stroke,
    "--btn-bg": c.btnBg, "--btn-fg": c.btnFg, "--line-filter": c.lineFilter, "--art-filter": c.artFilter,
  } as React.CSSProperties;

  return (
    <div style={{ ...vars, width: "100%", background: "var(--bg)", color: "var(--text)", transition: "background-color .25s ease, color .25s ease" }}>
      <Loader key={pathname} />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
