// The Work pages. Each project gets its own page at /work/<slug>, in this order.
// Set "hidden: true" to take a project off the site without deleting it.
import { photos, type Photo } from "./photos";

export type Project = {
  slug: string;
  hidden?: boolean;
  /** Filter buttons on the Work page. A new name here creates a new button. */
  groups: string[];
  client: string;
  kind: string;
  title: string;
  cover: Photo;
  photos: Photo[];
  facts: { title: string; text: string }[];
  /** Optional extra paragraph under the photos. */
  more?: { title: string; text: string };
  /** Optional draggable comparison of two photos. */
  comparison?: Comparison;
};
export type Comparison = { before: ComparisonSide; after: ComparisonSide };
type ComparisonSide = { photo: Photo; title: string; text: string };

const allProjects: Project[] = [
  {
    slug: "jubilee-life-insurance",
    groups: ["Dinners"],
    client: "Jubilee Life Insurance",
    kind: "Anniversary dinner",
    title: "20 years, celebrated at a palace",
    cover: photos.jubileeConcert,
    photos: [photos.jubileeFacade],
    facts: [
      { title: "The occasion", text: "A 20-year anniversary dinner, held in the grounds of Mohatta Palace." },
      { title: "The setting", text: "Truck art panels along the paths, and the palace lit as the backdrop." },
      { title: "The evening", text: "Dinner on the lawn, a live band and a 3D projection show." },
    ],
    more: {
      title: "The palace itself became the screen",
      text: "Light follows every arch, window and balcony of the façade. Minutes later, the same walls turn from white lines to gold. Guests watch the whole show from their candlelit tables.",
    },
  },
  {
    slug: "habib-bank-limited",
    groups: ["Conferences"],
    client: "Habib Bank Limited",
    kind: "Sales conference, 2017",
    title: "A sales conference played as a cricket match",
    cover: photos.hblArena,
    photos: [],
    facts: [
      { title: "The idea", text: "A half-year sales meeting became “Halftime Extravaganza 2017”." },
      { title: "The build", text: "A turf pitch, wickets, boundary ropes and floodlights inside a marquee." },
      { title: "The detail", text: "Each stand was named after a cricketer, like a real stadium." },
    ],
  },
  {
    slug: "lenovo-motorola",
    groups: ["Launches"],
    client: "Lenovo Motorola",
    kind: "Product launch",
    title: "A launch the press came to film",
    cover: photos.motoLounge,
    photos: [photos.motoPress, photos.motoEntrance],
    facts: [
      { title: "Arrival", text: "A living green wall, with the Moto logo in lights at the centre." },
      { title: "Room", text: "A full wall of campaign artwork behind the lounge seating." },
      { title: "Stage", text: "The phones shown on a wide screen under truss lighting." },
    ],
    comparison: {
      before: {
        photo: photos.motoModel,
        title: "The plan",
        text: "The layout we agreed for the Moto launch. This build was complex enough to need a 3D model as well.",
      },
      after: {
        photo: photos.motoStage,
        title: "The launch",
        text: "The same ballroom on the day, with the truss up and the final “hellopakistan” artwork in place.",
      },
    },
  },
  {
    slug: "telenor-pakistan",
    groups: ["Dinners", "Activations"],
    client: "Telenor Pakistan",
    kind: "Tenth anniversary",
    title: "A tenth anniversary, from the first table to the last song",
    cover: photos.telenorDisplay,
    photos: [],
    facts: [
      { title: "The room", text: "Tables, drapes and light in Telenor blue, all facing one wide screen." },
      { title: "The stage", text: "Truss, beam lights and the 10th anniversary mark behind the band." },
      { title: "The business", text: "A walk-through display of Telenor Business products beside the hall." },
    ],
  },
  {
    slug: "golootlo",
    hidden: true,
    groups: ["Activations"],
    client: "Golootlo",
    kind: "Trophy tour, April 2019",
    title: "The ICC Cricket World Cup trophy, three cities in four days",
    cover: photos.golootloDay,
    photos: [],
    facts: [
      { title: "Islamabad", text: "April 2019: the trophy is unveiled to a crowd at Centaurus Mall." },
      { title: "Lahore", text: "Fans were invited to take pictures with the trophy at Packages Mall." },
      { title: "Karachi", text: "An open-air concert, from an empty plaza to a full crowd by night." },
    ],
  },
  {
    slug: "pakistan-cables",
    groups: ["Dinners", "Launches", "Conferences"],
    client: "Pakistan Cables",
    kind: "Dinners, launches and seminars",
    title: "A client with a full calendar",
    cover: photos.cablesStage,
    photos: [photos.cablesLawn],
    facts: [
      { title: "Corporate dinner", text: "Stage, truss and lighting for a corporate dinner and live concert." },
      { title: "Product launch", text: "Round tables on a lawn at dusk, facing a lit stage at the far end." },
      { title: "Techno Seminar 2018", text: "A full technical day in a hotel ballroom, with stage and wide screen." },
    ],
    more: {
      title: "And in between",
      text: "The Ronaq-e-Bahara family gala, printed invitations, shop display units, and branding for riders and vehicles. One team keeps the brand the same across all of it.",
    },
  },
  {
    slug: "international-industries",
    hidden: true,
    groups: ["Dinners"],
    client: "International Industries Limited",
    kind: "Dealers’ night",
    title: "Ready before the first guest",
    cover: photos.iil,
    photos: [],
    facts: [
      { title: "The event", text: "A dealers’ night: a full evening and dinner for the company’s dealers." },
      { title: "The room", text: "Every table faces one wide screen, with chair ties in company green." },
      { title: "The timing", text: "The room before the evening began, with every place already set." },
    ],
  },
  {
    slug: "away-days",
    groups: ["Away days"],
    client: "Away days",
    kind: "Company away days",
    title: "Away days that bring a team closer",
    cover: photos.awayArrival,
    photos: [],
    facts: [
      { title: "We plan it", text: "Venue, transport, meals and the order of the day, all arranged." },
      { title: "We run it", text: "Games, rides and activities, with our team on the ground." },
      { title: "You join in", text: "The organisers get to enjoy the day along with everyone else." },
    ],
  },
  {
    slug: "street-activations",
    hidden: true,
    groups: ["Activations"],
    client: "Zong, Careem and HP",
    kind: "Brand activations",
    title: "On the street, your brand becomes an event",
    cover: photos.hpWide,
    photos: [],
    facts: [
      { title: "Zong", text: "Super 3G meant speed, so it became a racing driver and car for photos." },
      { title: "Careem", text: "The app became a real pick-up point, with a prize wheel in Careem green." },
      { title: "HP", text: "A glowing logo drew people in at night, and live demos kept them there." },
    ],
  },
];

export const projects = allProjects.filter((project) => !project.hidden);

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`There is no visible project called "${slug}" in content/projects.ts.`);
  return project;
}
