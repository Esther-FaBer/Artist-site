export const SERIES_SEED = [
  { slug: "heroines-tree", name: "Heroines Tree" },
  { slug: "superstitions", name: "Superstitions" },
  { slug: "mynotauresses", name: "Mynotauresses" },
  { slug: "pytis-hard-choice", name: "Pytis Hard Choice" },
  { slug: "rosa-mystica", name: "Rosa Mystica" },
  { slug: "tricksters-tree", name: "Tricksters Tree" },
  { slug: "shadow-tree", name: "Shadow Tree" },
] as const;

export type SeriesSlug = (typeof SERIES_SEED)[number]["slug"];

export interface ArtworkSeed {
  title: string;
  slug: string;
  year: number | null;
  imageUrl: string | null;
  dimensions: string | null;
  medium: string | null;
  description: string | null;
  series: SeriesSlug | null;
  isSet?: boolean;
}

const CLOUD = "https://res.cloudinary.com/h2hospdg/image/upload";

const TRICKSTERS_MEDIUM =
  "Etching, Aquatint & Drypoint on Canson Edition paper 250 gsm. No bleed. Edition of 20.";
const SHADOW_MEDIUM =
  "Etching, Aquatint & Drypoint on Somerset paper 300 gsm. No bleed. Edition of 20.";
const ROSA_MEDIUM =
  "Etching and drypoint on Canson Edition paper. Edition of 20. Signed in pencil recto, titled and dated in pencil verso.";
const FLAT_MEDIUM =
  "Etching with aquatint on paper. Edition of 20. Signed in pencil.";
const SUPERSTITIONS_MEDIUM = "Etching & Aquatint. No bleed. Edition of 10.";
const HEROINES_MEDIUM =
  "Etching, aquatint and drypoint on Arches BFK Rives paper";
const SET_NOTE = "Available as individual prints or the whole series as a set.";

const tt = (roman: string) =>
  `Tricksters_Tree_${roman.toUpperCase()}__Maite_Cascon__Etching_Aquatint_Drypoint.jpg`;

const tricksters = (
  roman: string,
  n: number,
  version: string,
): ArtworkSeed => ({
  title: `Tricksters Tree ${n}`,
  slug: `tricksters-tree-${roman}`,
  year: 2021,
  imageUrl: `${CLOUD}/${version}/${tt(roman)}`, // check this line
  dimensions: "Image size: 49 x 46 cm",
  medium: TRICKSTERS_MEDIUM,
  description: null,
  series: "tricksters-tree",
});

const shadow = (roman: string, file: string | null): ArtworkSeed => ({
  title: `Shadow Tree ${roman.toUpperCase()}`,
  slug: `shadow-tree-${roman}`,
  year: 2017,
  imageUrl: file ? `${CLOUD}/${file}` : null,
  dimensions: "Image size: 50 x 40 cm",
  medium: SHADOW_MEDIUM,
  description: null,
  series: "shadow-tree",
});

