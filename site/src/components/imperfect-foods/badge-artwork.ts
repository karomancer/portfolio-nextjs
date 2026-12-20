import { IMPERFECT_ASSETS } from "./assets";

/**
 * Where every loose piece of artwork sits on the 1920 x 953 stage, and how far
 * it spins as it pops in. Numbers are stage pixels; the stage scales as a unit.
 */
export type Piece = {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  spin?: number;
  flip?: boolean;
};

export type Badge = {
  key: string;
  label: string;
  badgeColor: string;
  background: string;
  circle: string;
  title: string;
  subtitle: string;
  body: string;
  product: {
    alt: string;
    x: number;
    y: number;
    w: number;
    h: number;
    startScale: number;
  };
  pieces: Piece[];
};

const decor = (file: string) => `${IMPERFECT_ASSETS}/badges/decor/${file}`;
const square = (
  file: string,
  x: number,
  y: number,
  size: number,
  rotate = 0,
  spin = 15
): Piece => ({ src: decor(file), x, y, w: size, h: size, rotate, spin });

export const BADGES: Badge[] = [
  {
    key: "rescued",
    label: "Made with rescued ingredients",
    badgeColor: "#ef4349",
    background: "#d8c0e0",
    circle: "#e5cfed",
    title: "Made with rescued ingredients",
    subtitle: "snacks with a twist!",
    body: "Sometimes ingredients are suddenly left stranded. And since nothing is more sad than a rainbow sprinkle all dressed up with nowhere to go, we swooped in and scooped them up for our Yogurt Covered Pretzels!",
    product: { alt: "Bag of yogurt covered pretzels with sprinkles", x: 1152, y: 86, w: 535, h: 760, startScale: 1.11 },
    pieces: [
      square("flower-green.svg", 154, -124, 273),
      square("flower-purple.svg", 403, -6, 109, 0, -25),
      square("sprinkles-2.svg", 346, 84, 109, 180),
      square("sprinkles-2.svg", 356, 10, 109),
      { src: decor("pretzel.webp"), x: 307, y: 642, w: 374, h: 381, spin: 15 },
      square("flower-green.svg", 979, 636, 88),
      square("flower-pink.svg", 902, 805, 66),
      square("sprinkles-1.svg", 960, 728, 109),
      square("sprinkles-2.svg", 1018, 784, 109, 273),
      square("flower-pink.svg", 1459, 868, 191),
    ],
  },
  {
    key: "upcycled",
    label: "Made with upcycled ingredients",
    badgeColor: "#338f8d",
    background: "#c6e8eb",
    circle: "#dbf3f5",
    title: "Made with upcycled ingredients",
    subtitle: "you butter believe it!",
    body: "Upcycled ingredients are by-products that normally go to waste but have been given their own chance to shine. Our Pancake & Waffle Mix is a tasty example. They're made with okara flour, a nutritious ingredient left over from making soymilk.",
    product: { alt: "Bag of buttermilk pancake mix", x: 1196, y: 71, w: 508, h: 745, startScale: 1.11 },
    pieces: [
      { src: decor("pitcher.webp"), x: 70, y: 0, w: 300, h: 380, spin: 15 },
      { src: decor("pancakes.webp"), x: 320, y: 673, w: 450, h: 278, spin: 15 },
      square("dots.webp", 1037, 642, 273),
      square("dots.webp", 1248, 718, 273, 63),
    ],
  },
  {
    key: "ugly",
    label: "Made with ugly produce",
    badgeColor: "#607a23",
    background: "#ffcbdc",
    circle: "#ffdae6",
    title: "Made with ugly produce",
    subtitle: "but tastes grape!",
    body: "Cosmetic quirks can make it much harder for growers to sell their produce. That's why the best solution for some of our more unsightly items is to turn them into something else. Like turning ugly grapefruits into Imperfect Grapefruit Juice!",
    product: { alt: "Bottle of grapefruit juice", x: 1164, y: 100, w: 266, h: 793, startScale: 1.11 },
    pieces: [
      { src: decor("flora-top.webp"), x: 90, y: 0, w: 550, h: 203, spin: 15 },
      { src: decor("flora-bottom.webp"), x: 1240, y: 503, w: 370, h: 448, spin: 15 },
      square("pink-flourish.svg", 1306, 115, 328, 73),
      { ...square("grapefruit.svg", 403, 675, 328), flip: true },
    ],
  },
  {
    key: "cosmetic",
    label: "Cosmetic imperfection",
    badgeColor: "#951e5d",
    background: "#f6a685",
    circle: "#fabda4",
    title: "Cosmetic imperfection",
    subtitle: "sounds nuts!",
    body: "The smallest blemish can mean a nut gets picked from the bunch and kicked to the curb. Like our Cashew Halves & Pieces that were broken during processing. But who can tell the difference between a half and whole when you've got a mouth full of them?",
    product: { alt: "Bag of cashew halves and pieces", x: 1178, y: -26, w: 594, h: 869, startScale: 1 },
    pieces: [
      { src: decor("flourish-top.webp"), x: 0, y: 0, w: 350, h: 313, spin: 15 },
      { src: decor("flourish-bottom.webp"), x: 1340, y: 849, w: 260, h: 102, spin: 15 },
      square("leaf.webp", 346, -53, 219, 156),
      { src: decor("leaf.webp"), x: 499, y: 677, w: 219, h: 437, rotate: 88, spin: 15 },
      square("cashew-outline.svg", 403, 816, 164),
      square("cashew-plain.svg", 442, 62, 131, 77),
      square("cashew-smiley.svg", 576, 751, 219, 180),
      square("speck-1.svg", 442, 931, 27),
      { src: decor("cashews.webp"), x: 980, y: 643, w: 300, h: 308, spin: 15 },
    ],
  },
  {
    key: "weight",
    label: "Size or weight imperfection",
    badgeColor: "#00736e",
    background: "#f7d46d",
    circle: "#ffde7c",
    title: "Size or weight imperfection",
    subtitle: "but endless pastabilities",
    body: 'Pasta machines take a few minutes to warm up. So the first few batches of pasta might come out an angel hair too short or a tagliatelli too long. While supermarkets deem these irregular shapes "unfit" for shelves, we deem them "artisanal."',
    product: { alt: "Bag of organic penne", x: 1152, y: 57, w: 535, h: 886, startScale: 1 },
    pieces: [
      { src: decor("twigs.webp"), x: 0, y: 0, w: 580, h: 213, spin: 15 },
      square("penne.svg", 979, 631, 273, 85),
      square("penne.svg", 806, 642, 273, 33),
      square("penne.svg", 595, 642, 273, 237),
    ],
  },
  {
    key: "leftover",
    label: "Contains leftover ends and pieces",
    badgeColor: "#dd078c",
    background: "#cbb1a6",
    circle: "#dac2b7",
    title: "Leftover ends and pieces",
    subtitle: "but with chocolate",
    body: "Some of our snacks are made almost entirely with tasty leftovers from elsewhere in the food system. Like our Salty & Sweet Odds & Ends Bark! It's the delicious masterpiece that happened when we found a home for leftover cookies and chips in a hunk of chocolate.",
    product: { alt: "Bag of salty and sweet odds and ends bark", x: 1126, y: -32, w: 690, h: 863, startScale: 0.91 },
    pieces: [
      { src: decor("pretzel-cookie.webp"), x: 0, y: 0, w: 470, h: 293, spin: 15 },
      { src: decor("bark.webp"), x: 280, y: 683, w: 640, h: 268, spin: 15 },
    ],
  },
];
