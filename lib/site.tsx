"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Theme = "dark" | "light";
export type Lang = "en" | "ne";

/** Palette from the design, per theme. Exposed as CSS custom properties by SiteShell. */
export const PALETTES = {
  dark: {
    bg: "#000000", bg2: "#111111", text: "#FFFFFF", body: "#FFFFFF", muted: "#BABABA", label: "#8C8C8C", dim: "#8C8C8C",
    accent: "#B45115", accentSm: "#E07A3C", stroke: "#4D4D4D", btnBg: "#FFFFFF", btnFg: "#171717",
    pillBg: "#B45115", pillFg: "#FFFFFF", lineFilter: "none", artFilter: "none", activeBg: "#1E1E1E",
  },
  light: {
    bg: "#FFFFFF", bg2: "#F5F3F0", text: "#171717", body: "#333333", muted: "#5C5C5C", label: "#6B6B6B", dim: "#767676",
    accent: "#B45115", accentSm: "#A9480F", stroke: "#CFCFCF", btnBg: "#171717", btnFg: "#FFFFFF",
    pillBg: "#B45115", pillFg: "#FFFFFF", lineFilter: "invert(1)", artFilter: "brightness(.45) saturate(1.4)", activeBg: "#F3EDE6",
  },
} as const;

export type Palette = (typeof PALETTES)[Theme];

type SiteCtx = {
  theme: Theme;
  lang: Lang;
  dark: boolean;
  ne: boolean;
  /** Current palette (same keys as the design's `c` object). */
  c: Palette;
  setTheme: (t: Theme) => void;
  setLang: (l: Lang) => void;
};

const Ctx = createContext<SiteCtx | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [lang, setLangState] = useState<Lang>("en");

  // Restore the visitor's choices after hydration.
  useEffect(() => {
    try {
      const t = localStorage.getItem("bdp-theme");
      const l = localStorage.getItem("bdp-lang");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (t === "dark" || t === "light") setThemeState(t);
      if (l === "en" || l === "ne") setLangState(l);
    } catch {}
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try { localStorage.setItem("bdp-theme", t); } catch {}
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("bdp-lang", l); } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const value = useMemo<SiteCtx>(
    () => ({ theme, lang, dark: theme === "dark", ne: lang === "ne", c: PALETTES[theme], setTheme, setLang }),
    [theme, lang, setTheme, setLang],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite(): SiteCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside <SiteProvider>");
  return v;
}

export type NavId =
  | "home" | "project" | "exhibition" | "thennow" | "voices"
  | "timeline" | "resources" | "partners" | "archive" | "contact" | "visit";

export const NAV_LEFT: { id: NavId; en: string; ne: string; href: string }[] = [
  { id: "home", en: "Home", ne: "गृहपृष्ठ", href: "/" },
  { id: "project", en: "Project", ne: "परियोजना", href: "/project" },
  { id: "exhibition", en: "Exhibition", ne: "प्रदर्शनी", href: "/exhibition" },
  { id: "thennow", en: "Then & Now", ne: "तब र अहिले", href: "/then-and-now" },
  { id: "voices", en: "Voices", ne: "आवाजहरू", href: "/voices" },
];

export const NAV_RIGHT: { id: NavId; en: string; ne: string; href: string }[] = [
  { id: "timeline", en: "Timeline", ne: "समयरेखा", href: "/timeline" },
  { id: "resources", en: "Resources", ne: "स्रोत सामग्री", href: "/resources" },
  { id: "partners", en: "Partners", ne: "साझेदार", href: "/partners" },
  { id: "archive", en: "Photo Archive", ne: "फोटो अभिलेख", href: "/photo-archive" },
  { id: "contact", en: "Contact", ne: "सम्पर्क", href: "/contact" },
];

export function activeFromPath(pathname: string): NavId {
  const seg = pathname.split("/")[1] || "";
  const map: Record<string, NavId> = {
    "": "home", project: "project", exhibition: "exhibition", "then-and-now": "thennow", voices: "voices",
    timeline: "timeline", resources: "resources", partners: "partners", "photo-archive": "archive",
    contact: "contact", visit: "visit",
  };
  return map[seg] ?? "home";
}
