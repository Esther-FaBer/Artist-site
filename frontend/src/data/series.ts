export interface SeriesInfo {
  slug: string;
  name: string;
}

export const SERIES: SeriesInfo[] = [
  { slug: "heroines-tree", name: "Heroines Tree" },
  { slug: "superstitions", name: "Superstitions" },
  { slug: "mynotauresses", name: "Mynotauresses" },
  { slug: "pytis-hard-choice", name: "Pytis Hard Choice" },
  { slug: "rosa-mystica", name: "Rosa Mystica" },
  { slug: "tricksters-tree", name: "Tricksters Tree" },
  { slug: "shadow-tree", name: "Shadow Tree" },
];

export const pathFor = (series: SeriesInfo) => `/${series.slug}`;
