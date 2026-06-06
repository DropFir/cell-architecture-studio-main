import type { LocalizedString } from "../i18n/types";
import { activeCells } from "./active-cells";
import { placeholderCells } from "./placeholders";

export type ModelKind =
  | "plant"
  | "whiteBlood"
  | "neuron"
  | "epithelial"
  | "bacteria"
  | "animal"
  | "muscle"
  | "generic";

export type CellCategory =
  | "eukaryotic"
  | "plant"
  | "microbial"
  | "immune"
  | "neural"
  | "tissue";

export type CellStatus = "active" | "placeholder";

export type ViewMode = "mesh" | "focus";

export type OrganelleItem = {
  id: string;
  name: LocalizedString;
  subtitle: LocalizedString;
  color: string;
  attributes: Array<{
    label: LocalizedString;
    value: LocalizedString;
  }>;
  note: LocalizedString;
  fact: LocalizedString;
};

export type CellModelAsset = {
  url: string;
  previewUrl: string;
  sourceLabel: string;
  sourceUrl: string;
  scale: number;
  rotation?: [number, number, number];
  position?: [number, number, number];
  exposure?: number;
  materialMode?: "studio" | "native";
};

export type CellRenderImage = {
  url: string;
  aspect: "square" | "wide" | "landscape";
};

export type CellItem = {
  id: string;
  name: LocalizedString;
  type: LocalizedString;
  category: CellCategory;
  status: CellStatus;
  accent: string;
  accentSoft: string;
  color: string;
  modelKind: ModelKind;
  defaultOrganelle: string;
  comparison: string;
  modelAsset?: CellModelAsset;
  renderImage?: CellRenderImage;
  occurrence: {
    title: LocalizedString;
    body: LocalizedString;
    motif: string;
  };
  microscope: Array<{
    label: LocalizedString;
    tone: string;
    pattern: string;
  }>;
  organelles: OrganelleItem[];
};

export const categoryOrder: CellCategory[] = [
  "eukaryotic",
  "plant",
  "microbial",
  "immune",
  "neural",
  "tissue",
];

export const cells: CellItem[] = [...activeCells, ...placeholderCells];

export function getCellsByCategory() {
  return categoryOrder.map((category) => ({
    category,
    cells: cells.filter((cell) => cell.category === category),
  }));
}

export function getCellById(id: string) {
  return cells.find((cell) => cell.id === id) ?? cells[0];
}
