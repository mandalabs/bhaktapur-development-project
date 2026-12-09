export type Publication = {
  meta: string;
  title: string;
  sub: string;
  text: string;
  cover: string;
  alt: string;
  lang: string;
  status: string;
  soon?: boolean;
};

export const PUBS: Publication[] = [
  { meta: "Project booklet · October 1997", title: "Bhaktapur Development Project", sub: "A joint programme of His Majesty’s Government of Nepal and the Federal Republic of Germany", text: "The project’s own account of its phases, the follow-up programme from 1986 to 1991, and the work handed to Bhaktapur’s institutions.", cover: "/images/a6dde5e14295ed0cacfcf7c40ee76c2c.jpg", alt: "Red cover of the 1997 Bhaktapur Development Project booklet with a line drawing of a two-tiered temple", lang: "English", status: "PDF to be added" },
  { meta: "Report · GTZ Office Kathmandu · 2011", title: "Courage to walk new paths", sub: "Bhaktapur: Outcomes of a GTZ project", text: "How one restored building led to a programme of renovation, planning, infrastructure, health, education and community work, with interviews and photographs.", cover: "/images/74185572277f1772c845290102e7af5d.jpg", alt: "Cover of Courage to walk new paths, with Taumadhi Square at night", lang: "English", status: "PDF to be added" },
  { meta: "Photo book", title: "A Living Testament", sub: "50 Years of Nepal–Germany Technical Cooperation", text: "Archive and present-day photographs of more than thirty places from the project, side by side, with short texts.", cover: "/images/03e51e29f337ca9c74ded77d248f81ac.jpg", alt: "Cover of A Living Testament: Bhaktapur Durbar Square at dawn with pigeons rising", lang: "English and Nepali", status: "PDF to be added" },
  { meta: "Exhibition booklet · January 2027", title: "Every Brick Tells a Story", sub: "Bhaktapur Development Project: Then, Now and Next", text: "Four pages: why the exhibition exists, the forty photographs, and the walking route. Handed out at Bhaktapur Durbar Square.", cover: "", alt: "", lang: "English and Nepali", status: "From 19 January 2027", soon: true },
];

export type NewsKind = "event" | "announcement";

export type NewsItem = {
  img: string;
  kind: NewsKind;
  day: string;
  month: string;
  tag: string;
  title: string;
  text: string;
  cta: string;
  href: string;
};

export const NEWS: NewsItem[] = [
  { img: "/images/a493dfa71a287e0b1fc2492c880d1bf0.jpg", kind: "event", day: "29", month: "Dec 2026", tag: "Painting competition", title: "Thirty students paint Bhaktapur in ten years", text: "Two students from each of fifteen Bhaktapur schools, grades 8 to 10, answer one question in paint: how do you want to see Bhaktapur in the next ten years? Ten paintings will hang in the exhibition.", cta: "See the paintings", href: "#exhibition" },
  { img: "/images/0e24c04c8d324110e90975b401feee82.jpg", kind: "announcement", day: "9", month: "Jan 2027", tag: "Open call", title: "Share your old Bhaktapur photograph", text: "An open call for family photographs of the city from before and during the project years.", cta: "How to share", href: "#contact" },
  { img: "/images/fcc28a865d12cd3d74406ed7f18dd34d.jpg", kind: "announcement", day: "16", month: "Jan 2027", tag: "Website", title: "The archive goes online", text: "The Then and Now pairs, the photo archive and the Voices page open to everyone, three days before the exhibition.", cta: "Then and Now", href: "/then-and-now" },
  { img: "/images/6861ceb23badb956aefabb9a2019fa14.jpg", kind: "event", day: "19", month: "Jan 2027", tag: "Opening", title: "The opening at Bhaktapur Durbar Square", text: "From 13:30. The panas are lit, the student awards are presented, and the Mayor, the German Ambassador and a Bhaktapur student each lay one brick in place of a ribbon cutting.", cta: "Plan your visit", href: "#visit" },
  { img: "/images/5f4e9d08ce1c24c5c511b85a30403e1c.jpg", kind: "event", day: "19–24", month: "Jan 2027", tag: "Exhibition", title: "Six days, free entry", text: "Forty photographs from the 1970s and from today, and ten paintings by Bhaktapur students of the city they want in 2037.", cta: "About the exhibition", href: "#exhibition" },
];

export type NewsFilter = "all" | NewsKind;

export const NEWS_TABS: { id: NewsFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "event", label: "Events" },
  { id: "announcement", label: "Announcements" },
];
