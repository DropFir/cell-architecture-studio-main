import {
  ArrowRight,
  BookOpen,
  Box,
  Brain,
  Camera,
  ChevronDown,
  CircleDot,
  Gauge,
  EyeOff,
  Grid3X3,
  Heart,
  Info,
  Leaf,
  MessageCircle,
  Library,
  Microscope,
  Plus,
  RotateCcw,
  Settings,
  Sparkles,
  Star,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CellScene } from "./components/CellScene";
import { useI18n } from "./i18n/context";
import { buildTutorPrompts, resolveCell, type ResolvedCell } from "./i18n/resolve";
import {
  cells,
  getCellById,
  getCellsByCategory,
  type CellItem,
  type ViewMode,
} from "./data/cells";

type ModeOption = {
  id: ViewMode;
  labelKey: "mesh" | "focus";
  Icon: LucideIcon;
};

const modeOptions: ModeOption[] = [
  { id: "mesh", labelKey: "mesh", Icon: Box },
  { id: "focus", labelKey: "focus", Icon: CircleDot },
];

const initialCell = getCellById("animal");

function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div className="lang-toggle" aria-label={t("language")}>
      <button
        type="button"
        className={locale === "zh" ? "is-active" : ""}
        onClick={() => setLocale("zh")}
      >
        中文
      </button>
      <button
        type="button"
        className={locale === "en" ? "is-active" : ""}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
    </div>
  );
}

function Header({ cell }: { cell: CellItem }) {
  const { t } = useI18n();
  return (
    <header className="topbar">
      <div className="brand-block">
        <div className="brand-orb" aria-hidden="true">
          <Sparkles size={26} />
        </div>
        <div>
          <h1>{t("brandTitle")}</h1>
          <p>{t("brandSubtitle")}</p>
        </div>
      </div>

      <nav className="top-nav" aria-label="Primary">
        <a href="#gallery">
          <Grid3X3 size={24} />
          <span>{t("navGallery")}</span>
        </a>
        <a href="#library">
          <Library size={24} />
          <span>{t("navLibrary")}</span>
        </a>
        <a href="#notebooks">
          <BookOpen size={24} />
          <span>{t("navNotebooks")}</span>
        </a>
        <a href="#settings">
          <Settings size={24} />
          <span>{t("navSettings")}</span>
        </a>
        <LanguageToggle />
        <button className="avatar-button" type="button" aria-label="User menu">
          <span className="avatar-core" style={{ background: cell.accentSoft }}>
            <span style={{ background: cell.accent }} />
          </span>
          <ChevronDown size={20} />
        </button>
      </nav>
    </header>
  );
}

