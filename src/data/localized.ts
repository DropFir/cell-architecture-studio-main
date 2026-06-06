import type { LocalizedString } from "../i18n/types";

export const L = (en: string, zh: string): LocalizedString => ({ en, zh });

export const microscopePresets = {
  light: L("Light Microscope", "光学显微镜"),
  stain: L("Stained Selection", "染色样本"),
  electron: L("Electron Microscope", "电子显微镜"),
} as const;
