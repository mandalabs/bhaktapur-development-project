export type PhotoKind = "archive" | "today" | "drawing";

export type PhotoItem = {
  src: string;
  w: number;
  h: number;
  era: string;
  kind: PhotoKind;
  title: string;
  place: string;
  theme: string;
  caption: string;
  plate?: string;
};

/** Credit lines. */
export const PHOTO_CREDIT_ARCHIVE = "BDP archive";
export const PHOTO_CREDIT_TODAY = "A Living Testament";

export const PHOTO_ITEMS: PhotoItem[] = [
  { src: "/images/fcc28a865d12cd3d74406ed7f18dd34d.jpg", w: 611, h: 426, era: "1971", kind: "archive", title: "Pujari Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Pujari Math, Dattatreya Square, 1971. The first building." },
  { src: "/images/72efb2fb20ef4ed5973e3d57a858a20a.jpg", w: 672, h: 840, era: "Today", kind: "today", title: "Salang Ganesh", place: "Bhaktapur", theme: "Ponds & squares", caption: "Salang Ganesh, today. The tiered roofs stand again." },
  { src: "/images/0e24c04c8d324110e90975b401feee82.jpg", w: 614, h: 402, era: "1970s", kind: "archive", title: "An old town lane", place: "Old town", theme: "Streets & water", caption: "Old town lane, 1970s. The drains went in before the paving." },
  { src: "/images/608a5bbc2cc93b369ebf39cba1c32e3b.png", w: 409, h: 983, era: "Drawing", kind: "drawing", title: "Ganesh Mandir, measured", place: "Bholachhen", theme: "Temples & shrines", caption: "Ganesh Mandir, 1970s. Measured and drawn by hand before any work began.", plate: "#FFFFFF" },
  { src: "/images/d84987993a15bbaad927f51f46e30fe3.jpg", w: 1100, h: 632, era: "Today", kind: "today", title: "The Peacock Window", place: "Pujari Math, Dattatreya Square", theme: "Heritage & monuments", caption: "Pujari Math, today. The Peacock Window is 15th century." },
  { src: "/images/f9e8d345ddbd04e9f24f685f6ed33ed3.jpg", w: 745, h: 613, era: "1970s", kind: "archive", title: "Nag Pokhari", place: "Bhaktapur Durbar Square", theme: "Ponds & squares", caption: "Nag Pokhari, 1970s. A pond with four shrines around it." },
  { src: "/images/b479ae2c5c0caad7f6e216f75ea7f20a.jpg", w: 588, h: 840, era: "Today", kind: "today", title: "Shiva Temple", place: "Nag Pokhari", theme: "Temples & shrines", caption: "Shiva Temple, Nag Pokhari, today. Rebuilt from its own stones." },
  { src: "/images/a930eda73959962412e35353f1eff2be.jpg", w: 885, h: 590, era: "Today", kind: "today", title: "A woodcarver at work", place: "Bhaktapur", theme: "Crafts & people", caption: "A woodcarver at work, Bhaktapur, today. The skills are still here." },
  { src: "/images/0783a5b8a970c71c5b4c8cd6bebb3f8c.jpg", w: 453, h: 640, era: "1970s", kind: "archive", title: "Godavari Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Godavari Math, Dattatreya Square, 1970s." },
  { src: "/images/d28e7803b2e701b4f28eabb0726d4424.jpg", w: 887, h: 610, era: "Today", kind: "today", title: "Bholachhen pond", place: "Bholachhen", theme: "Ponds & squares", caption: "Bholachhen pond, today. The same houses, the same water." },
  { src: "/images/940e6b9af516ae0c0e994079270cd2bc.jpg", w: 657, h: 475, era: "1970s", kind: "archive", title: "Sweta Bhairab", place: "Nag Pokhari", theme: "Temples & shrines", caption: "Sweta Bhairab, Nag Pokhari, 1970s." },
  { src: "/images/c66710504a3b65aa2b871bcf883ccfa1.jpg", w: 476, h: 885, era: "Drawing", kind: "drawing", title: "Salang Ganesh, measured", place: "Bhaktapur", theme: "Ponds & squares", caption: "Salang Ganesh, 1970s. Measured and drawn by hand.", plate: "#000000" },
  { src: "/images/16cb2a59134d9f998432c126eac437f8.jpg", w: 946, h: 631, era: "Today", kind: "today", title: "Dattatreya Square", place: "Dattatreya Square", theme: "Temples & shrines", caption: "Dattatreya Square, today. Still in daily worship." },
  { src: "/images/ef3ffdf42240277e2518c6d813319721.jpg", w: 428, h: 249, era: "1970s", kind: "archive", title: "Chikampha Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Chikampha Math, Dattatreya Square, 1970s. Scaffolding up, work under way." },
  { src: "/images/05694bbd9be2901ed7e46a593120e62f.jpg", w: 502, h: 752, era: "Today", kind: "today", title: "Ganesh Mandir", place: "Bholachhen", theme: "Temples & shrines", caption: "Ganesh Mandir, Bholachhen, today." },
  { src: "/images/8a27bdcd7fcd9a67cb735fb35b504d9c.jpg", w: 370, h: 435, era: "1970s", kind: "archive", title: "Ram Mandir", place: "Bhaktapur", theme: "Temples & shrines", caption: "Ram Mandir, 1970s. One roof then." },
  { src: "/images/c352cd3eca7761f086d1b122be1589d7.jpg", w: 585, h: 407, era: "Today", kind: "today", title: "Pujari Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Pujari Math, today. Now the Woodcarving Museum, used daily." },
  { src: "/images/992479d9b80eba877ff9c3a776eb9ee1.jpg", w: 635, h: 721, era: "1970s", kind: "archive", title: "Salang Ganesh", place: "Bhaktapur", theme: "Ponds & squares", caption: "Salang Ganesh and its pond, 1970s." },
  { src: "/images/4bfb079c01d9cf769b2bd2bd4d455116.jpg", w: 986, h: 894, era: "Today", kind: "today", title: "Chikampha Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Chikampha Math, Dattatreya Square, today. A museum of brass and bronze." },
  { src: "/images/5b37f620cf54365ef4422c581ddb3a55.jpg", w: 416, h: 814, era: "1970s", kind: "archive", title: "Shiva Temple", place: "Nag Pokhari", theme: "Temples & shrines", caption: "Shiva Temple, Nag Pokhari, 1970s." },
  { src: "/images/e98d7af1472d2de2d280437e986f0216.jpg", w: 617, h: 409, era: "Today", kind: "today", title: "An old town lane", place: "Old town", theme: "Streets & water", caption: "Old town lane, today. Same lane, same drain line." },
  { src: "/images/44c392e4b8f4d3c099177213aeeb4d5e.jpg", w: 560, h: 736, era: "1970s", kind: "archive", title: "Ganesh Mandir", place: "Bholachhen", theme: "Temples & shrines", caption: "Ganesh Mandir, Bholachhen, 1970s." },
  { src: "/images/8dc85f4b7c54bc34e116a3953734a19b.jpg", w: 885, h: 772, era: "Today", kind: "today", title: "Nag Pokhari", place: "Bhaktapur Durbar Square", theme: "Ponds & squares", caption: "Nag Pokhari, today." },
  { src: "/images/c2471174e6d89a82f864d2f7d0234218.jpg", w: 643, h: 863, era: "Today", kind: "today", title: "Godavari Math", place: "Dattatreya Square", theme: "Heritage & monuments", caption: "Godavari Math, Dattatreya Square, today." },
  { src: "/images/cd104d282c12977b70c76bb3daef2449.jpg", w: 773, h: 596, era: "1970s", kind: "archive", title: "Dattatreya Square", place: "Dattatreya Square", theme: "Temples & shrines", caption: "Dattatreya Square, 1970s." },
  { src: "/images/f65fe32457d1051c5ad66b6a8905d48a.jpg", w: 884, h: 590, era: "Today", kind: "today", title: "Tilmahadev Narayan Temple", place: "Taumadhi Square", theme: "Temples & shrines", caption: "Tilmahadev Narayan Temple, Taumadhi Square, today." },
  { src: "/images/c31f4c4fdb4feb101810e2949437dc0c.jpg", w: 445, h: 329, era: "1970s", kind: "archive", title: "Bholachhen pond", place: "Bholachhen", theme: "Ponds & squares", caption: "Bholachhen pond, 1970s." },
  { src: "/images/af21331f56594d70210ce30f9d7080c0.jpg", w: 803, h: 591, era: "Today", kind: "today", title: "Sweta Bhairab", place: "Nag Pokhari", theme: "Temples & shrines", caption: "Sweta Bhairab, Nag Pokhari, today." },
  { src: "/images/bcc7faa3f0958e37454270b027c0d2fd.jpg", w: 886, h: 591, era: "Today", kind: "today", title: "Ram Mandir", place: "Bhaktapur", theme: "Temples & shrines", caption: "Ram Mandir, today. Two roofs now." },
  { src: "/images/6861ceb23badb956aefabb9a2019fa14.jpg", w: 2000, h: 1334, era: "Today", kind: "today", title: "Bhaktapur Durbar Square", place: "Bhaktapur Durbar Square", theme: "Ponds & squares", caption: "Bhaktapur Durbar Square at dawn, today." }
];

export const PHOTO_THEMES = ["Heritage & monuments", "Temples & shrines", "Ponds & squares", "Streets & water", "Crafts & people"];

export const PHOTO_ERAS: { id: "all" | PhotoKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "archive", label: "Archive, 1970s" },
  { id: "today", label: "Today" },
  { id: "drawing", label: "Drawings" },
];
