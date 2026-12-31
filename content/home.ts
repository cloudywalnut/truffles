// The home page, from top to bottom.
import { photos } from "./photos";

export const hero = {
  /** Each line stays on one row, so keep them short. */
  headline: ["You bring the occasion.", "We build the event."],
  text: "One team, from the first plan to the event day.",
};

// The slideshow. "kind" is the changing line under the headline, so it must match the photo.
export const slides = [
  {
    client: "Pakistan Cables",
    note: "Corporate dinner and concert",
    kind: "Corporate dinners",
    slug: "pakistan-cables",
    photo: photos.cablesStage,
  },
  {
    client: "Lenovo Motorola",
    note: "Moto launch",
    kind: "Product launches",
    slug: "lenovo-motorola",
    photo: photos.motoLounge,
  },
  {
    client: "Habib Bank Limited",
    note: "Halftime Extravaganza 2017",
    kind: "Themed sales conferences",
    slug: "habib-bank-limited",
    photo: photos.hblArena,
  },
  {
    client: "Telenor Pakistan",
    note: "Telenor Business display",
    kind: "Product displays",
    slug: "telenor-pakistan",
    photo: photos.telenorDisplay,
  },
  {
    client: "Jubilee Life Insurance",
    note: "20-year anniversary concert",
    kind: "Anniversary nights",
    slug: "jubilee-life-insurance",
    photo: photos.jubileeConcert,
  },
  {
    client: "Pakistan Cables",
    note: "Product launch on the lawn",
    kind: "Outdoor launches",
    slug: "pakistan-cables",
    photo: photos.cablesLawn,
  },
];

// The strip of client names. Names without a project link to the client list.
export const clientStrip: { name: string; slug?: string }[] = [
  { name: "Jubilee Life Insurance", slug: "jubilee-life-insurance" },
  { name: "Habib Bank", slug: "habib-bank-limited" },
  { name: "Lenovo Motorola", slug: "lenovo-motorola" },
  { name: "Telenor Pakistan", slug: "telenor-pakistan" },
  { name: "Pakistan Cables", slug: "pakistan-cables" },
  { name: "Golootlo" },
  { name: "Careem" },
  { name: "HP" },
];

// "Rooms we have built": one large project and a short list.
export const featured = {
  lead: { slug: "lenovo-motorola", photo: photos.motoPress },
  others: ["habib-bank-limited", "telenor-pakistan", "pakistan-cables", "jubilee-life-insurance"],
};

// The project whose comparison is shown beside the five steps.
export const processProject = "lenovo-motorola";

export const steps = [
  { title: "Brief", text: "Who is coming, what they should remember, and the budget." },
  { title: "Plan", text: "We come back with ideas, a layout and a schedule for the day." },
  { title: "Proposal and quote", text: "One proposal with one clear quote that lists what is included." },
  { title: "Production", text: "Stage, print, lighting and furniture are made and checked." },
  { title: "Event day", text: "We set up, run the event from start to finish, then clear the venue." },
];

// "The details guests notice".
export const gallery = [
  photos.motoLounge,
  photos.telenorDisplay,
  photos.cablesLawn,
  photos.motoEntrance,
  photos.jubileeFacade,
  photos.motoStage,
  photos.thar,
  photos.motoPress,
];

export const questions = [
  { question: "Will it look like what I was shown?", answer: "You approve a clear plan and proposal first." },
  { question: "Will the cost keep changing?", answer: "You get one written quote that lists what is included." },
  { question: "Who do I call on the day?", answer: "The same person, from the brief to the last truck." },
  { question: "Will it be ready before my guests?", answer: "Set-up is finished and checked before doors open." },
];

// Section headings and short texts, in page order.
export const homeText = {
  services: "Six kinds of work, one way of doing it",
  work: "Rooms we have built",
  process: {
    title: "From your brief to the event day",
    text: "You approve the plan before anything is made, and we build to it. Drag the divider to compare the plan for the Moto launch with the finished stage.",
  },
  gallery: "The details guests notice",
  questions: "Four questions to ask any event company",
  contact: {
    title: "Tell us about your next event",
    text: "Send the date, the number of guests and what the event is for. We come back with questions, then a plan and a proposal.",
  },
};
