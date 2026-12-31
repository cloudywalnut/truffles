// The About page.
import { photos } from "./photos";

export const story = [
  {
    slug: "jubilee-life-insurance",
    title: "An anniversary that happens once",
    text: "Jubilee Life Insurance turned 20. We dressed the grounds of Mohatta Palace, laid dinner on the lawn and closed the night with a live band.",
    photo: photos.jubileeConcert,
  },
  {
    slug: "habib-bank-limited",
    title: "A meeting played as a match",
    text: "For Habib Bank’s half-year sales conference in 2017, we built a cricket ground inside a marquee, with a turf pitch, floodlights and named stands.",
    photo: photos.hblArena,
  },
  {
    slug: "lenovo-motorola",
    title: "A launch in front of the press",
    text: "When Lenovo Motorola presented the Moto phones, a row of news cameras was watching. Entrance, lounge and stage all had to be right first time.",
    photo: photos.motoPress,
  },
  {
    slug: "pakistan-cables",
    title: "A client with a full calendar",
    text: "Pakistan Cables has trusted us with corporate dinners, a product launch, its Techno Seminar 2018 and a family gala. One team, event after event.",
    photo: photos.cablesLawn,
  },
];

export const principles = [
  {
    title: "You see the plan before we build",
    text: "Every event starts with a clear plan and a written proposal, and nothing is made until you approve them.",
  },
  {
    title: "What you approve is what you get",
    text: "The finished event is checked against the agreed plan, item by item, before guests arrive.",
  },
  {
    title: "One team, from brief to event day",
    text: "Design, production and set-up are handled end to end by the same people.",
  },
];

export const clients = [
  { group: "Insurance and banking", names: ["Jubilee Life Insurance", "Habib Bank Limited"] },
  {
    group: "Telecom and technology",
    names: ["Telenor Pakistan", "Lenovo Motorola", "Golootlo", "Zong", "HP", "Kenwood", "Folio3"],
  },
  {
    group: "Industry and energy",
    names: [
      "Pakistan Cables",
      "International Industries Limited",
      "R&I Electrical Appliances",
      "Sindh Engro Coal Mining Company",
      "Engro Powergen Thar",
    ],
  },
  { group: "Travel and leisure", names: ["Turkish Airlines", "Careem", "Port Grand"] },
  { group: "Professional firms", names: ["BDO", "Mazars"] },
  {
    group: "Health, education and community",
    names: [
      "Shaukat Khanum Memorial Cancer Hospital",
      "Thar Foundation",
      "Rose Educational Society",
      "Nadil Burhani Sports Complex",
      "Burhani Car Rally",
    ],
  },
];

export const aboutText = {
  title: "A company gathers its people for one evening. We make that evening work.",
  paragraphs: [
    "Truffles is an event design and production company. We plan the event with you, build it, and run it on the day.",
    "Stage, lighting, screens, entrances, seating and branding come from one team, for corporate dinners, launches, conferences, away days and brand activations.",
  ],
  /** The first photo is shown large. */
  photos: [photos.cablesStage, photos.cablesLawn, photos.motoLounge],
  story: {
    title: "Trusted with nights that cannot be repeated",
    paragraphs: [
      "An anniversary comes once. A launch has one first day. When a company hands that day to someone else, it is trusting them with its name in front of its own people.",
      "Banks, insurers, telecom companies, manufacturers and global technology brands have trusted us with theirs. These are four of them.",
    ],
    ending: "Different companies, different reasons, one promise: what you approve is what your guests see.",
  },
  principles: "Truffles designs the event, then builds it",
  clients: "The names behind the work",
};