function MiniCell({ cell }: { cell: CellItem }) {
  if (cell.renderImage?.url) {
    return (
      <span className="mini-cell has-preview" style={{ "--thumb": cell.accent } as CSSProperties}>
        <img src={cell.renderImage.url} alt="" aria-hidden="true" />
      </span>
    );
  }

  if (cell.modelAsset?.previewUrl) {
    return (
      <span className="mini-cell has-preview" style={{ "--thumb": cell.accent } as CSSProperties}>
        <img src={cell.modelAsset.previewUrl} alt="" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span className={`mini-cell mini-cell-${cell.modelKind}`} style={{ "--thumb": cell.accent } as CSSProperties}>
      <span />
      <i />
      <b />
    </span>
  );
}

type SidebarProps = {
  selectedCell: ResolvedCell;
  selectedRaw: CellItem;
  activeOrganelle: string;
  favorites: Set<string>;
  onSelectCell: (id: string) => void;
  onSelectOrganelle: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

function Sidebar({
  selectedCell,
  selectedRaw,
  activeOrganelle,
  favorites,
  onSelectCell,
  onSelectOrganelle,
  onToggleFavorite,
}: SidebarProps) {
  const { t, categoryLabel, locale } = useI18n();
  const grouped = useMemo(() => getCellsByCategory(), []);

  return (
    <aside className="left-rail" id="gallery">
      <section className="panel cell-type-panel">
        <div className="panel-heading">
          <span>
            <Leaf size={18} />
            {t("cellTypes")}
          </span>
          <ChevronDown size={18} />
        </div>

        <div className="cell-list">
          {grouped.map(({ category, cells: categoryCells }) => (
            <div className="cell-category-group" key={category}>
              <div className="cell-category-heading">{categoryLabel(category)}</div>
              {categoryCells.map((cell) => {
                const selected = selectedRaw.id === cell.id;
                const resolved = resolveCell(cell, locale);
                return (
                  <button
                    className={`cell-row ${selected ? "is-active" : ""} ${cell.status === "placeholder" ? "is-placeholder" : ""}`}
                    type="button"
                    key={cell.id}
                    onClick={() => onSelectCell(cell.id)}
                  >
                    <MiniCell cell={cell} />
                    <span className="cell-row-copy">
                      <strong>
                        {resolved.name}
                        {cell.status === "placeholder" && (
                          <em className="placeholder-badge">{t("placeholderBadge")}</em>
                        )}
                      </strong>
                      <span>{resolved.type}</span>
                    </span>
                    <span
                      className={`favorite-dot ${favorites.has(cell.id) ? "is-on" : ""}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleFavorite(cell.id);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${t("favorite")} ${resolved.name}`}
                    >
                      <Star size={18} fill="currentColor" />
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <section className="panel organelle-panel">
        <div className="panel-heading">
          <span>
            <Sparkles size={16} />
            {t("organelles")}
          </span>
          <ChevronDown size={18} />
        </div>

        <div className="organelle-list">
          {selectedCell.organelles.map((organelle) => (
            <button
              className={`organelle-row ${activeOrganelle === organelle.id ? "is-active" : ""}`}
              type="button"
              key={organelle.id}
              onClick={() => onSelectOrganelle(organelle.id)}
            >
              <span className="color-dot" style={{ background: organelle.color }} />
              <span>{organelle.name}</span>
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}

type StageProps = {
  cell: ResolvedCell;
  rawCell: CellItem;
  activeOrganelle: string;
  viewMode: ViewMode;
  crossSection: boolean;
  autoRotate: boolean;
  resetKey: number;
  onModeChange: (mode: ViewMode) => void;
  onCrossSectionChange: (value: boolean) => void;
  onAutoRotateChange: (value: boolean) => void;
  onReset: () => void;
  onToast: (message: string) => void;
};

function Stage({
  cell,
  rawCell,
  activeOrganelle,
  viewMode,
  crossSection,
  autoRotate,
  resetKey,
  onModeChange,
  onCrossSectionChange,
  onAutoRotateChange,
  onReset,
  onToast,
}: StageProps) {
  const { t } = useI18n();

  return (
    <main className="stage-column">
      <section className="stage-panel">
        <div className="stage-title">
          <div>
            <h2>{cell.name}</h2>
            <p>{cell.type}</p>
          </div>

          <div className="view-card">
            <span>{t("viewMode")}</span>
            <div className="mode-switcher">
              {modeOptions.map(({ id, labelKey, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={viewMode === id ? "is-active" : ""}
                  onClick={() => onModeChange(id)}
                  title={t(labelKey)}
                >
                  <Icon size={22} />
                </button>
              ))}
            </div>
            <label className="toggle-line">
              <span>{t("crossSection")}</span>
              <input
                type="checkbox"
                checked={crossSection}
                onChange={(event) => onCrossSectionChange(event.target.checked)}
              />
              <i />
            </label>
          </div>
        </div>

        <div className="canvas-wrap">
          <CellScene
            cell={rawCell}
            activeOrganelle={activeOrganelle}
            viewMode={viewMode}
            crossSection={crossSection}
            autoRotate={autoRotate}
            resetKey={resetKey}
          />
        </div>

        <div className="stage-toolbar">
          <button
            type="button"
            className={autoRotate ? "is-active" : ""}
            onClick={() => onAutoRotateChange(!autoRotate)}
          >
            <RotateCcw size={20} />
            {t("rotate")}
          </button>
          <button type="button" onClick={() => onModeChange("focus")}>
            <CircleDot size={20} />
            {t("isolate")}
          </button>
          <button type="button" onClick={() => onModeChange("focus")}>
            <EyeOff size={20} />
            {t("hideOthers")}
          </button>
          <button type="button" onClick={onReset}>
            <RotateCcw size={20} />
            {t("resetView")}
          </button>
        </div>

        <div className="export-toolbar">
          <button type="button" onClick={() => onToast(t("screenshotPlaceholder"))}>
            <Camera size={20} />
            {t("screenshot")}
          </button>
          <button type="button" onClick={() => onToast(t("glbPlaceholder"))}>
            <Box size={20} />
            {t("glbExport")}
          </button>
        </div>
      </section>
    </main>
  );
}

type RightPanelProps = {
  cell: ResolvedCell;
  rawCell: CellItem;
  activeOrganelle: string;
  favorites: Set<string>;
  mastery: number;
  viewedCellCount: number;
  viewedOrganelleCount: number;
  totalOrganelleCount: number;
  tutorPrompt: string;
  onToggleFavorite: (id: string) => void;
  onTutorPrompt: (prompt: string) => void;
};

function RightPanel({
  cell,
  rawCell,
  activeOrganelle,
  favorites,
  mastery,
  viewedCellCount,
  viewedOrganelleCount,
  totalOrganelleCount,
  tutorPrompt,
  onToggleFavorite,
  onTutorPrompt,
}: RightPanelProps) {
  const { t, locale } = useI18n();
  const organelle = cell.organelles.find((item) => item.id === activeOrganelle) ?? cell.organelles[0];
  const comparisonCell = resolveCell(getCellById(cell.comparison), locale);
  const tutorPrompts = buildTutorPrompts(cell, organelle, locale).map((prompt, index) => {
    if (index === 1) {
      return locale === "zh"
        ? `考考我：${cell.name} 与 ${comparisonCell.name} 在结构上有何不同。`
        : `Quiz me on the visual differences between ${cell.name} and ${comparisonCell.name}.`;
    }
    return prompt;
  });

  return (
    <aside className="right-rail">
      <section className="panel details-panel">
        <div className="panel-heading detail-heading">
          <span>{t("organelleDetails")}</span>
          <button type="button" onClick={() => onToggleFavorite(rawCell.id)} aria-label={t("favorite")}>
            <Heart size={22} fill={favorites.has(rawCell.id) ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="detail-hero">
          <span className="organelle-orb" style={{ background: organelle.color }} />
          <div>
            <h3>{organelle.name}</h3>
            <p>{organelle.subtitle}</p>
          </div>
        </div>

        <dl className="attribute-list">
          {organelle.attributes.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
          <div>
            <dt>{t("label")}</dt>
            <dd>
              <span className="mini-toggle is-on" />
              <span className="detail-dot" style={{ background: organelle.color }} />
            </dd>
          </div>
        </dl>
      </section>

      <section className="panel notes-panel">
        <div className="panel-heading">
          <span>{t("biologicalNotes")}</span>
        </div>
        <p>{organelle.note}</p>
        <div className="fun-fact">
          <span>
            {t("funFact")}: {organelle.fact}
          </span>
          <Sparkles size={18} />
        </div>
      </section>

      <section className="panel learning-panel">
        <div className="panel-heading">
          <span>
            <Brain size={17} />
            {t("aiTutor")}
          </span>
        </div>

        <div className="mastery-meter" style={{ "--progress": `${mastery}%` } as CSSProperties}>
          <div>
            <Gauge size={18} />
            <span>{t("mastery")}</span>
            <strong>{mastery}%</strong>
          </div>
          <i>
            <b />
          </i>
          <small>
            {viewedCellCount}/{cells.length} {t("cellsExplored")} · {viewedOrganelleCount}/{totalOrganelleCount}{" "}
            {t("organellesInspected")}
          </small>
        </div>

        <div className="lesson-focus">
          <span>
            <Target size={17} />
            {t("lessonFocus")}
          </span>
          <p>
            {locale === "zh" ? (
              <>
                定位 <strong>{organelle.name}</strong>，说明其功能，并与 {comparisonCell.name} 中的对应结构对比。
              </>
            ) : (
              <>
                Locate <strong>{organelle.name}</strong>, explain its role, then compare it with the matching structure in{" "}
                {comparisonCell.name}.
              </>
            )}
          </p>
        </div>

        <div className="tutor-prompt">
          <span>
            <MessageCircle size={17} />
            {t("promptStaged")}
          </span>
          <p>{tutorPrompt}</p>
        </div>

        <div className="prompt-list">
          {tutorPrompts.map((prompt) => (
            <button type="button" key={prompt} onClick={() => onTutorPrompt(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      </section>

      <section className="panel occurrence-panel">
        <div className="panel-heading">
          <span>{t("whereOccurs")}</span>
        </div>
        <div className={`occurrence-art occurrence-${cell.occurrence.motif}`}>
          <span />
          <i />
          <b />
        </div>
        <h4>{cell.occurrence.title}</h4>
        <p>{cell.occurrence.body}</p>
      </section>
    </aside>
  );
}

type BottomPanelsProps = {
  cell: ResolvedCell;
  rawCell: CellItem;
  onCompare: () => void;
  onToast: (message: string) => void;
};

function BottomPanels({ cell, rawCell, onCompare, onToast }: BottomPanelsProps) {
  const { t, locale } = useI18n();
  const comparedCell = resolveCell(getCellById(rawCell.comparison), locale);

  return (
    <section className="bottom-grid">
      <div className="panel microscope-panel">
        <div className="panel-heading">
          <span>
            {t("microscopeView")}
            <Info size={16} />
          </span>
        </div>
        <div className="micro-card-row">
          {cell.microscope.map((image) => (
            <button
              type="button"
              key={image.label}
              className={`micro-card pattern-${image.pattern}`}
              style={{ "--micro": image.tone } as CSSProperties}
              onClick={() => onToast(`${image.label}`)}
            >
              <span />
              <strong>{image.label}</strong>
            </button>
          ))}
          <button type="button" className="micro-card add-card" onClick={() => onToast(t("addImagePlaceholder"))}>
            <Plus size={28} />
            <strong>{t("addImage")}</strong>
          </button>
        </div>
      </div>

      <div className="panel compare-panel">
        <div className="panel-heading">
          <span>
            {t("compareCells")}
            <Info size={16} />
          </span>
        </div>
        <div className="compare-row">
          <div>
            <MiniCell cell={rawCell} />
            <span>
              <strong>{cell.name}</strong>
              <em>{t("youAreHere")}</em>
            </span>
          </div>
          <b>{t("vs")}</b>
          <div>
            <span>
              <strong>{comparedCell.name}</strong>
              <em>{comparedCell.type}</em>
            </span>
            <MiniCell cell={getCellById(rawCell.comparison)} />
          </div>
        </div>
        <button type="button" className="comparison-button" onClick={onCompare}>
          {t("openComparison")}
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
}

type ComparisonModalProps = {
  cell: ResolvedCell;
  rawCell: CellItem;
  open: boolean;
  onClose: () => void;
};

function ComparisonModal({ cell, rawCell, open, onClose }: ComparisonModalProps) {
  const { t, locale } = useI18n();
  const comparedRaw = getCellById(rawCell.comparison);
  const comparedCell = resolveCell(comparedRaw, locale);

  if (!open) {
    return null;
  }

  const currentOrganelle = cell.organelles.find((item) => item.id === rawCell.defaultOrganelle) ?? cell.organelles[0];
  const comparedOrganelle =
    comparedCell.organelles.find((item) => item.id === comparedRaw.defaultOrganelle) ?? comparedCell.organelles[0];

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label={t("comparisonView")}>
      <div className="comparison-modal">
        <button className="modal-close" type="button" onClick={onClose}>
          {t("close")}
        </button>
        <div className="comparison-modal-head">
          <h3>{t("comparisonView")}</h3>
          <p>
            {cell.name} {t("comparedWith")} {comparedCell.name}
          </p>
        </div>
        <div className="comparison-columns">
          {[
            { raw: rawCell, resolved: cell, organelle: currentOrganelle },
            { raw: comparedRaw, resolved: comparedCell, organelle: comparedOrganelle },
          ].map(({ raw, resolved, organelle }) => (
            <section key={raw.id}>
              <MiniCell cell={raw} />
              <h4>{resolved.name}</h4>
              <p>{resolved.type}</p>
              <dl>
                <div>
                  <dt>{t("defaultFocus")}</dt>
                  <dd>{organelle.name}</dd>
                </div>
                <div>
                  <dt>{t("mainNote")}</dt>
                  <dd>{organelle.subtitle}</dd>
                </div>
                <div>
                  <dt>{t("occursIn")}</dt>
                  <dd>{resolved.occurrence.title}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toast({ message }: { message: string | null }) {
  if (!message) {
    return null;
  }
  return <div className="toast">{message}</div>;
}

export default function App() {
  const { locale, t } = useI18n();
  const [selectedCellId, setSelectedCellId] = useState(initialCell.id);
  const [activeOrganelle, setActiveOrganelle] = useState(initialCell.defaultOrganelle);
  const [viewMode, setViewMode] = useState<ViewMode>("mesh");
  const [crossSection, setCrossSection] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set([initialCell.id]));
  const [viewedCells, setViewedCells] = useState<Set<string>>(() => new Set([initialCell.id]));
  const [viewedOrganelleKeys, setViewedOrganelleKeys] = useState<Set<string>>(
    () => new Set([`${initialCell.id}:${initialCell.defaultOrganelle}`]),
  );
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [tutorPrompt, setTutorPrompt] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const selectedRaw = useMemo(() => getCellById(selectedCellId), [selectedCellId]);
  const selectedCell = useMemo(() => resolveCell(selectedRaw, locale), [selectedRaw, locale]);
  const totalOrganelleCount = useMemo(
    () => cells.reduce((total, cell) => total + cell.organelles.length, 0),
    [],
  );
  const mastery = useMemo(() => {
    const cellCoverage = viewedCells.size / cells.length;
    const organelleCoverage = viewedOrganelleKeys.size / totalOrganelleCount;
    return Math.round((cellCoverage * 0.42 + organelleCoverage * 0.58) * 100);
  }, [totalOrganelleCount, viewedCells, viewedOrganelleKeys]);

  useEffect(() => {
    const organelle = selectedCell.organelles.find((item) => item.id === selectedRaw.defaultOrganelle) ?? selectedCell.organelles[0];
    setTutorPrompt(
      locale === "zh"
        ? `引导我在 3D 模型中定位 ${organelle.name}。`
        : `Guide me through finding ${organelle.name} inside the 3D model.`,
    );
  }, [locale, selectedCell, selectedRaw.defaultOrganelle]);

  useEffect(() => {
    setActiveOrganelle(selectedRaw.defaultOrganelle);
    setComparisonOpen(false);
  }, [selectedRaw]);

  useEffect(() => {
    setViewedCells((current) => {
      const next = new Set(current);
      next.add(selectedRaw.id);
      return next;
    });
    setViewedOrganelleKeys((current) => {
      const next = new Set(current);
      next.add(`${selectedRaw.id}:${activeOrganelle}`);
      return next;
    });
  }, [activeOrganelle, selectedRaw.id]);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }

  function handleSelectCell(id: string) {
    const cell = getCellById(id);
    if (cell.status === "placeholder") {
      showToast(t("placeholderToast"));
    }
    setSelectedCellId(id);
  }

  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const shellStyle = {
    "--accent": selectedRaw.accent,
    "--accent-soft": selectedRaw.accentSoft,
    "--cell-color": selectedRaw.color,
  } as CSSProperties;

  return (
    <div className="app-shell" style={shellStyle}>
      <Header cell={selectedRaw} />

      <div className="app-grid">
        <Sidebar
          selectedCell={selectedCell}
          selectedRaw={selectedRaw}
          activeOrganelle={activeOrganelle}
          favorites={favorites}
          onSelectCell={handleSelectCell}
          onSelectOrganelle={setActiveOrganelle}
          onToggleFavorite={toggleFavorite}
        />

        <div className="center-stack">
          <Stage
            cell={selectedCell}
            rawCell={selectedRaw}
            activeOrganelle={activeOrganelle}
            viewMode={viewMode}
            crossSection={crossSection}
            autoRotate={autoRotate}
            resetKey={resetKey}
            onModeChange={setViewMode}
            onCrossSectionChange={setCrossSection}
            onAutoRotateChange={setAutoRotate}
            onReset={() => {
              setResetKey((key) => key + 1);
              showToast(t("viewReset"));
            }}
            onToast={showToast}
          />
          <BottomPanels
            cell={selectedCell}
            rawCell={selectedRaw}
            onCompare={() => setComparisonOpen(true)}
            onToast={showToast}
          />
        </div>

        <RightPanel
          cell={selectedCell}
          rawCell={selectedRaw}
          activeOrganelle={activeOrganelle}
          favorites={favorites}
          mastery={mastery}
          viewedCellCount={viewedCells.size}
          viewedOrganelleCount={viewedOrganelleKeys.size}
          totalOrganelleCount={totalOrganelleCount}
          tutorPrompt={tutorPrompt}
          onToggleFavorite={toggleFavorite}
          onTutorPrompt={(prompt) => {
            setTutorPrompt(prompt);
            showToast(t("promptStagedToast"));
          }}
        />
      </div>

      <ComparisonModal
        cell={selectedCell}
        rawCell={selectedRaw}
        open={comparisonOpen}
        onClose={() => setComparisonOpen(false)}
      />
      <Toast message={toast} />
    </div>
  );
}
