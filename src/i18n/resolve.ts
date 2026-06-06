import type { Locale, LocalizedString } from "./types";
import { t } from "./types";
import type { CellItem, OrganelleItem } from "../data/cells";

export type ResolvedOrganelle = {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  attributes: Array<{ label: string; value: string }>;
  note: string;
  fact: string;
};

export type ResolvedCell = Omit<
  CellItem,
  "name" | "type" | "organelles" | "occurrence" | "microscope"
> & {
  name: string;
  type: string;
  organelles: ResolvedOrganelle[];
  occurrence: { title: string; body: string; motif: string };
  microscope: Array<{ label: string; tone: string; pattern: string }>;
};

function resolveOrganelle(item: OrganelleItem, locale: Locale): ResolvedOrganelle {
  return {
    id: item.id,
    name: t(item.name, locale),
    subtitle: t(item.subtitle, locale),
    color: item.color,
    attributes: item.attributes.map((attr) => ({
      label: t(attr.label, locale),
      value: t(attr.value, locale),
    })),
    note: t(item.note, locale),
    fact: t(item.fact, locale),
  };
}

export function resolveCell(cell: CellItem, locale: Locale): ResolvedCell {
  return {
    ...cell,
    name: t(cell.name, locale),
    type: t(cell.type, locale),
    organelles: cell.organelles.map((item) => resolveOrganelle(item, locale)),
    occurrence: {
      title: t(cell.occurrence.title, locale),
      body: t(cell.occurrence.body, locale),
      motif: cell.occurrence.motif,
    },
    microscope: cell.microscope.map((item) => ({
      label: t(item.label, locale),
      tone: item.tone,
      pattern: item.pattern,
    })),
  };
}

export function buildTutorPrompts(
  cell: ResolvedCell,
  organelle: ResolvedOrganelle,
  locale: Locale,
): string[] {
  if (locale === "zh") {
    return [
      `解释 ${organelle.name} 如何帮助 ${cell.name} 维持生命活动。`,
      `考考我：${cell.name} 与对比标本在结构上有何不同。`,
      `引导我在 3D 模型中定位 ${organelle.name}。`,
    ];
  }
  return [
    `Explain how ${organelle.name} helps a ${cell.name} stay alive.`,
    `Quiz me on the visual differences between ${cell.name} and the comparison specimen.`,
    `Guide me through finding ${organelle.name} inside the 3D model.`,
  ];
}
