import { photos } from "../photos";
import type { Post } from "./types";

export const fromApprovedPlanToFinishedStage: Post = {
  slug: "from-approved-plan-to-finished-stage",
  topic: "How we work",
  title: "From an approved plan to a finished stage",
  photo: photos.motoStage,
  intro:
    "Most worries about an event come down to one question: will it look like what I was shown? This is how we make sure that it does.",
  sections: [
    {
      title: "The plan is written down",
      text: "You receive a layout, a schedule and a proposal with one clear quote. It says what will be in the room and what is included, so there is one version for everyone to work from.",
    },
    {
      title: "You approve it first",
      text: "Nothing goes into production until you have agreed the plan. Questions about size, position and view are easy to settle at this point and difficult to settle on the day.",
    },
    {
      title: "Drawings match the size of the job",
      text: "For most events a clear layout is enough. A 3D model is made only when a build is large or complex enough to need one, as the Moto launch stage was.",
    },
    {
      title: "It is checked before guests arrive",
      text: "Set-up is finished and compared with the agreed plan, item by item, before the doors open. If something is not right, that is when it gets fixed.",
    },
  ],
  project: { slug: "lenovo-motorola", label: "See the Moto launch" },
};
