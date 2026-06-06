import type { CellCategory, CellItem, ModelKind } from "./cells";
import { L } from "./localized";

type PlaceholderConfig = {
  id: string;
  name: LocalizedPair;
  type: LocalizedPair;
  category: CellCategory;
  comparison: string;
  accent: string;
  accentSoft: string;
  color: string;
  modelKind?: ModelKind;
  motif: string;
  occurrenceTitle: LocalizedPair;
  occurrenceBody: LocalizedPair;
};

type LocalizedPair = { en: string; zh: string };

function placeholderOrganelles(noteEn: string, noteZh: string): CellItem["organelles"] {
  return [
    {
      id: "nucleus",
      name: L("Nucleus", "细胞核"),
      subtitle: L("Genetic control center", "遗传信息中心"),
      color: "#7047a8",
      attributes: [
        { label: L("Status", "状态"), value: L("Placeholder model", "占位模型待补充") },
        { label: L("Source", "来源"), value: L("Pending GLB", "待添加 GLB") },
      ],
      note: L(noteEn, noteZh),
      fact: L("Add a GLB under public/models/ to replace this preview.", "在 public/models/ 添加模型后即可替换此预览。"),
    },
    {
      id: "membrane",
      name: L("Cell Membrane", "细胞膜"),
      subtitle: L("Boundary layer", "边界结构"),
      color: "#62bdd2",
      attributes: [
        { label: L("Role", "功能"), value: L("Selective barrier", "选择性屏障") },
      ],
      note: L("Procedural geometry is used until a curated specimen is linked.", "在接入精选标本前，暂用程序化几何体展示。"),
      fact: L("Medical students can compare this cell with active specimens.", "可与已启用标本进行结构对比学习。"),
    },
  ];
}

function makePlaceholder(config: PlaceholderConfig): CellItem {
  return {
    id: config.id,
    name: config.name,
    type: config.type,
    category: config.category,
    status: "placeholder",
    accent: config.accent,
    accentSoft: config.accentSoft,
    color: config.color,
    modelKind: config.modelKind ?? "generic",
    defaultOrganelle: "nucleus",
    comparison: config.comparison,
    occurrence: {
      title: config.occurrenceTitle,
      body: config.occurrenceBody,
      motif: config.motif,
    },
    microscope: [
      { label: L("Light Microscope", "光学显微镜"), tone: "#d9c4e8", pattern: "placeholder-light" },
      { label: L("Stained Selection", "染色样本"), tone: "#c77da8", pattern: "placeholder-stain" },
      { label: L("Electron Microscope", "电子显微镜"), tone: "#8e8e94", pattern: "electron" },
    ],
    organelles: placeholderOrganelles(
      `${config.name.en} is reserved for a future high-fidelity GLB specimen.`,
      `${config.name.zh} 为预留标本位，等待接入高精度 GLB 模型。`,
    ),
  };
}

export const placeholderCells: CellItem[] = [
  makePlaceholder({
    id: "redBlood",
    name: L("Red Blood Cell", "红细胞"),
    type: L("Erythrocyte", "红细胞"),
    category: "immune",
    comparison: "whiteBlood",
    accent: "#c94f5d",
    accentSoft: "#f8e0e3",
    color: "#e0707a",
    motif: "blood",
    occurrenceTitle: L("Blood circulation", "血液循环"),
    occurrenceBody: L("Carries oxygen via hemoglobin; lacks a nucleus in mature mammals.", "通过血红蛋白运输氧气；成熟哺乳动物红细胞无细胞核。"),
  }),
  makePlaceholder({
    id: "stem",
    name: L("Stem Cell", "干细胞"),
    type: L("Pluripotent Cell", "多能细胞"),
    category: "eukaryotic",
    comparison: "animal",
    accent: "#6f8fd1",
    accentSoft: "#e5ecfa",
    color: "#8aa8e8",
    motif: "animal",
    occurrenceTitle: L("Bone marrow, embryo", "骨髓、胚胎组织"),
    occurrenceBody: L("Can differentiate into multiple specialized cell lineages.", "可分化为多种特化细胞谱系。"),
  }),
  makePlaceholder({
    id: "hepatocyte",
    name: L("Hepatocyte", "肝细胞"),
    type: L("Liver Cell", "肝脏细胞"),
    category: "tissue",
    comparison: "epithelial",
    accent: "#9a6f42",
    accentSoft: "#f2e5d4",
    color: "#b8895c",
    motif: "surface",
    occurrenceTitle: L("Liver lobules", "肝小叶"),
    occurrenceBody: L("Performs detoxification, metabolism, and bile-related functions.", "参与解毒、代谢与胆汁相关功能。"),
  }),
  makePlaceholder({
    id: "betaCell",
    name: L("Pancreatic Beta Cell", "胰岛 β 细胞"),
    type: L("Endocrine Cell", "内分泌细胞"),
    category: "tissue",
    comparison: "epithelial",
    accent: "#c27a8d",
    accentSoft: "#f6e3ea",
    color: "#d997a8",
    motif: "surface",
    occurrenceTitle: L("Islets of Langerhans", "胰岛"),
    occurrenceBody: L("Secretes insulin to regulate blood glucose.", "分泌胰岛素以调节血糖。"),
  }),
  makePlaceholder({
    id: "cancer",
    name: L("Cancer Cell", "癌细胞"),
    type: L("Transformed Cell", "转化细胞"),
    category: "eukaryotic",
    comparison: "animal",
    accent: "#8f4f7a",
    accentSoft: "#edd9e8",
    color: "#a85f8f",
    motif: "animal",
    occurrenceTitle: L("Tumor microenvironment", "肿瘤微环境"),
    occurrenceBody: L("Useful for contrasting uncontrolled growth with normal cell cycle control.", "可用于对比不受控增殖与正常细胞周期调控。"),
  }),
  makePlaceholder({
    id: "fungus",
    name: L("Fungal Cell", "真菌细胞"),
    type: L("Fungal Cell", "真菌细胞"),
    category: "microbial",
    comparison: "bacteria",
    accent: "#7f9a4a",
    accentSoft: "#e8efd4",
    color: "#96ad62",
    motif: "microbe",
    occurrenceTitle: L("Soil, decaying matter", "土壤与腐殖质"),
    occurrenceBody: L("Eukaryotic microbes with cell wall and membrane-bound organelles.", "具细胞壁与膜包细胞器的真核微生物。"),
  }),
  makePlaceholder({
    id: "algae",
    name: L("Algae Cell", "藻类细胞"),
    type: L("Photosynthetic Cell", "光合细胞"),
    category: "plant",
    comparison: "plant",
    accent: "#3f9a8a",
    accentSoft: "#d9f0ec",
    color: "#52b5a3",
    motif: "leaf",
    occurrenceTitle: L("Fresh and marine water", "淡水与海水"),
    occurrenceBody: L("Often contains chloroplast-like plastids for photosynthesis.", "常含类叶绿体细胞器以进行光合作用。"),
  }),
  makePlaceholder({
    id: "sperm",
    name: L("Sperm Cell", "精子细胞"),
    type: L("Gamete", "配子"),
    category: "eukaryotic",
    comparison: "animal",
    accent: "#5f8ea8",
    accentSoft: "#dceaf2",
    color: "#78a5be",
    motif: "animal",
    occurrenceTitle: L("Male reproductive tract", "男性生殖道"),
    occurrenceBody: L("Highly specialized for motility and delivering genetic material.", "高度特化以运动并递送遗传物质。"),
  }),
];
