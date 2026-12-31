import { photos } from "../photos";
import type { Post } from "./types";

export const aSalesConferenceAsACricketMatch: Post = {
  slug: "a-sales-conference-as-a-cricket-match",
  topic: "From our work",
  title: "How a sales conference became a cricket match",
  photo: photos.hblArena,
  intro:
    "A half-year sales meeting is, in a way, half-time. For Habib Bank Limited, it became exactly that, with a pitch to match: Halftime Extravaganza 2017.",
  sections: [
    {
      title: "One idea, taken all the way",
      text: "A theme works when it goes further than the backdrop. Here the room itself became the ground, with a turf pitch, wickets, boundary ropes and floodlights, all inside a marquee.",
    },
    {
      title: "The small details carry it",
      text: "Each stand was named after a cricketer, as in a real stadium. Guests were not just told about the theme. They were sitting in it.",
    },
    {
      title: "Why it suits a sales team",
      text: "A match has sides, a score and a second half still to play. That is a natural way to talk about the first six months of a year and the six to come.",
    },
    {
      title: "Finding your own version",
      text: "Start with what the meeting is really about, then look for something your guests already know and enjoy. If the link needs a long explanation, keep looking.",
    },
  ],
  project: { slug: "habib-bank-limited", label: "See the Habib Bank project" },
};
