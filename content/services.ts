// The six services: tiles on the home page, the Services page, the footer and the brief form.
import { photos, type Photo } from "./photos";

export type Service = {
  /** Used in links, as /services#id. */
  id: string;
  name: string;
  /** One line, for the home page tile. */
  short: string;
  /** Full text, for the Services page. */
  detail: string;
  photo: Photo;
  /** The project shown as an example. */
  example: { slug: string; label: string };
};

export const services: Service[] = [
  {
    id: "dinners",
    name: "Corporate dinners",
    short: "Stage, screens, lighting and seating planned around one evening.",
    detail:
      "Anniversaries, dealers’ nights and annual dinners. We set the tables, build the stage and screen, light the room and run the evening through to the last song.",
    photo: photos.cablesStage,
    example: { slug: "pakistan-cables", label: "Pakistan Cables" },
  },
  {
    id: "launches",
    name: "Product launches",
    short: "Entrance, lounge and stage, all carrying the campaign.",
    detail:
      "The campaign meets guests at the door and follows them to the stage: branded entrances, artwork walls, lounge seating, a wide screen and room for the press.",
    photo: photos.motoLounge,
    example: { slug: "lenovo-motorola", label: "Lenovo Motorola" },
  },
  {
    id: "conferences",
    name: "Seminars and conferences",
    short: "A full working day, with stage and wide screen.",
    detail:
      "Technical seminars and sales conferences, from a hotel ballroom with stage and screen to a half-year meeting played as a cricket match.",
    photo: photos.hblArena,
    example: { slug: "habib-bank-limited", label: "Habib Bank Limited" },
  },
  {
    id: "away-days",
    name: "Away days",
    short: "Venue, transport, meals and activities, all arranged.",
    detail:
      "We arrange the venue, transport, meals and the order of the day, then run the games and activities, so the organisers can join in.",
    photo: photos.awayArrival,
    example: { slug: "away-days", label: "Company away days" },
  },
  {
    id: "activations",
    name: "Brand activations",
    short: "Booths, demos and photo points that draw people in.",
    detail:
      "Night booths with live demos, prize wheels, photo points and touring displays, built for malls, streets and open-air venues.",
    photo: photos.telenorDisplay,
    example: { slug: "telenor-pakistan", label: "Telenor Pakistan" },
  },
  {
    id: "branding",
    name: "Outdoor and shop branding",
    short: "Billboards, shop displays, riders and vehicles.",
    detail:
      "Billboards, shop display units, printed invitations, and branding for riders and vehicles, kept the same across every surface.",
    photo: photos.thar,
    example: { slug: "pakistan-cables", label: "Pakistan Cables" },
  },
];
