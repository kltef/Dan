export type ProjectCategory =
  | "Kitchens"
  | "Bathrooms"
  | "Interiors"
  | "In Progress";

export type Project = {
  src: string;
  caption: string;
  alt: string;
  category: ProjectCategory;
};

export const categories: ProjectCategory[] = [
  "Kitchens",
  "Bathrooms",
  "Interiors",
  "In Progress",
];

/**
 * Photographs from Revival's own completed and in-flight jobs.
 * The "In Progress" set is kept deliberately — mid-demolition and
 * before shots are the honest half of a remodel.
 */
export const projects: Project[] = [
  {
    src: "/projects/p06.jpg",
    caption: "White shaker cabinets, black counters, wood-look tile floor",
    alt: "Remodeled kitchen with white shaker cabinets, glass-front uppers, black countertops, mosaic backsplash and wood-look tile flooring.",
    category: "Kitchens",
  },
  {
    src: "/projects/p16.jpg",
    caption: "Granite counters with a gray glass tile backsplash",
    alt: "Remodeled kitchen with white shaker cabinetry, dark granite countertops, gray linear glass tile backsplash and black stainless appliances.",
    category: "Kitchens",
  },
  {
    src: "/projects/p13.jpg",
    caption: "Granite island, glazed cream cabinetry, twin chandeliers",
    alt: "Large traditional kitchen with a granite-topped island, glazed cream raised-panel cabinets, a tile hood surround and two chandeliers.",
    category: "Kitchens",
  },
  {
    src: "/projects/p03.jpg",
    caption: "Maple raised-panel cabinets and marble counters",
    alt: "L-shaped kitchen with warm maple raised-panel cabinetry, white marble countertops, dark mosaic tile backsplash and a stainless dishwasher.",
    category: "Kitchens",
  },
  {
    src: "/projects/p01.jpg",
    caption: "Marble counter, glass mosaic backsplash, undermount sink",
    alt: "Kitchen sink run with a white marble countertop, dark linear glass mosaic backsplash and a window above the sink.",
    category: "Kitchens",
  },
  {
    src: "/projects/p08.jpg",
    caption: "Double vessel sinks, freestanding tub, glass shower",
    alt: "Bright white primary bathroom with two vessel sinks on a quartz vanity, a freestanding soaking tub and a glass shower enclosure.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p14.jpg",
    caption: "Frameless glass shower with a granite tub ledge",
    alt: "Bathroom with a frameless glass shower enclosure, white square wall tile, a granite tub ledge and a dark accent wall.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p17.jpg",
    caption: "Granite vanity with glass vessel sinks and a garden tub",
    alt: "Bathroom with a granite vanity top, dark glass vessel sinks, an oil-rubbed bronze faucet and a garden tub beneath plantation shutters.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p15.jpg",
    caption: "Corner soaking tub beside a glass shower",
    alt: "Bathroom with a corner drop-in soaking tub, granite vanity top, large wood-framed mirror and plantation shutters beside a glass shower.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p05.jpg",
    caption: "Makeup vanity nook under an arched window",
    alt: "Bathroom vanity nook with a marble-topped makeup table, plantation shutters, an arched transom window and tall dark cabinetry.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p19.jpg",
    caption: "Marble-look vanity top with a tall linen cabinet",
    alt: "Bathroom vanity with a marble-look countertop, framed mirror, brushed nickel faucet and a floor-to-ceiling dark gray linen cabinet.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p04.jpg",
    caption: "Gray wood-look tile wainscot",
    alt: "Bathroom corner with gray wood-look tile wainscot, painted upper walls, a towel bar with towels and a white toilet.",
    category: "Bathrooms",
  },
  {
    src: "/projects/p20.jpg",
    caption: "Entry foyer with wainscoting and plank tile",
    alt: "Entry foyer with gray painted wainscoting, wood-look plank tile flooring and a stained wood front door with a leaded glass sidelight.",
    category: "Interiors",
  },
  {
    src: "/projects/p21.jpg",
    caption: "Built-in cabinet run with a black counter",
    alt: "Long built-in run of white shaker base cabinets with a black countertop against a gray wall over wood-look plank tile flooring.",
    category: "Interiors",
  },
  {
    src: "/projects/p07.jpg",
    caption: "Before — the kitchen as we found it",
    alt: "Kitchen before remodeling, with dated white raised-panel cabinets, dark countertops and a small breakfast bar.",
    category: "In Progress",
  },
  {
    src: "/projects/p11.jpg",
    caption: "Before — dropped soffit and dated cabinetry",
    alt: "Kitchen before remodeling, with white raised-panel cabinets, black countertops, a range hood and a dropped ceiling light box.",
    category: "In Progress",
  },
  {
    src: "/projects/p09.jpg",
    caption: "Bathroom stripped to studs and block",
    alt: "Bathroom mid-demolition showing exposed plywood sheathing, a concrete block wall, stripped drywall and rough plumbing on the floor.",
    category: "In Progress",
  },
  {
    src: "/projects/p10.jpg",
    caption: "Vanity wall opened up, supply lines exposed",
    alt: "Bathroom wall during demolition with the vanity removed, exposed supply lines, patched drywall and two dated light bars still mounted.",
    category: "In Progress",
  },
  {
    src: "/projects/p12.jpg",
    caption: "Wall taken back to block below the window",
    alt: "Bathroom during demolition with drywall removed to concrete block and framing beneath a window fitted with white plantation shutters.",
    category: "In Progress",
  },
];

export const heroProject = projects[0];
