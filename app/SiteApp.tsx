"use client";

import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers3,
  LayoutGrid,
  List,
  Map,
  Menu,
  Minus,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { faTooth } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ApplicantStage,
  guideBySlug,
  guides,
  journeyMilestones,
  navGroups,
  routeCards,
  stageOptions,
} from "./content";
import {
  COMING_SOON,
  dentalSchoolRegions,
  dentalSchoolStates,
  dentalSchools,
  isComingSoon,
} from "./data/dentalSchools";
import verifiedApplicationValues from "./data/verifiedApplicationValues";
import DentalCategoryGrid from "./DentalCategoryGrid";
import DatScoreConcordance from "./DatScoreConcordance";
import {
  ApplicationCostsReference,
  DatCostReference,
  InterviewQuestionGrid,
  ReadinessFlags,
  RoadmapTimeline,
  SchoolListChecklist,
} from "./AdvisorEnhancements";

type SchoolTier = "reach" | "target" | "baseline";
type ViewMode = "grid" | "list";
type DentalSchool = (typeof dentalSchools)[number];

const U_S_TERRITORY_AND_DISTRICT_CODES = new Set(["DC", "PR"]);

function compareSchoolsByLocation(a: DentalSchool, b: DentalSchool) {
  const locationGroup = (school: DentalSchool) => {
    if (school.country !== "USA") return 2;
    if (U_S_TERRITORY_AND_DISTRICT_CODES.has(school.state)) return 1;
    return 0;
  };

  return (
    locationGroup(a) - locationGroup(b) ||
    a.state.localeCompare(b.state) ||
    a.schoolName.localeCompare(b.schoolName)
  );
}

type AdvisorState = {
  version: 2;
  selectedStage: ApplicantStage | null;
  completedMilestoneIds: string[];
  bookmarkedGuideSlugs: string[];
  recentlyVisitedSlugs: string[];
  visitedGuideSlugs: string[];
  shortlistedSchoolIds: string[];
  schoolTierById: Record<string, SchoolTier>;
  schoolNotesById: Record<string, string>;
  directoryView: ViewMode;
};

const STATE_KEY = "predental-advisor:v2";
const EMPTY_STATE: AdvisorState = {
  version: 2,
  selectedStage: null,
  completedMilestoneIds: [],
  bookmarkedGuideSlugs: [],
  recentlyVisitedSlugs: [],
  visitedGuideSlugs: [],
  shortlistedSchoolIds: [],
  schoolTierById: {},
  schoolNotesById: {},
  directoryView: "grid",
};

const routeSet = new Set(routeCards.map((route) => route.slug));
const guideSlugSet = new Set(guides.map((guide) => guide.slug));
const schoolIdSet = new Set(dentalSchools.map((school) => school.id));

function safeState(value: unknown): AdvisorState {
  if (!value || typeof value !== "object") return EMPTY_STATE;
  const input = value as Partial<AdvisorState>;
  const validStage = stageOptions.some((stage) => stage.id === input.selectedStage)
    ? input.selectedStage ?? null
    : null;
  const strings = (items: unknown) =>
    Array.isArray(items) ? items.filter((item): item is string => typeof item === "string") : [];
  const shortlist = strings(input.shortlistedSchoolIds).filter((id) => schoolIdSet.has(id));
  const bookmarks = strings(input.bookmarkedGuideSlugs).filter((slug) => routeSet.has(slug));
  const recent = strings(input.recentlyVisitedSlugs).filter((slug) => routeSet.has(slug)).slice(0, 5);
  const persistedMilestoneIds = strings(input.completedMilestoneIds).filter((id) =>
    journeyMilestones.some((milestone) => milestone.id === id),
  );
  const visitedGuideSlugs = Array.from(
    new Set([
      ...strings(input.visitedGuideSlugs),
      ...recent,
      ...(input.version === 2 ? [] : journeyMilestones
        .filter((milestone) => persistedMilestoneIds.includes(milestone.id))
        .map((milestone) => milestone.slug)),
    ]),
  ).filter((slug) => guideSlugSet.has(slug));
  const tiers = Object.fromEntries(
    Object.entries(input.schoolTierById ?? {}).filter(
      ([id, tier]) =>
        schoolIdSet.has(id) &&
        (tier === "reach" || tier === "target" || tier === "baseline"),
    ),
  ) as Record<string, SchoolTier>;
  const notes = Object.fromEntries(
    Object.entries(input.schoolNotesById ?? {}).filter(
      ([id, note]) => schoolIdSet.has(id) && typeof note === "string",
    ),
  ) as Record<string, string>;

  return {
    version: 2,
    selectedStage: validStage as ApplicantStage | null,
    // Earlier versions mixed automatic visits with manual checks. Preserve reading
    // history, but only carry task completion forward from the manual-only schema.
    completedMilestoneIds: input.version === 2 ? Array.from(new Set(persistedMilestoneIds)) : [],
    bookmarkedGuideSlugs: bookmarks,
    recentlyVisitedSlugs: recent,
    visitedGuideSlugs,
    shortlistedSchoolIds: shortlist,
    schoolTierById: tiers,
    schoolNotesById: notes,
    directoryView: input.directoryView === "list" ? "list" : "grid",
  };
}

function useAdvisorState() {
  const [state, setState] = useState<AdvisorState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STATE_KEY);
      setState(raw ? safeState(JSON.parse(raw)) : EMPTY_STATE);
    } catch {
      setState(EMPTY_STATE);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  return { state, setState, hydrated };
}

function pathFor(slug: string) {
  return `/${slug}`;
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <FontAwesomeIcon icon={faTooth} className="brand-tooth" />
    </span>
  );
}

