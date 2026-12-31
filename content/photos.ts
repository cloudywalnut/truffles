// Every photo on the site. Files live in public/work.
// To add one: put a sharp .jpg there, then add a line here.
//   name: photo("file-name", "What the photo shows, for screen readers", "Caption, Client, year")
// The optional last value moves the crop, for example "38% 50%".

export type Photo = { src: string; alt: string; caption: string; position?: string };

const photo = (file: string, alt: string, caption: string, position?: string): Photo => ({
  src: `/work/${file}.jpg`,
  alt,
  caption,
  position,
});

export const photos = {
  motoModel: photo(
    "moto-model",
    "3D model of a round stage with truss, screens and sofas in a ballroom",
    "3D model, Moto launch, Lenovo Motorola",
  ),
  motoStage: photo(
    "moto-stage",
    "Presenter on the finished Moto launch stage under truss lighting",
    "Finished stage, Moto launch, Lenovo Motorola",
    "38% 50%",
  ),
  motoEntrance: photo(
    "moto-entrance",
    "Corridor of large printed Moto Z panels lit in green and violet",
    "Entrance, Moto launch, Lenovo Motorola",
  ),
  motoLounge: photo(
    "moto-lounge",
    "Cream lounge seating in front of a full wall of campaign artwork",
    "Lounge, Moto launch, Lenovo Motorola",
  ),
  motoPress: photo(
    "moto-press",
    "Row of press camera operators filming the Moto launch",
    "Press area, Moto launch, Lenovo Motorola",
  ),
  jubileeFacade: photo(
    "jubilee-facade",
    "Mohatta Palace lit red with a garden set-up in front",
    "Garden set-up, 20-year dinner, Jubilee Life Insurance",
  ),
  jubileeConcert: photo(
    "jubilee-concert",
    "Live band on a violet-lit stage in front of Mohatta Palace",
    "Live concert, 20-year dinner, Jubilee Life Insurance",
  ),
  hblArena: photo(
    "hbl-cricket",
    "Indoor cricket arena with turf and floodlights inside a chandelier-hung marquee",
    "Indoor cricket arena, Habib Bank Limited, 2017",
  ),
  telenorDisplay: photo(
    "telenor-display",
    "Telenor product display with a tall blue propeller",
    "Product display, tenth anniversary, Telenor Pakistan",
  ),
  cablesStage: photo(
    "cables-stage",
    "Stage with truss and LED wall under pink and violet light",
    "Corporate dinner, Pakistan Cables",
  ),
  cablesLawn: photo(
    "cables-lawn",
    "Round tables on a lawn at dusk facing a lit stage",
    "Product launch, Pakistan Cables",
  ),
  awayArrival: photo(
    "away-arrival",
    "Group walking towards a wooden boat at a leisure park",
    "Group transport and arrival",
  ),
  thar: photo(
    "thar-billboard",
    "Billboard reading Welcome to Thar Block II",
    "Billboard, Sindh Engro Coal Mining Company",
  ),

  // Used only by hidden projects. Their files are not in public/work yet.
  golootloDay: photo(
    "golootlo-day",
    "Open-air stage and seating seen from above in daylight",
    "Open-air stage, trophy tour, Golootlo, 2019",
  ),
  iil: photo(
    "iil-banquet",
    "Round tables with green chair ties facing the International Industries screen",
    "Banquet set-up and stage screen",
  ),
  hpWide: photo("hp-wide", "Crowd gathered at a glowing HP booth at night", "Night booth and live demos, HP"),
};
