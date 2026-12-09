export type VoiceStory = {
  id: string;
  theme: string;
  meta: string;
  title: string;
  length: string;
  img: string;
  alt?: string;
  imgNote?: string;
  transcriptEn: string;
  paras: string[];
};

export const VOICE_STORIES: VoiceStory[] = [
  { id: "narrative", theme: "Narration", meta: "Narration · The exhibition · About 2 min 20 sec", title: "What this exhibition is", length: "2:20", img: "/images/6861ceb23badb956aefabb9a2019fa14.jpg", alt: "Bhaktapur Durbar Square at dawn, pigeons rising over the brick-paved square",
    transcriptEn: "Transcript, English. Read in Nepali by a Bhaktapur voice.",
    paras: [
      "Stand still for a moment.",
      "A bell. A motorbike. Somebody’s radio. People have been making those sounds in this square for a very long time.",
      "Fifty years ago it did not look like this. The earthquake of 1934 had brought much of the city down. The trade with Tibet that once made Bhaktapur rich had dried up. Families with money had gone to Kathmandu, and most of those who stayed farmed. The buildings you came here to photograph were propped up with timber, or they were not there at all.",
      "Then something small and faintly unlikely happened. In 1970 Nepal’s Crown Prince married, and Germany needed a wedding present. Someone at the German embassy suggested that instead of sending a gift to put on a shelf, they should restore a building. They chose the Pujari Math at Dattatreya Square, a priests’ house that was close to falling down.",
      "It worked. And it grew.",
      "In 1974, Nepal and Germany began the Bhaktapur Development Project. It ran for twelve years. More than two hundred and fifty old buildings were repaired. But it also laid drains and water pipes, paved the streets and sorted out the rubbish, because the people running it understood that a heritage city is not a monument. It is somewhere people live. At its busiest, twelve hundred people from Bhaktapur were working on it every day.",
      "In 1986 the project ended. That is where this exhibition really begins.",
      "Look at the dates under these photographs. Most of what is standing around you was repaired after 1986. Not by a project. By this city’s own masons, carpenters and carvers, by the Municipality, and by families who mend these houses because the houses are theirs. When the earthquake came again in 2015, Bhaktapur did it again.",
      "That work is going on somewhere in this city this week.",
      "Forty photographs hang along this corridor. The old ones are black and white. The new ones were taken this year. In a few places you will see one building three times. Falling down. Drawn by hand, before any work began. And standing today.",
      "At the far end there are ten paintings by schoolchildren from here. We asked them one question. How do you want to see Bhaktapur in ten years.",
      "Every brick in this square was made by hand. When one fails, somebody makes another.",
      "That is the whole story."
    ] },
  { id: "rajendra", theme: "A voice from Then", meta: "A voice from Then · The project years · About 80 sec", title: "Rajendra ji: what this square looked like", length: "1:20", img: "", imgNote: "[Photograph of Rajendra ji, with his signed release]",
    transcriptEn: "Transcript, English. The recording opens on his first answer, in his own voice.",
    paras: [
      "[Transcript to be added after the recording.]",
      "He is asked four things and left to talk: what this square looked like the first time he came to work here; the first thing he was asked to do; what people in Bhaktapur said about the work as it went on; and what is still standing that he worked on.",
      "[Rajendra ji’s full name as he wants it published] worked on the Bhaktapur Development Project from [year] to [year]."
    ] },
  { id: "student", theme: "A voice from Next", meta: "A voice from Next · Recorded 29 December 2026 · About 60 sec", title: "What should Bhaktapur never lose?", length: "1:00", img: "/images/a493dfa71a287e0b1fc2492c880d1bf0.jpg", alt: "Painting of children flying kites in a Bhaktapur square, with solar panels on the temple roofs",
    transcriptEn: "Transcript, English. Recorded at the painting competition, with a guardian’s consent.",
    paras: [
      "[Transcript to be added after the recording on 29 December.]",
      "One of the thirty students from the painting competition talks about what she painted, why she painted it, and what she does not want Bhaktapur to lose.",
      "[Name] is in grade [number] at [school] in Bhaktapur."
    ] }
];

export const VOICE_THEMES = ["Narration", "A voice from Then", "A voice from Next"];

export const VOICE_SPEEDS = ["0.75×", "1×", "1.25×", "1.5×", "2×"];