export const ARTWORKS: ArtworkSeed[] = [
  // ── Heroines Tree ─────────────────────────────────────────────
  {
    title: "Heroines Tree (Complete Tree)",
    slug: "heroines-tree-0",
    year: 2026,
    imageUrl: null,
    dimensions: "Image size: 181 x 202 cm ", // check with M
    medium: HEROINES_MEDIUM,
    description: SET_NOTE,
    series: "heroines-tree",
    isSet: true,
  },

  // ── Superstitions ─────────────────────────────────────────────
  {
    title: "Rosemary Branches",
    slug: "rosemary-branches",
    year: 2023,
    imageUrl: `${CLOUD}/v1796506644/Rosemary_Branches_Maite_Cascon.jpg`,
    dimensions: "Image size: 74.5 x 53.5 cm",
    medium: SUPERSTITIONS_MEDIUM,
    description: null,
    series: "superstitions",
  },
  {
    title: "Sunken Shamrock",
    slug: "sunken-shamrock",
    year: 2024,
    imageUrl: `${CLOUD}/v1796506640/Maite_Cascon_Sunken_Shamrock_Etching_Aquatint_74.5_x_53.5_cm.jpg`,
    dimensions: "Image size: 74.5 x 53.5 cm",
    medium: SUPERSTITIONS_MEDIUM,
    description: null,
    series: "superstitions",
  },
  {
    title: "Coleus Insomnia",
    slug: "coleus-insomnia",
    year: 2023,
    imageUrl: `${CLOUD}/v1796506626/Coleus_Insomnia_Maite_Cascon.jpg`,
    dimensions: "Image size: 74.5 x 53.5 cm",
    medium: SUPERSTITIONS_MEDIUM,
    description: null,
    series: "superstitions",
  },

  // ── Mynotauresses ─────────────────────────────────────────────
  {
    title: "A Way of Flying",
    slug: "a-way-of-flying",
    year: 2024,
    imageUrl: `${CLOUD}/v1797631225/A_way_of_Flying.jpg`,
    dimensions: "39 x 29 cm",
    medium: FLAT_MEDIUM,
    description: null,
    series: "mynotauresses",
  },
  {
    title: "She Found Them",
    slug: "she-found-them",
    year: 2024,
    imageUrl: `${CLOUD}/v1797108677/She_found_Them.jpg`,
    dimensions: "39 x 29 cm",
    medium: FLAT_MEDIUM,
    description: null,
    series: "mynotauresses",
  },
  {
    title: "Sleeping Under the Evergreen Oak",
    slug: "sleeping-under-the-evergreen-oak",
    year: 2024,
    imageUrl: `${CLOUD}/v1797108718/Sleeping_Under_the_Evergreen_Oak.jpg`,
    dimensions: "39 x 29 cm",
    medium: FLAT_MEDIUM,
    description: null,
    series: "mynotauresses",
  },
  {
    title: "Strange Devotion (Devoción Extraña)", // TODO: check with Maite if this is part of this series
    slug: "strange-devotion",
    year: 2024,
    imageUrl: `${CLOUD}/v1797108697/Strange_Devotion.jpg`,
    dimensions: "39 x 29 cm",
    medium: FLAT_MEDIUM,
    description: null,
    series: "mynotauresses",
  },
  {
    title: "The Shielders",
    slug: "the-shielders",
    year: 2024,
    imageUrl: `${CLOUD}/v1797108707/The_Shielders__Maite_Cascon_copia.jpg`,
    dimensions: "39 x 29 cm",
    medium: FLAT_MEDIUM,
    description: null,
    series: "mynotauresses",
  },

  // Mynotauresses?
  {
    title: "Requiem Party",
    slug: "requiem-party",
    year: 2023,
    imageUrl: null,
    dimensions: "Paper size: 53.5 x 40 cm",
    medium:
      "Etching with aquatint on paper. Signed and titled in pencil. Numbered from the edition of 20.",
    description: null,
    series: "superstitions",
  },

  // ── Pytis Hard Choice ─────────────────────────────────────────
  // coming soon!

  // ── Rosa Mystica ──────────────────────────────────────────────
  {
    title: "Rosa Mystica (Set of 4)",
    slug: "rosa-mystica-0",
    year: 2021,
    imageUrl: `${CLOUD}/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg`, // TODO: image of all 4 together ?
    dimensions: null,
    medium: ROSA_MEDIUM,
    description: SET_NOTE,
    series: "rosa-mystica",
    isSet: true,
  },
  {
    title: "Rosa Mystica I",
    slug: "rosa-mystica-1",
    year: 2021,
    imageUrl: `${CLOUD}/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg`,
    dimensions: "50 x 40 cm",
    medium:
      "Etching and drypoint on Canson Edition paper. Edition of 20. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)",
    description: null,
    series: "rosa-mystica",
  },
  {
    title: "Rosa Mystica II",
    slug: "rosa-mystica-2",
    year: 2021,
    imageUrl: `${CLOUD}/v1796506579/Rosa_Mystica_II__Maite_Cascon.jpg`,
    dimensions: "50 x 40 cm",
    medium:
      "Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)",
    description: null,
    series: "rosa-mystica",
  },
  {
    title: "Rosa Mystica III",
    slug: "rosa-mystica-3",
    year: 2021,
    imageUrl: `${CLOUD}/v1796506590/Rosa_Mystica_III_Maite_Cascon.jpg`,
    dimensions: "50 x 40 cm",
    medium:
      "Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)",
    description: null,
    series: "rosa-mystica",
  },
  {
    title: "Rosa Mystica IV",
    slug: "rosa-mystica-4",
    year: 2021,
    imageUrl: `${CLOUD}/v1796506590/Rosa_Mystica_IV__Maite_Cascon.jpg`,
    dimensions: "50 x 40 cm",
    medium:
      "Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)",
    description: null,
    series: "rosa-mystica",
  },

  // ── Tricksters Tree ───────────────────────────────────────────
  {
    title: "Tricksters Tree (Complete Tree)",
    slug: "tricksters-tree-0",
    year: 2021,
    imageUrl: `${CLOUD}/v1796772828/Trickster_Tree_0.png`,
    dimensions: null, // TODO: total dimensions of the complete tree
    medium: TRICKSTERS_MEDIUM,
    description: SET_NOTE,
    series: "tricksters-tree",
    isSet: true,
  },
  tricksters("i", 1, "v1796506696"),
  tricksters("ii", 2, "v1796506711"),
  tricksters("iii", 3, "v1796506692"),
  tricksters("iv", 4, "v1796506701"),
  tricksters("v", 5, "v1796506706"),
  tricksters("vi", 6, "v1796506711"),
  tricksters("vii", 7, "v1796506722"),
  tricksters("viii", 8, "v1796506719"),
  tricksters("ix", 9, "v1796506696"),
  tricksters("x", 10, "v1796506720"),
  tricksters("xi", 11, "v1796506729"),
  tricksters("xii", 12, "v1796506728"),

  // ── Shadow Tree ───────────────────────────────────────────────
  {
    title: "Shadow Tree (Complete Tree)",
    slug: "shadow-tree-0",
    year: 2017,
    imageUrl: "${CLOUD}/v1797632825/Shadow_tree_0.png",
    dimensions: "150 x 200 cm",
    medium: SHADOW_MEDIUM,
    description: SET_NOTE,
    series: "shadow-tree",
    isSet: true,
  },
  shadow("i", "v1797632809"),
  shadow("ii", "v1797632818"),
  shadow("iii", "v1797632811"),
  shadow("iv", "v1797632808"),
  shadow("v", "v1797632816"),
  shadow("vi", "v1797632812"),
  shadow("vii", "v1797632815"),
  shadow("viii", "v1797632821"),
  shadow("ix", "v1797632813"),
  shadow("x", "v1797632820"),
  shadow("xi", "v1797632814"),
  shadow("xii", "v1797632819"),
  shadow("xiii", "v1797632822"),
  shadow("xiv", "v1797632823"),
  shadow("xv", "v1797632810"),
];

export function thumbnailFor(imageUrl: string | null): string | null {
  return imageUrl
    ? imageUrl.replace("/upload/", "/upload/w_600,c_limit/")
    : null;
}
