import { photos } from "../photos";
import type { Post } from "./types";

export const howToWriteAnEventBrief: Post = {
  slug: "how-to-write-an-event-brief",
  topic: "Planning",
  title: "How to write a brief your event company can use",
  photo: photos.motoPress,
  intro:
    "A good brief fits on one page. It does not need drawings or technical words. It needs to tell us who is coming, what they should remember, and what you can spend.",
  sections: [
    {
      title: "Start with the guests",
      text: "Say who they are, not only how many. Dealers, staff with their families, journalists and senior management each expect something different from the same evening.",
    },
    {
      title: "Name the one thing they should remember",
      text: "It may be a new product, a milestone or a thank you. When this is clear, the stage, the entrance and the order of the evening can all point to it.",
    },
    {
      title: "Give a budget, even a rough one",
      text: "A range is enough. It lets us suggest ideas you can really have, and it saves you from reading a proposal for a different event.",
    },
    {
      title: "List what is already fixed",
      text: "The date, the venue, the speakers, the brand colours, the caterer. Anything already decided helps us plan around it from the start.",
    },
    {
      title: "Say who approves",
      text: "Tell us who signs off the plan and the quote. One clear decision maker keeps the schedule moving in the final weeks.",
    },
  ],
};