function Header({
  route,
  onOpenSearch,
}: {
  route: string;
  onOpenSearch: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setGuideOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.classList.add("modal-open");
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
      <div className="header-shell">
        <Link className="brand" href="/" aria-label="Predental Advisor home">
          <BrandMark />
          <span>
            <strong>Predental</strong>
            <em>Advisor</em>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link className={route === "" ? "active" : ""} href="/">
            Home
          </Link>
          <Link className={route === "roadmap" ? "active" : ""} href="/roadmap">
            Roadmap
          </Link>
          <Link
            className={route === "dat-strategy" ? "active" : ""}
            href="/dat-strategy"
          >
            DAT
          </Link>
          <Link
            className={route === "school-directory" ? "active" : ""}
            href="/school-directory"
          >
            Schools
          </Link>
          <Link
            className={route === "application-costs" ? "active" : ""}
            href="/application-costs"
          >
            Costs
          </Link>
          <button
            type="button"
            className={guideOpen ? "nav-guide-button active" : "nav-guide-button"}
            onClick={() => setGuideOpen((current) => !current)}
            aria-expanded={guideOpen}
            aria-controls="all-guides-menu"
          >
            <span className="nav-guide-label">All guides</span> <ChevronDown size={15} />
          </button>
        </nav>

        <div className="header-actions">
          <button className="search-trigger" type="button" onClick={onOpenSearch}>
            <Search size={17} />
            <span>Search</span>
            <kbd>Ctrl / ⌘ K</kbd>
          </button>
          <Link className="header-cta" href="/start-here">
            Start here <ArrowRight size={15} />
          </Link>
          <button
            className="mobile-menu-trigger"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu />
          </button>
        </div>
      </div>

      {guideOpen && (
        <div className="mega-menu" id="all-guides-menu">
          <div className="mega-intro">
            <span className="eyebrow">16 guides and tools</span>
            <h2>Choose the guidance that fits the stage in front of you.</h2>
            <p>
              Move through the process by stage, or open the reference tool you need for a specific decision.
            </p>
          </div>
          <div className="mega-groups">
            {navGroups.map((group) => (
              <section key={group.label}>
                <h3>{group.label}</h3>
                {group.items.map((item) => (
                  <Link key={item.slug} href={pathFor(item.slug)}>
                    <span>{item.label}</span>
                    <small>{item.description}</small>
                  </Link>
                ))}
              </section>
            ))}
          </div>
        </div>
      )}

      </header>

      {menuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <div
            className="mobile-drawer"
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-drawer-top">
              <Link className="brand" href="/">
                <BrandMark />
                <span>
                  <strong>Predental</strong>
                  <em>Advisor</em>
                </span>
              </Link>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X />
              </button>
            </div>
            <button
              className="mobile-search"
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenSearch();
              }}
            >
              <Search size={18} /> Search guides and schools
            </button>
            <div className="mobile-nav-groups">
              {navGroups.map((group) => (
                <section key={group.label}>
                  <h3>{group.label}</h3>
                  {group.items.map((item) => (
                    <Link key={item.slug} href={pathFor(item.slug)}>
                      {item.label}
                      <ArrowRight size={15} />
                    </Link>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

type SearchItem = {
  type: "Guide" | "Section" | "School";
  label: string;
  context: string;
  href: string;
};

function SearchPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SearchItem[]>(() => {
    const routeItems = routeCards.flatMap<SearchItem>((route) => {
      const guide = guideBySlug[route.slug];
      const guideItem: SearchItem = {
        type: "Guide",
        label: route.label,
        context: route.description,
        href: pathFor(route.slug),
      };
      const sections: SearchItem[] =
        guide?.sections.map((section) => ({
          type: "Section",
          label: section.title,
          context: guide.title,
          href: `${pathFor(guide.slug)}#${section.id}`,
        })) ?? [];
      return [guideItem, ...sections];
    });
    const schoolItems: SearchItem[] = dentalSchools.map((school) => ({
      type: "School",
      label: school.schoolName,
      context: `${school.location} · ${school.degree}`,
      href: `/school-directory?q=${encodeURIComponent(school.schoolName)}`,
    }));
    return [...routeItems, ...schoolItems];
  }, []);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return items.filter((item) => item.type === "Guide").slice(0, 8);
    }
    return items
      .filter((item) =>
        `${item.label} ${item.context} ${item.type}`.toLowerCase().includes(normalized),
      )
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="search-backdrop" onClick={onClose}>
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search Predental Advisor"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="search-field">
          <Search size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides, questions, or schools…"
            aria-label="Search guides, sections, and dental schools"
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div className="search-meta">
          <span>{query ? `${results.length} matches` : "Suggested destinations"}</span>
          <span>Guides + 87 schools</span>
        </div>
        <div className="search-results">
          {results.length ? (
            results.map((result) => (
              <Link key={`${result.type}-${result.href}`} href={result.href} onClick={onClose}>
                <span className={`result-icon result-${result.type.toLowerCase()}`}>
                  {result.type === "School" ? (
                    <GraduationCap size={17} />
                  ) : result.type === "Section" ? (
                    <Layers3 size={17} />
                  ) : (
                    <BookOpen size={17} />
                  )}
                </span>
                <span>
                  <strong>{result.label}</strong>
                  <small>{result.context}</small>
                </span>
                <em>{result.type}</em>
              </Link>
            ))
          ) : (
            <div className="search-empty">
              <Search size={25} />
              <strong>No match yet</strong>
              <p>Try a topic, stage, location, or school name.</p>
            </div>
          )}
        </div>
        <div className="search-footer">
          <span>Ctrl or ⌘ + K to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" href="/">
            <BrandMark />
            <span>
              <strong>Predental</strong>
              <em>Advisor</em>
            </span>
          </Link>
          <p>
            An independent guide that explains each step toward dental school in clear language.
          </p>
        </div>
        <div className="footer-links">
          {navGroups.slice(0, 4).map((group) => (
            <section key={group.label}>
              <h3>{group.label}</h3>
              {group.items.slice(0, 4).map((item) => (
                <Link key={item.slug} href={pathFor(item.slug)}>
                  {item.label}
                </Link>
              ))}
            </section>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>Independent educational resource</span>
        <span>Verify requirements with official programs before acting.</span>
        <span className="signal-pill">
          <span />
          Information reviewed for the 2026–27 cycle
        </span>
      </div>
    </footer>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function HomePage({
  state,
  setState,
}: {
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
}) {
  const selected =
    stageOptions.find((option) => option.id === state.selectedStage) ?? stageOptions[0];
  const completedMilestones = state.completedMilestoneIds.length;
  const percent = Math.round((completedMilestones / journeyMilestones.length) * 100);
  const visitedGuideCount = state.visitedGuideSlugs.length;
  const recentlyVisited = state.recentlyVisitedSlugs
    .map((slug) => routeCards.find((route) => route.slug === slug))
    .filter(Boolean);

  const selectStage = (stage: ApplicantStage) => {
    setState((current) => ({ ...current, selectedStage: stage }));
  };

  const toggleMilestone = (id: string) => {
    setState((current) => ({
      ...current,
      completedMilestoneIds: current.completedMilestoneIds.includes(id)
        ? current.completedMilestoneIds.filter((item) => item !== id)
        : [...current.completedMilestoneIds, id],
    }));
  };

  return (
    <>
      <section className="home-hero">
        <div className="hero-dental-motif" aria-hidden="true">
          <span className="hero-dental-outline hero-outline-tooth">
            <FontAwesomeIcon icon={faTooth} />
          </span>
          <span className="hero-dental-outline hero-outline-mirror" />
          <span className="hero-dental-outline hero-outline-handpiece" />
        </div>
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              Your Next Steps to Dental School,{" "}
              <em>
                Made Clear.
                <span className="hero-title-tooth" aria-hidden="true">
                  <FontAwesomeIcon icon={faTooth} />
                </span>
              </em>
            </h1>
            <p className="hero-lead">
              Built from the perspective of a current second-year dental student, this guide explains the path
              from exploring dentistry and preparing for the DAT to applying and comparing schools.
              Use it to understand each stage and decide what to do next.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#stage-finder">
                Find my starting point <ArrowRight size={18} />
              </a>
              <Link className="button button-ghost" href="/resources">
                Browse all guides
              </Link>
            </div>
          </div>

          <div className="journey-visual" aria-label="Predental journey overview">
            <span className="journey-tooth-seal" aria-hidden="true">
              <FontAwesomeIcon icon={faTooth} className="journey-tooth-icon" />
            </span>
            <div className="visual-orbit orbit-large" />
            <div className="visual-orbit orbit-small" />
            <div className="visual-core">
              <span>YOUR PATH</span>
              <strong>01</strong>
              <small>Start with the essentials</small>
            </div>
            {stageOptions.map((stage, index) => (
              <button
                type="button"
                key={stage.id}
                className={`orbit-node orbit-node-${index + 1} ${
                  selected.id === stage.id ? "active" : ""
                }`}
                onClick={() => selectStage(stage.id)}
                aria-label={`Select ${stage.label}`}
              >
                <span>{index + 1}</span>
                {stage.shortLabel}
              </button>
            ))}
            <Link
              className="visual-card visual-card-a visual-card-link"
              href={pathFor(selected.nextSlug)}
              aria-label="Open current guide"
            >
              <BookOpen size={18} />
              <span>
                <small>Current guide</small>
                {selected.nextLabel}
              </span>
              <ArrowRight size={15} className="visual-card-arrow" />
            </Link>
            <Link
              className="visual-card visual-card-b visual-card-link"
              href="/resources#guide-library"
              aria-label="View guide progress"
            >
              <CheckCircle2 size={18} />
              <span>
                <small>Your reading history</small>
                {visitedGuideCount} of {guides.length} guides visited
              </span>
              <ArrowRight size={15} className="visual-card-arrow" />
            </Link>
          </div>
        </div>
        <div className="hero-bottom-line">
          <span>Explore</span>
          <span />
          <span>Prepare</span>
          <span />
          <span>Apply</span>
          <span />
          <span>Interview</span>
          <span />
          <span className="journey-goal">Acceptance</span>
        </div>
      </section>

      <section id="stage-finder" className="section stage-section">
        <Reveal className="section-heading split-heading">
          <div>
            <span className="eyebrow">Start where you are</span>
            <h2>Find the guidance that fits your current stage.</h2>
          </div>
          <p>
            Choose the stage that best describes where you are now. You will see the guide,
            facts, and next actions that are most useful at that stage.
          </p>
        </Reveal>

        <div className="stage-tabs" role="tablist" aria-label="Applicant stage">
          {stageOptions.map((stage, index) => (
            <button
              type="button"
              key={stage.id}
              className={selected.id === stage.id ? "active" : ""}
              onClick={() => selectStage(stage.id)}
              role="tab"
              aria-selected={selected.id === stage.id}
            >
              <span>0{index + 1}</span>
              {stage.shortLabel}
            </button>
          ))}
        </div>

        <Reveal className="stage-panel">
          <div className="stage-number">
            {String(stageOptions.findIndex((stage) => stage.id === selected.id) + 1).padStart(
              2,
              "0",
            )}
          </div>
          <div>
            <span className="eyebrow">Recommended focus</span>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
          </div>
          <Link className="button button-light" href={pathFor(selected.nextSlug)}>
            {selected.nextLabel} <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>

      <section className="section readiness-section">
        <Reveal className="readiness-copy">
          <span className="eyebrow">Track your progress</span>
          <h2>Work through the major steps at your own pace.</h2>
          <p>
            Open a step to read its guide. Check the circle when you have completed the task.
            Reading history is recorded separately; opening a guide does not complete a task.
            Your checks and saved guides stay in this browser on this device.
          </p>
          <div className="progress-ring" style={{ "--progress": percent } as React.CSSProperties}>
            <span>
              <strong>{percent}%</strong>
              tasks complete
            </span>
          </div>
        </Reveal>
        <Reveal className="milestone-list">
          {journeyMilestones.map((milestone, index) => {
            const checked = state.completedMilestoneIds.includes(milestone.id);
            return (
              <div className={checked ? "milestone checked" : "milestone"} key={milestone.id}>
                <button
                  type="button"
                  onClick={() => toggleMilestone(milestone.id)}
                  aria-label={`${checked ? "Uncheck" : "Check"} ${milestone.label}`}
                  aria-pressed={checked}
                >
                  {checked ? <Check size={16} /> : <span>{index + 1}</span>}
                </button>
                <Link href={pathFor(milestone.slug)}>
                  <span>{milestone.label}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </Reveal>
      </section>

      <DentalCategoryGrid />

      <section className="section">
        <Reveal className="section-heading split-heading">
          <div>
            <span className="eyebrow">Guides and planning tools</span>
            <h2>Find the right level of detail when you need it.</h2>
          </div>
          <p>
            Start with the guides to understand the process. Use the planning tools when you need
            dates, costs, or information about specific programs.
          </p>
        </Reveal>
        <div className="feature-grid">
          <Reveal className="feature-card feature-wide feature-dark">
            <div className="feature-icon">
              <Map />
            </div>
            <span className="eyebrow">Application sequence</span>
            <h3>See what to focus on at each stage.</h3>
            <p>
              The roadmap explains each stage and links to the guide that can help you complete it.
            </p>
            <Link href="/roadmap">
              Open the roadmap <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal className="feature-card">
            <div className="feature-icon">
              <GraduationCap />
            </div>
            <span className="eyebrow">87 dental programs</span>
            <h3>Compare schools using factors that matter to you.</h3>
            <p>Review location, reported averages, tuition, requirements, and residency preference before adding a program to your list.</p>
            <Link href="/school-directory">
              Explore schools <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal className="feature-card">
            <div className="feature-icon">
              <Calculator />
            </div>
            <span className="eyebrow">Cost planning</span>
            <h3>Separate official fees from your personal estimates.</h3>
            <p>Build a realistic budget using published fees and adjustable estimates for travel, preparation, and other expenses.</p>
            <Link href="/application-costs">
              Plan costs <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {(recentlyVisited.length > 0 || state.bookmarkedGuideSlugs.length > 0) && (
        <section className="section return-section">
          <Reveal className="section-heading">
            <span className="eyebrow">Continue your work</span>
            <h2>Continue the work you already started.</h2>
          </Reveal>
          <div className="return-grid">
            {[...recentlyVisited, ...state.bookmarkedGuideSlugs
              .map((slug) => routeCards.find((route) => route.slug === slug))
              .filter(Boolean)]
              .filter(
                (item, index, all) =>
                  item && all.findIndex((candidate) => candidate?.slug === item.slug) === index,
              )
              .slice(0, 4)
              .map((item) =>
                item ? (
                  <Link href={pathFor(item.slug)} key={item.slug}>
                    <span>{item.group}</span>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                    <ArrowRight size={16} />
                  </Link>
                ) : null,
              )}
          </div>
        </section>
      )}

      <section className="section final-cta">
        <div className="final-cta-glow" />
        <span className="eyebrow">Choose your next step</span>
        <h2>Not sure where to begin?</h2>
        <p>
          Start with the essentials, then choose the next step that fits where you are right now.
        </p>
        <Link className="button button-primary" href="/start-here">
          Start with the essentials <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  description,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  meta?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" />
      <div className="page-hero-glow" />
      <div className="page-hero-inner">
        <div>
          <Link href="/" className="breadcrumb">
            Predental Advisor
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{title}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {meta && <div className="page-meta">{meta}</div>}
        {children}
      </div>
    </section>
  );
}

function DatResourceText({ text }: { text: string }) {
  const resourceNames = /^(DAT Bootcamp|DATBooster|ADA)$/;

  return (
    <>
      {text.split(/(DAT Bootcamp|DATBooster|ADA)/g).map((part, index) =>
        resourceNames.test(part) ? <strong key={`${part}-${index}`}>{part}</strong> : part,
      )}
    </>
  );
}

function GuidePage({
  slug,
  state,
  setState,
}: {
  slug: string;
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
}) {
  const guide = guideBySlug[slug];
  const nextResource = routeCards.find((resource) => resource.slug === guide?.nextSlug);
  const [scrollProgress, setScrollProgress] = useState(0);
  const bookmarked = state.bookmarkedGuideSlugs.includes(slug);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max <= 0 ? 100 : Math.min(100, (window.scrollY / max) * 100));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!guide) return <NotFoundPage />;

  const toggleBookmark = () => {
    setState((current) => ({
      ...current,
      bookmarkedGuideSlugs: bookmarked
        ? current.bookmarkedGuideSlugs.filter((item) => item !== slug)
        : [...current.bookmarkedGuideSlugs, slug],
    }));
  };

  return (
    <>
      <div className="reading-progress" style={{ width: `${scrollProgress}%` }} />
      <PageHero
        eyebrow={guide.eyebrow}
        title={guide.title}
        description={guide.description}
        meta={
          <>
            <span>
              <BookOpen size={15} /> {guide.readingTime} read
            </span>
            <span>
              <ShieldCheck size={15} /> Sources labeled
            </span>
            <button type="button" onClick={toggleBookmark}>
              {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              {bookmarked ? "Saved" : "Save guide"}
            </button>
          </>
        }
      />

      <section className="guide-shell section">
        <aside className="guide-toc">
          <span className="eyebrow">On this page</span>
          <nav aria-label={`${guide.title} sections`}>
            {guide.sections.map((section, index) => (
              <a href={`#${section.id}`} key={section.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <main className="guide-content">
          <Reveal className="quick-answer">
            <span className="quick-icon">
              <Sparkles size={20} />
            </span>
            <div>
              <span className="eyebrow">The practical point</span>
              <p>{guide.quickAnswer}</p>
            </div>
          </Reveal>

          <Reveal className="action-card">
            <div>
              <span className="eyebrow">What to do now</span>
              <h2>Your next steps</h2>
              <p className="guide-outcome">{guide.outcome}</p>
            </div>
            <ol>
              {guide.actions.map((action, index) => (
                <li key={action}>
                  <span>{index + 1}</span>
                  {action}
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="article-sections">
            {guide.sections.map((section, index) => (
              <Reveal className="article-section" key={section.id}>
                <span className="section-index">{String(index + 1).padStart(2, "0")}</span>
                <article id={section.id}>
                  {section.guidance && <span className="guidance-label">{section.guidance}</span>}
                  <h2>{section.title}</h2>
                  <p className="section-summary">{section.summary}</p>
                  {section.steps && (
                    <ol className="guide-steps">
                      {section.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                  {section.bullets.length > 0 && <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="guide-bullet" aria-hidden="true">•</span>
                        <span>
                          {section.id === "study-plan" ? <DatResourceText text={bullet} /> : bullet}
                        </span>
                      </li>
                    ))}
                  </ul>}
                  {section.example && (
                    <div className="guide-example">
                      <h3>A short example</h3>
                      <p><strong>General description:</strong> {section.example.before}</p>
                      <p><strong>With specific detail:</strong> {section.example.after}</p>
                      <p className="example-explanation">{section.example.explanation}</p>
                    </div>
                  )}
                  {section.note && (
                    <p className="section-note">
                      {section.id === "study-plan" ? <DatResourceText text={section.note} /> : section.note}
                    </p>
                  )}
                  {slug === "dat-strategy" && section.id === "scale" && (
                    <DatScoreConcordance />
                  )}
                  {slug === "dat-strategy" && section.id === "cost" && (
                    <DatCostReference compact />
                  )}
                  {slug === "roadmap" && section.id === "timeline" && <RoadmapTimeline />}
                  {slug === "roadmap" && section.id === "readiness" && <ReadinessFlags />}
                  {slug === "interviews" && section.id === "questions" && (
                    <InterviewQuestionGrid />
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          {guide.sources && (
            <Reveal className="source-panel">
              <div>
                <ShieldCheck size={22} />
                <span>
                  <strong>Confirm the details before you act</strong>
                  <small>
                    Requirements, fees, and policies can change. Use this guide to understand the process,
                    then confirm the details with the current official source.
                  </small>
                </span>
              </div>
              <div>
                {guide.sources.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                    {source.label} <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </Reveal>
          )}

          {nextResource && (
            <Reveal className="next-guide">
              <span className="eyebrow">Up next</span>
              <div>
                <span>
                  <small>Next resource</small>
                  <strong>{nextResource.label}</strong>
                </span>
                <Link href={pathFor(nextResource.slug)}>
                  Continue <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>
          )}
        </main>
      </section>
    </>
  );
}

function ToggleShortlist({
  schoolId,
  state,
  setState,
  compact = false,
}: {
  schoolId: string;
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
  compact?: boolean;
}) {
  const saved = state.shortlistedSchoolIds.includes(schoolId);
  return (
    <button
      type="button"
      className={saved ? "shortlist-button saved" : "shortlist-button"}
      onClick={() =>
        setState((current) => ({
          ...current,
          shortlistedSchoolIds: saved
            ? current.shortlistedSchoolIds.filter((id) => id !== schoolId)
            : [...current.shortlistedSchoolIds, schoolId],
        }))
      }
      aria-pressed={saved}
    >
      {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
      {!compact && (saved ? "Saved" : "Save school")}
    </button>
  );
}

function SchoolValue({ value }: { value: unknown }) {
  const text = typeof value === "string" ? value : String(value ?? COMING_SOON);
  if (isComingSoon(text)) return <span className="missing-value">Not available in this directory</span>;
  const readable = text.replace(/\bIS\b/g, "In-state / in-province")
    .replace(/\bOOS\b/g, "Out-of-state / out-of-province")
    .replace(/\bIntl\b/g, "International").replace(/\bDom\b/g, "Domestic");
  return <span>{readable}</span>;
}

function SchoolCard({
  school,
  state,
  setState,
  viewMode,
  compareIds,
  setCompareIds,
}: {
  school: DentalSchool;
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
  viewMode: ViewMode;
  compareIds: string[];
  setCompareIds: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const inCompare = compareIds.includes(school.id);
  const canCompare = inCompare || compareIds.length < 4;

  return (
    <article className={`school-card ${viewMode}`}>
      <div className="school-card-top">
        <div>
          <span className="school-region">{school.region}</span>
          <h3>{school.schoolName}</h3>
          <p>
            {school.location} · {school.degree}
          </p>
        </div>
        <ToggleShortlist
          schoolId={school.id}
          state={state}
          setState={setState}
          compact
        />
      </div>
      <div className="school-stat-row">
        <span>
          <small>Reported GPA</small>
          <SchoolValue value={school.gpaAverage} />
        </span>
        <span>
          <small>Reported DAT</small>
          <SchoolValue value={school.datAverage} />
        </span>
        <span>
          <small>Tuition & fees</small>
          <SchoolValue value={school.tuitionFees} />
        </span>
      </div>
      <details>
        <summary>
          View school details <ChevronDown size={16} />
        </summary>
        <dl>
          <div>
            <dt>Supplemental fee</dt>
            <dd>
              <SchoolValue value={school.supplementalFee} />
            </dd>
          </div>
          <div>
            <dt>Reported matriculation rate</dt>
            <dd>
              <SchoolValue value={school.acceptanceRate} />
            </dd>
          </div>
          <div>
            <dt>Program length</dt>
            <dd>
              <SchoolValue value={school.programLength} />
            </dd>
          </div>
          <div>
            <dt>Interview format</dt>
            <dd>
              <SchoolValue value={school.interviewFormat} />
            </dd>
          </div>
          <div>
            <dt>Prerequisites</dt>
            <dd>
              <SchoolValue value={school.prerequisites} />
            </dd>
          </div>
          <div>
            <dt>Shadowing</dt>
            <dd>
              <SchoolValue value={school.shadowingRequirements} />
            </dd>
          </div>
          <div>
            <dt>Letters</dt>
            <dd>
              <SchoolValue value={school.lettersOfRecommendation} />
            </dd>
          </div>
          <div>
            <dt>Residency information</dt>
            <dd>
              <SchoolValue value={school.residencyPreference} />
            </dd>
          </div>
        </dl>
      </details>
      <div className="school-card-actions">
        <ToggleShortlist schoolId={school.id} state={state} setState={setState} />
        <button
          type="button"
          className={inCompare ? "compare-button active" : "compare-button"}
          disabled={!canCompare}
          onClick={() =>
            setCompareIds((current) =>
              inCompare
                ? current.filter((id) => id !== school.id)
                : [...current, school.id],
            )
          }
        >
          {inCompare ? <Minus size={15} /> : <Layers3 size={15} />}
          {inCompare ? "Remove comparison" : canCompare ? "Compare" : "Comparison full"}
        </button>
      </div>
    </article>
  );
}

function ComparisonPanel({
  compareIds,
  setCompareIds,
}: {
  compareIds: string[];
  setCompareIds: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const selected = dentalSchools.filter((school) => compareIds.includes(school.id));
  if (!selected.length) return null;
  const rows: Array<[string, keyof DentalSchool]> = [
    ["Location", "location"],
    ["Degree", "degree"],
    ["Tuition & fees", "tuitionFees"],
    ["Supplemental fee", "supplementalFee"],
    ["Reported GPA", "gpaAverage"],
    ["Reported DAT", "datAverage"],
    ["Reported matriculation rate", "acceptanceRate"],
    ["Program length", "programLength"],
    ["Residency information", "residencyPreference"],
  ];

  return (
    <section className="comparison-panel">
      <div className="comparison-heading">
        <div>
          <span className="eyebrow">Side-by-side</span>
          <h2>Compare selected schools</h2>
        </div>
        <button type="button" onClick={() => setCompareIds([])}>
          Clear comparison <X size={15} />
        </button>
      </div>
      <div className="comparison-scroll">
        <table>
          <thead>
            <tr>
              <th>Field</th>
              {selected.map((school) => (
                <th key={school.id}>
                  {school.schoolName}
                  <button
                    type="button"
                    onClick={() =>
                      setCompareIds((current) =>
                        current.filter((id) => id !== school.id),
                      )
                    }
                    aria-label={`Remove ${school.schoolName} from comparison`}
                  >
                    <X size={14} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, key]) => (
              <tr key={label}>
                <th>{label}</th>
                {selected.map((school) => (
                  <td key={school.id}>
                    <SchoolValue value={school[key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function SchoolDataNotes() {
  return (
    <div className="school-data-notes">
      <p><strong>Historical reference: 2024–25 source context.</strong> Reported figures may use different years, score scales, and cost categories. Confirm current details with each school before comparing or applying.</p>
      <details>
        <summary>How to read school data</summary>
        <dl>
          <div><dt>Reported GPA</dt><dd>Paired values in the source generally mean overall / science GPA. Some entries instead show a minimum or another grading scale. Confirm the meaning with the school before treating a figure as an admitted-class average.</dd></div>
          <div><dt>Reported DAT</dt><dd>AA means Academic Average; PAT means Perceptual Ability. Older U.S. scores use the 1–30 scale. Canadian DAT entries are identified separately. Check the exam and scale before comparing. <Link href="/dat-strategy#scale">Understand DAT score scales</Link>.</dd></div>
          <div><dt>Tuition and fees</dt><dd>Amounts are shown as supplied by the source. The compilation generally uses first-year tuition, but some entries use another period or cost basis. A bare dollar amount does not confirm the year, currency, or residency category; it is not a full dental-school budget.</dd></div>
          <div><dt>Prerequisite shorthand</dt><dd>Bio = biology; Gen Chem = general chemistry; Org Chem = organic chemistry; Phys = physics; Comp = composition. Paired credit counts such as 8/12 indicate semester / quarter credits where supplied. Confirm required labs and course eligibility with the program.</dd></div>
          <div><dt>Matriculation and residency</dt><dd>The source identifies these rates as matriculation rates, not acceptance rates. Enrollment percentages describe a reported class; they do not measure your admission chances or establish a residency preference by themselves.</dd></div>
          <div><dt>Missing information</dt><dd>“Not available in this directory” means the compilation lacks that value. It does not mean the school has no fee or requirement.</dd></div>
        </dl>
      </details>
    </div>
  );
}

function DirectoryPage({
  state,
  setState,
}: {
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
}) {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [countryFilter, setCountryFilter] = useState("All");
  const [degreeFilter, setDegreeFilter] = useState("All");
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    const url = new URL(window.location.href);
    setQuery(url.searchParams.get("q") ?? "");
  }, []);

  const countries = useMemo(
    () => Array.from(new Set(dentalSchools.map((school) => school.country))).sort(),
    [],
  );
  const degrees = useMemo(
    () => Array.from(new Set(dentalSchools.map((school) => school.degree))).sort(),
    [],
  );
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return dentalSchools
      .filter((school) => {
        const haystack = [
          school.schoolName,
          school.location,
          school.city,
          school.state,
          school.country,
          school.region,
          school.degree,
        ]
          .join(" ")
          .toLowerCase();
        return (
          (!normalized || haystack.includes(normalized)) &&
          (stateFilter === "All" || school.state === stateFilter) &&
          (regionFilter === "All" || school.region === regionFilter) &&
          (countryFilter === "All" || school.country === countryFilter) &&
          (degreeFilter === "All" || school.degree === degreeFilter)
        );
      })
      .sort(compareSchoolsByLocation);
  }, [countryFilter, degreeFilter, query, regionFilter, stateFilter]);

  const reset = () => {
    setQuery("");
    setStateFilter("All");
    setRegionFilter("All");
    setCountryFilter("All");
    setDegreeFilter("All");
  };

  return (
    <>
      <PageHero
        eyebrow="Explore 87 dental programs"
        title="Dental School Directory"
        description="Compare location, tuition, reported admissions data, requirements, and program details. Reported U.S. DAT averages use the old 1–30 score scale, not the current 200–600 scale. Verify current information directly with each school before applying."
        meta={
          <>
            <span>
              <GraduationCap size={15} /> {dentalSchools.length} schools
            </span>
            <span>
              <Map size={15} /> {dentalSchoolRegions.length} regions
            </span>

          </>
        }
      />
      <section className="section directory-section">
        <div className="directory-toolbar">
          <label className="directory-search">
            <Search size={20} />
            <span className="sr-only">Search schools</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search school, city, state, country, region, or degree…"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={17} />
              </button>
            )}
          </label>
          <div className="directory-filters">
            <label>
              <span>Region</span>
              <select value={regionFilter} onChange={(event) => setRegionFilter(event.target.value)}>
                <option>All</option>
                {dentalSchoolRegions.map((region) => (
                  <option key={region}>{region}</option>
                ))}
              </select>
            </label>
            <label>
              <span>State / province</span>
              <select value={stateFilter} onChange={(event) => setStateFilter(event.target.value)}>
                <option>All</option>
                {dentalSchoolStates.map((stateCode) => (
                  <option key={stateCode}>{stateCode}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Country</span>
              <select value={countryFilter} onChange={(event) => setCountryFilter(event.target.value)}>
                <option>All</option>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Degree</span>
              <select value={degreeFilter} onChange={(event) => setDegreeFilter(event.target.value)}>
                <option>All</option>
                {degrees.map((degree) => (
                  <option key={degree}>{degree}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="directory-status">
            <span>
              Showing <strong>{filtered.length}</strong> of {dentalSchools.length} schools
            </span>
            <div>
              <button type="button" className="reset-button" onClick={reset}>
                Reset filters
              </button>
              <div className="view-switcher" aria-label="Directory view">
                <button
                  type="button"
                  className={state.directoryView === "grid" ? "active" : ""}
                  onClick={() =>
                    setState((current) => ({ ...current, directoryView: "grid" }))
                  }
                  aria-label="Grid view"
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  type="button"
                  className={state.directoryView === "list" ? "active" : ""}
                  onClick={() =>
                    setState((current) => ({ ...current, directoryView: "list" }))
                  }
                  aria-label="List view"
                >
                  <List size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <SchoolDataNotes />
        <p className="tool-help">Use Compare to view up to four schools side by side. Save school adds a program to your <Link href="/school-list-builder">School List Builder</Link>.</p>
        <ComparisonPanel compareIds={compareIds} setCompareIds={setCompareIds} />

        {filtered.length ? (
          <div className={`school-grid ${state.directoryView}`}>
            {filtered.map((school) => (
              <SchoolCard
                key={school.id}
                school={school}
                state={state}
                setState={setState}
                viewMode={state.directoryView}
                compareIds={compareIds}
                setCompareIds={setCompareIds}
              />
            ))}
          </div>
        ) : (
          <div className="directory-empty">
            <Search size={30} />
            <h2>No schools match these filters.</h2>
            <p>Try a broader region, clear a filter, or search another term.</p>
            <button type="button" className="button button-dark" onClick={reset}>
              Reset directory
            </button>
          </div>
        )}

        <div className="data-disclaimer">
          <ShieldCheck size={20} />
          <div>
            <strong>Use the directory to begin your research.</strong>
            <p>
              Values reflect source data compiled for the 2024-25 academic
              context where reported. Policies and costs change, so verify every requirement
              with the school before applying.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  min = 0,
  max = 100000,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <label className="number-input">
      <span>{label}</span>
      <div>
        {prefix && <em>{prefix}</em>}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onFocus={(event) => {
            if (value === 0) event.currentTarget.select();
          }}
          onClick={(event) => {
            if (value === 0) event.currentTarget.select();
          }}
          onChange={(event) => {
            const parsed = Number(event.target.value);
            onChange(Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : min);
          }}
        />
        {suffix && <em>{suffix}</em>}
      </div>
    </label>
  );
}

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function ApplicationCostsPage() {
  return (
    <>
      <PageHero
        eyebrow="Review the fees before building your budget"
        title="Application Costs"
        description="Review official DAT and ADEA AADSAS fees, fee assistance, and commonly missed expenses before building your budget."
        meta={
          <>
            <span><ShieldCheck size={15} /> Current official fees</span>
            <span><Calculator size={15} /> Budget calculator available</span>
          </>
        }
      />
      <ApplicationCostsReference />
    </>
  );
}

function CostPlannerPage() {
  const values = verifiedApplicationValues as typeof verifiedApplicationValues & Record<string, any>;
  const planning = values.costPlanning;
  const [schools, setSchools] = useState(planning.schoolCountDefault.value);
  const [supplemental, setSupplemental] = useState(planning.supplementalFeeAverage.value);
  const [interviews, setInterviews] = useState(planning.interviewCountDefault.value);
  const [hotel, setHotel] = useState(planning.hotelDefault.value);
  const [transport, setTransport] = useState(0);
  const [food, setFood] = useState(planning.mealsIncidentalsDefault.value);
  const [datPrep, setDatPrep] = useState(planning.datPrepOfficialMaterialsDefault.value);
  const [commercialPrep, setCommercialPrep] = useState(0);
  const [transcripts, setTranscripts] = useState(planning.transcriptCredentialsDefault.value);
  const [attire, setAttire] = useState(0);
  const [deposit, setDeposit] = useState(planning.seatDepositRange.value.min);
  const [buffer, setBuffer] = useState(0);

  const aadsas =
    schools <= 0
      ? 0
      : values.aadsas.fees.firstSchool.value +
        Math.max(0, schools - 1) * values.aadsas.fees.additionalSchool.value;
  const official = aadsas + values.dat.examFee.value;
  const applicationExtras = schools * supplemental + datPrep + commercialPrep + transcripts;
  const interviewTravel = interviews * (hotel + transport + food) + attire;
  const subtotal = official + applicationExtras + interviewTravel + deposit;
  const bufferValue = Math.round(subtotal * (buffer / 100));
  const total = subtotal + bufferValue;

  const reset = () => {
    setSchools(planning.schoolCountDefault.value);
    setSupplemental(planning.supplementalFeeAverage.value);
    setInterviews(planning.interviewCountDefault.value);
    setHotel(planning.hotelDefault.value);
    setTransport(0);
    setFood(planning.mealsIncidentalsDefault.value);
    setDatPrep(planning.datPrepOfficialMaterialsDefault.value);
    setCommercialPrep(0);
    setTranscripts(planning.transcriptCredentialsDefault.value);
    setAttire(0);
    setDeposit(planning.seatDepositRange.value.min);
    setBuffer(0);
  };

  return (
    <>
      <PageHero
        eyebrow="Plan the full cost of applying"
        title="Application Cost Planner"
        description="Combine published application fees with your expected costs for travel, preparation, attire, and other expenses. All calculator amounts are in U.S. dollars."
        meta={
          <>
            <span>
              <ShieldCheck size={15} /> Fee information reviewed June 13, 2026
            </span>
            <span>
              <Calculator size={15} /> Updates instantly
            </span>
          </>
        }
      />
      <section className="section planner-reference-link">
        <div>
          <span className="eyebrow">Need the fee details?</span>
          <p>Review DAT, AADSAS, fee-assistance, and other possible costs before building your budget.</p>
        </div>
        <Link className="button button-secondary" href="/application-costs">
          Review application costs <ArrowRight size={16} />
        </Link>
      </section>
      <section className="section cost-layout">
        <main className="cost-inputs">
          <div className="cost-group">
            <div className="cost-group-heading">
              <span>01</span>
              <div>
                <h2>Applications and testing</h2>
                <p>One DAT exam and standard AADSAS fees are included automatically. Enter only the number of schools you plan to apply to through AADSAS; it is independent of your saved school list. Fee assistance, discounts, other application services, and retakes are not included.</p>
              </div>
            </div>
            <div className="input-grid">
              <NumberInput label="Number of AADSAS schools" value={schools} onChange={setSchools} max={30} />
              <NumberInput
                label="Estimated supplemental fee per school"
                value={supplemental}
                onChange={setSupplemental}
                prefix="$"
                max={500}
              />
              <NumberInput
                label="Official DAT materials"
                value={datPrep}
                onChange={setDatPrep}
                prefix="$"
              />
              <NumberInput
                label="Optional commercial prep"
                value={commercialPrep}
                onChange={setCommercialPrep}
                prefix="$"
              />
              <NumberInput
                label="Transcripts and credentials"
                value={transcripts}
                onChange={setTranscripts}
                prefix="$"
              />
            </div>
            <div className="official-fee-strip">
              <span>
                <small>DAT exam · official</small>
                <strong>{values.dat.examFee.display}</strong>
              </span>
              <span>
                <small>AADSAS first school · official</small>
                <strong>{values.aadsas.fees.firstSchool.display}</strong>
              </span>
              <span>
                <small>Each additional school · official</small>
                <strong>{values.aadsas.fees.additionalSchool.display}</strong>
              </span>
            </div>
          </div>

          <div className="cost-group">
            <div className="cost-group-heading">
              <span>02</span>
              <div>
                <h2>Interview planning</h2>
                <p>Travel costs depend on the invitation and location, so use amounts that reflect your likely trips.</p>
              </div>
            </div>
            <div className="input-grid">
              <NumberInput label="In-person interview trips" value={interviews} onChange={setInterviews} max={20} />
              <NumberInput label="Hotel per trip" value={hotel} onChange={setHotel} prefix="$" />
              <NumberInput
                label="Transport per trip"
                value={transport}
                onChange={setTransport}
                prefix="$"
              />
              <NumberInput label="Meals per trip" value={food} onChange={setFood} prefix="$" />
              <NumberInput label="Professional attire" value={attire} onChange={setAttire} prefix="$" />
            </div>
          </div>

          <div className="cost-group">
            <div className="cost-group-heading">
              <span>03</span>
              <div>
                <h2>Acceptance and buffer</h2>
                <p>Plan for the deposit and other costs that can follow an acceptance.</p>
              </div>
            </div>
            <div className="input-grid">
              <NumberInput label="Seat deposit" value={deposit} onChange={setDeposit} prefix="$" />
              <NumberInput
                label="Optional buffer"
                value={buffer}
                onChange={setBuffer}
                suffix="%"
                max={50}
              />
            </div>
          </div>
        </main>

        <aside className="cost-summary">
          <span className="eyebrow">Your estimated total</span>
          <strong className="cost-total">{money(total)}</strong>
          <p>Estimated cost before starting dental school, based on the entries shown. Tuition and living costs during dental school are separate.</p>
          <div className="cost-breakdown">
            <span>
              <small>DAT and AADSAS fees</small>
              <strong>{money(official)}</strong>
            </span>
            <span>
              <small>Application extras</small>
              <strong>{money(applicationExtras)}</strong>
            </span>
            <span>
              <small>Interview and attire</small>
              <strong>{money(interviewTravel)}</strong>
            </span>
            <span>
              <small>Seat deposit</small>
              <strong>{money(deposit)}</strong>
            </span>
            <span>
              <small>Optional buffer</small>
              <strong>{money(bufferValue)}</strong>
            </span>
          </div>
          <p className="tool-help">Starting amounts are examples to adjust. Calculator entries reset when you leave or reload this page.</p>
          <button className="reset-total" type="button" onClick={reset}>
            Reset calculator
          </button>
          <div className="estimate-note">
            <Compass size={18} />
            <span>
              <strong>An estimate, not a final bill</strong>
              School fees, travel, attire, and preparation choices vary.
            </span>
          </div>
        </aside>
      </section>
      <section className="section fee-reference">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">Understanding the total</span>
            <h2>See which costs are fixed and which may vary.</h2>
          </div>
          <p>
            Some fees are published by the ADA or ADEA. Other expenses depend on your school list,
            interview invitations, travel, and personal needs.
          </p>
        </div>
        <div className="label-grid">
          {[
            ["Published fees", "Current amounts published by the ADA or ADEA.", "verified"],
            ["Application total", "Based on the number of schools on your list.", "derived"],
            ["Typical expenses", "Starting amounts for costs that vary by applicant.", "benchmark"],
            ["Your expenses", "Travel, attire, preparation, and other costs that depend on your plans.", "estimate"],
          ].map(([label, text, className]) => (
            <article key={label}>
              <span className={`status-dot ${className}`} />
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function SchoolListBuilderPage({
  state,
  setState,
}: {
  state: AdvisorState;
  setState: React.Dispatch<React.SetStateAction<AdvisorState>>;
}) {
  const [query, setQuery] = useState("");
  const selected = dentalSchools.filter((school) =>
    state.shortlistedSchoolIds.includes(school.id),
  );
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return dentalSchools
      .filter((school) =>
        `${school.schoolName} ${school.location} ${school.region}`
          .toLowerCase()
          .includes(normalized),
      )
      .slice(0, normalized ? 12 : 8);
  }, [query]);

  const values = verifiedApplicationValues as typeof verifiedApplicationValues & Record<string, any>;
  const aadsas =
    selected.length === 0
      ? 0
      : values.aadsas.fees.firstSchool.value +
        (selected.length - 1) * values.aadsas.fees.additionalSchool.value;
  const supplements =
    selected.length * values.costPlanning.supplementalFeeAverage.value;

  const setTier = (schoolId: string, tier: SchoolTier) => {
    setState((current) => ({
      ...current,
      schoolTierById: { ...current.schoolTierById, [schoolId]: tier },
    }));
  };

  return (
    <>
      <PageHero
        eyebrow="Build a list you can explain"
        title="School List Builder"
        description="Build a school list using fit, affordability, and whether you would genuinely attend. Reach, target, and baseline are planning labels, not predictions."
        meta={
          <>
            <span>
              <Bookmark size={15} /> Saves on this device
            </span>
            <span>
              <Target size={15} /> Manual classification
            </span>
          </>
        }
      />
      <SchoolListChecklist />
      <section className="section builder-layout">
        <aside className="builder-picker">
          <span className="eyebrow">Add programs</span>
          <h2>Search the directory</h2>
          <label>
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="School, city, or region…"
            />
          </label>
          <div className="picker-results">
            {results.map((school) => {
              const saved = state.shortlistedSchoolIds.includes(school.id);
              return (
                <button
                  type="button"
                  key={school.id}
                  className={saved ? "selected" : ""}
                  onClick={() =>
                    setState((current) => ({
                      ...current,
                      shortlistedSchoolIds: saved
                        ? current.shortlistedSchoolIds.filter((id) => id !== school.id)
                        : [...current.shortlistedSchoolIds, school.id],
                    }))
                  }
                >
                  <span>
                    <strong>{school.schoolName}</strong>
                    <small>{school.location}</small>
                  </span>
                  {saved ? <Check size={16} /> : <ArrowRight size={15} />}
                </button>
              );
            })}
          </div>
        </aside>

        <main className="builder-main">
          <div className="builder-summary">
            <div>
              <span className="eyebrow">Your school list</span>
              <h2>{selected.length || "No"} schools selected</h2>
            </div>
            <div className="builder-cost">
              <span>
                <small>Standard AADSAS estimate</small>
                <strong>{money(aadsas)}</strong>
              </span>
              <span>
                <small>Estimated supplemental fees</small>
                <strong>{money(supplements)}</strong>
              </span>
              <span>
                <small>Estimated application subtotal</small>
                <strong>{money(aadsas + supplements)}</strong>
              </span>
            </div>
          </div>

          <p className="tool-help">This estimate applies standard AADSAS fees to every selected school and assumes {money(values.costPlanning.supplementalFeeAverage.value)} in supplemental fees per school. It does not use individual school fees or account for other application services, discounts, or fee assistance. DAT, preparation, and travel costs are separate. <Link href="/cost-planner">Build a fuller budget</Link>.</p>
          <SchoolDataNotes />
          {selected.length ? (
            <div className="shortlist-grid">
              {selected.map((school) => {
                const tier = state.schoolTierById[school.id];
                return (
                  <article key={school.id} className="shortlist-card">
                    <div className="shortlist-card-heading">
                      <div>
                        <span>{school.region}</span>
                        <h3>{school.schoolName}</h3>
                        <p>{school.location}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${school.schoolName}`}
                        onClick={() =>
                          setState((current) => ({
                            ...current,
                            shortlistedSchoolIds: current.shortlistedSchoolIds.filter(
                              (id) => id !== school.id,
                            ),
                          }))
                        }
                      >
                        <X size={17} />
                      </button>
                    </div>
                    <div className="shortlist-stats">
                      <span>
                        <small>Reported GPA</small>
                        <SchoolValue value={school.gpaAverage} />
                      </span>
                      <span>
                        <small>Reported DAT</small>
                        <SchoolValue value={school.datAverage} />
                      </span>
                      <span>
                        <small>Tuition</small>
                        <SchoolValue value={school.tuitionFees} />
                      </span>
                    </div>
                    <div className="tier-selector">
                      <span>Your working category</span>
                      <p className="tool-help">Relative to comparable reported averages: reach = below, target = close, baseline = above. Leave unclassified when data are missing. These labels do not predict admission.</p>
                      <div>
                        {(["reach", "target", "baseline"] as SchoolTier[]).map((value) => (
                          <button
                            type="button"
                            key={value}
                            className={tier === value ? `active ${value}` : value}
                            onClick={() => setTier(school.id, value)}
                          >
                            {value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <label className="school-note">
                      <span>Why could this school fit?</span>
                      <textarea
                        value={state.schoolNotesById[school.id] ?? ""}
                        onChange={(event) =>
                          setState((current) => ({
                            ...current,
                            schoolNotesById: {
                              ...current.schoolNotesById,
                              [school.id]: event.target.value.slice(0, 500),
                            },
                          }))
                        }
                        placeholder="Mission, location, curriculum, cost, support, or another specific reason…"
                      />
                    </label>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="builder-empty">
              <Target size={32} />
              <h2>Add programs that fit your goals, budget, and circumstances.</h2>
              <p>
                Add programs from the search panel, then write down why each one belongs. Your list and notes stay on
                this device.
              </p>
            </div>
          )}
        </main>
      </section>
      <section className="section framework-section">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">Planning labels</span>
            <h2>Use reach, target, and baseline to review your list—not predict admission.</h2>
          </div>
          <p>
            Use these labels to check the balance of your list. Then review mission, residency preference,
            cost, location, and whether you would actually attend.
          </p>
        </div>
        <div className="framework-grid">
          <article>
            <span className="tier reach">Reach</span>
            <h3>Your numbers may be below the school&apos;s reported averages.</h3>
            <p>
              The rest of your application still matters, but avoid building a list made entirely of reach schools.
            </p>
          </article>
          <article>
            <span className="tier target">Target</span>
            <h3>Your numbers may be close to the school&apos;s reported averages.</h3>
            <p>
              These programs may form the core of your list when their mission, training, and location also fit your goals.
            </p>
          </article>
          <article>
            <span className="tier baseline">Baseline</span>
            <h3>Your numbers may be above the school&apos;s reported averages.</h3>
            <p>
              No dental school is a true safety. Keep only the programs you would be
              willing and able to attend.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

function ResourcesPage({ state }: { state: AdvisorState }) {
  const [group, setGroup] = useState("All");
  const groups = ["All", "Start", "Prepare", "Apply", "Interview", "Reference"];
  const visible = group === "All" ? routeCards : routeCards.filter((route) => route.group === group);
  return (
    <>
      <PageHero
        eyebrow="All guides and tools"
        title="Resource Library"
        description="Find guides and tools for exploring dentistry, preparing for the DAT, applying, researching schools, planning costs, and interviewing."
        meta={
          <>
            <span>
              <BookOpen size={15} /> {routeCards.length} guides and tools
            </span>
            <span>
              <Bookmark size={15} /> {state.bookmarkedGuideSlugs.length} saved
            </span>
            <span>
              <CheckCircle2 size={15} /> {state.visitedGuideSlugs.length} of {guides.length} guides visited
            </span>
          </>
        }
      />
      <section className="section resources-section" id="guide-library">
        <div className="resource-filters" role="tablist" aria-label="Resource category">
          {groups.map((label) => (
            <button
              type="button"
              key={label}
              onClick={() => setGroup(label)}
              className={group === label ? "active" : ""}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="resource-grid">
          {visible.map((route, index) => {
            const saved = state.bookmarkedGuideSlugs.includes(route.slug);
            const visited = state.visitedGuideSlugs.includes(route.slug);
            return (
              <Link href={pathFor(route.slug)} key={route.slug}>
                <span className="resource-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="resource-group">{route.group}</span>
                <h2>{route.label}</h2>
                <p>{route.description}</p>
                <span className="resource-link">
                  Open resource <ArrowRight size={16} />
                </span>
                {(saved || visited) && (
                  <span className="saved-indicator">
                    {visited ? <CheckCircle2 size={14} /> : <BookmarkCheck size={14} />}
                    {[visited && "Visited", saved && "Saved"].filter(Boolean).join(" / ")}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Why this guide exists"
        title="Guidance built to make the process more understandable"
        description="I built Predental Advisor to bring the dental school application process into one independent guide. It can help you understand each stage, ask better questions, and make informed decisions."
        meta={
          <>
            <span>
              <ShieldCheck size={15} /> Independent resource
            </span>
            <span>
              <BookOpen size={15} /> Self-guided
            </span>
          </>
        }
      />
      <section className="section about-intro">
        <div>
          <span className="eyebrow">The premise</span>
          <h2>The process is complicated. The guidance should still feel clear.</h2>
        </div>
        <p>
          Applicants often face deadlines, admissions data, policies, and conflicting advice before they
          understand how the process fits together. This site organizes that information by stage, labels
          important sources, and places limitations next to the advice they affect.
        </p>
      </section>
      <section className="section values-grid">
        {[
          {
            icon: <Compass />,
            title: "Understand the process before trying to optimize it",
            text: "Learn what the profession requires and how the application stages connect before worrying about a perfect strategy.",
          },
          {
            icon: <ShieldCheck />,
            title: "Know which information is official",
            text: "Official sources are linked, and details that can change quickly are clearly marked for you to confirm.",
          },
          {
            icon: <Target />,
            title: "Turn information into a next step",
            text: "Each guide explains the main point, why it matters, and what you can do next.",
          },
          {
            icon: <Layers3 />,
            title: "Prepare the whole applicant",
            text: "Academic preparation matters, and so do reflection, service, communication, judgment, and fit.",
          },
        ].map((value, index) => (
          <article key={value.title}>
            <span>0{index + 1}</span>
            <div className="value-icon">{value.icon}</div>
            <h2>{value.title}</h2>
            <p>{value.text}</p>
          </article>
        ))}
      </section>
      <section className="section about-disclaimer">
        <div>
          <ShieldCheck size={26} />
          <span>
            <strong>A guide to support your decisions.</strong>
            <p>
              Predental Advisor is an independent educational resource, not an admissions office, and it cannot guarantee an
              outcome. Program requirements, policies, costs, and timelines should be
              confirmed directly with official sources.
            </p>
          </span>
        </div>
        <Link className="button button-primary" href="/start-here">
          Begin the guide <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow">Page not found</span>
      <h1>That page is not part of this guide.</h1>
      <p>Return to the roadmap or use the resource library to find the guidance you need.</p>
      <div>
        <Link className="button button-primary" href="/">
          Return home
        </Link>
        <Link className="button button-ghost" href="/resources">
          Browse resources
        </Link>
      </div>
    </section>
  );
}

export default function SiteApp({ route = "" }: { route?: string }) {
  const { state, setState, hydrated } = useAdvisorState();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nodes = document.querySelectorAll(".reveal:not(.visible)");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
      );
      nodes.forEach((node) => observer.observe(node));
      return () => observer.disconnect();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    if (!hydrated || !route || !routeSet.has(route)) return;
    setState((current) => ({
      ...current,
      recentlyVisitedSlugs: [
        route,
        ...current.recentlyVisitedSlugs.filter((slug) => slug !== route),
      ].slice(0, 5),
      visitedGuideSlugs:
        guideSlugSet.has(route) && !current.visitedGuideSlugs.includes(route)
          ? [route, ...current.visitedGuideSlugs]
          : current.visitedGuideSlugs,
    }));
  }, [hydrated, route, setState]);

  let content: React.ReactNode;
  if (!route) {
    content = <HomePage state={state} setState={setState} />;
  } else if (guideBySlug[route]) {
    content = <GuidePage slug={route} state={state} setState={setState} />;
  } else if (route === "school-directory") {
    content = <DirectoryPage state={state} setState={setState} />;
  } else if (route === "school-list-builder") {
    content = <SchoolListBuilderPage state={state} setState={setState} />;
  } else if (route === "application-costs") {
    content = <ApplicationCostsPage />;
  } else if (route === "cost-planner") {
    content = <CostPlannerPage />;
  } else if (route === "resources") {
    content = <ResourcesPage state={state} />;
  } else if (route === "about") {
    content = <AboutPage />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <div className="site-root">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header route={route} onOpenSearch={() => setSearchOpen(true)} />
      <main id="main-content">{content}</main>
      <Footer />
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
