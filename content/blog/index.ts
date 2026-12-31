// The blog. To add an article: copy one of the files in this folder, change it, then import it and
// add it to the list below. The first article in the list is shown large at the top of the page.
import { beforeYouBookAVenue } from "./before-you-book-a-venue";
import { howToWriteAnEventBrief } from "./how-to-write-an-event-brief";
import { fromApprovedPlanToFinishedStage } from "./from-approved-plan-to-finished-stage";
import { aSalesConferenceAsACricketMatch } from "./a-sales-conference-as-a-cricket-match";
import type { Post } from "./types";

const allPosts: Post[] = [
  beforeYouBookAVenue,
  howToWriteAnEventBrief,
  fromApprovedPlanToFinishedStage,
  aSalesConferenceAsACricketMatch,
];

export const posts = allPosts.filter((post) => !post.draft);
