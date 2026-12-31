import { photos } from "../photos";
import type { Post } from "./types";

export const beforeYouBookAVenue: Post = {
  slug: "before-you-book-a-venue",
  topic: "Planning",
  title: "Five things to settle before you book a venue",
  photo: photos.cablesLawn,
  intro:
    "A venue is usually the first thing people book, and the hardest thing to change later. Settle these five points first and the right place becomes much easier to spot.",
  sections: [
    {
      title: "What the event is for",
      text: "A dinner to thank dealers, a launch for the press and a technical seminar all need different rooms. Write the purpose in one sentence, then judge every venue against it.",
    },
    {
      title: "How many people are really coming",
      text: "Work from a realistic guest count, not the longest version of the list. Remember that the stage, the screens, the control desk and the buffet all take floor space away from tables.",
    },
    {
      title: "What has to fit in the room",
      text: "Ceiling height decides how high a truss and screen can go. Ask for the height at its lowest point, including chandeliers, and check that the last table will still see the stage.",
    },
    {
      title: "How long you can have it",
      text: "The event may take four hours, but the set-up takes longer. Ask when the team can enter, when it has to leave, and whether another event is booked just before yours.",
    },
    {
      title: "What happens if the plan changes",
      text: "For a lawn, ask what the options are for rain, wind and heat. Indoors, ask about power, generators and parking. It is better to hear the answers before you sign.",
    },
  ],
  project: { slug: "pakistan-cables", label: "See the outdoor launch for Pakistan Cables" },
};
