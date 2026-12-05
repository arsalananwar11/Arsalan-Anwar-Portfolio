import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import projects from "../data/projects.json";
import certificates from "../data/certificates.json";
import leadership from "../data/leadership.json";
import research from "../data/research.json";
import { googleScholarProfileUrl } from "../data/socialLinks";
import { getImageURL } from "../utils";
import styles from "./PortfolioPages.module.css";

const workflowByProject = {
  "Inquis AI": {
    variant: "router",
    description:
      "Learner queries branch through intent routing to course support, Pinecone retrieval, or CMS knowledge, then converge on a grounded response with citations and safety checks.",
    nodes: [
      { id: "query", label: "Learner query", x: 12, y: 50, role: "input" },
      { id: "intent", label: "Intent router", x: 32, y: 50, role: "router" },
      { id: "search", label: "Pinecone retrieval", x: 54, y: 19, role: "branch" },
      { id: "course", label: "Course support", x: 54, y: 50, role: "branch" },
      { id: "cms", label: "CMS knowledge", x: 54, y: 81, role: "branch" },
      { id: "compose", label: "Grounded response", x: 75, y: 50, role: "result" },
      { id: "check", label: "Citations + safety", x: 88, y: 50, role: "safeguard" },
    ],
    edges: [
      { from: "query", to: "intent" },
      { from: "intent", to: "search" },
      { from: "intent", to: "course" },
      { from: "intent", to: "cms" },
      { from: "search", to: "compose" },
      { from: "course", to: "compose" },
      { from: "cms", to: "compose" },
      { from: "compose", to: "check" },
    ],
  },
  "Image Captioning Benchmarking using Encoder/Decoder Deep Learning Models": {
    variant: "comparison",
    description:
      "An image encoder feeds parallel GRU and LSTM captioning paths; generated captions are scored on separate metric lanes and compared.",
    nodes: [
      { id: "image", label: "Image input", x: 12, y: 50, role: "input" },
      { id: "encoder", label: "ResNeXt encoder", x: 32, y: 50, role: "model" },
      { id: "gru", label: "GRU decoder", x: 53, y: 23, role: "branch" },
      { id: "lstm", label: "LSTM decoder", x: 53, y: 77, role: "branch" },
      { id: "metricsA", label: "BLEU + METEOR", x: 73, y: 23, role: "metric" },
      { id: "metricsB", label: "ROUGE + METEOR", x: 73, y: 77, role: "metric" },
      { id: "compare", label: "Model comparison", x: 89, y: 50, role: "result" },
    ],
    edges: [
      { from: "image", to: "encoder" },
      { from: "encoder", to: "gru" },
      { from: "encoder", to: "lstm" },
      { from: "gru", to: "metricsA" },
      { from: "lstm", to: "metricsB" },
      { from: "metricsA", to: "compare" },
      { from: "metricsB", to: "compare" },
    ],
  },
  "Aqua Analytica: Water Demand Forecast Analytics": {
    variant: "forecast",
    description:
      "Historical water use fans out to ARIMA, SARIMA, and Holt-Winters forecasts; model results are compared before the selected demand outlook reaches the analytics app.",
    nodes: [
      { id: "history", label: "Water-use history", x: 12, y: 50, role: "input" },
      { id: "arima", label: "ARIMA", x: 42, y: 20, role: "model" },
      { id: "sarima", label: "SARIMA", x: 42, y: 50, role: "model" },
      { id: "holt", label: "Holt-Winters", x: 42, y: 80, role: "model" },
      { id: "selection", label: "Forecast comparison", x: 69, y: 50, role: "router" },
      { id: "dashboard", label: "Demand outlook", x: 89, y: 50, role: "result" },
    ],
    edges: [
      { from: "history", to: "arima" },
      { from: "history", to: "sarima" },
      { from: "history", to: "holt" },
      { from: "arima", to: "selection" },
      { from: "sarima", to: "selection" },
      { from: "holt", to: "selection" },
      { from: "selection", to: "dashboard" },
    ],
  },
  "Autonomous Robot Navigation using Reinforcement Learning": {
    variant: "feedback",
    description:
      "Demonstrations and sensor state inform the DQN policy, which selects a clear-path or obstacle-avoidance action; both routes feed observations back into the next decision.",
    nodes: [
      { id: "demos", label: "Intervention data", x: 13, y: 21, role: "input" },
      { id: "state", label: "Sensor state", x: 13, y: 69, role: "input" },
      { id: "policy", label: "DQN policy", x: 39, y: 47, role: "model" },
      { id: "clear", label: "Path is clear", x: 64, y: 23, role: "branch" },
      { id: "blocked", label: "Obstacle detected", x: 64, y: 73, role: "warning" },
      { id: "move", label: "Navigate", x: 88, y: 23, role: "result" },
      { id: "avoid", label: "Avoid + replan", x: 88, y: 73, role: "result" },
    ],
    edges: [
      { from: "demos", to: "policy" },
      { from: "state", to: "policy" },
      { from: "policy", to: "clear" },
      { from: "policy", to: "blocked" },
      { from: "clear", to: "move" },
      { from: "blocked", to: "avoid" },
      { from: "move", to: "state", loopY: 94 },
      { from: "avoid", to: "state", loopY: 98 },
    ],
  },
};

const featuredProjects = projects
  .filter((project) => workflowByProject[project.title])
  .map((project) => ({
    project,
    workflow: workflowByProject[project.title],
  }));

const leadershipHighlightTitles = [
  "Judge: NYU 51st Undergraduate Research Conference",
  "Graduate Adjunct Faculty, Dept. of CS",
  "Founder & Researcher",
  "Author (The Startup & Analytics Vidhya)",
];
const leadershipHighlights = leadershipHighlightTitles.map((title) =>
  leadership.find((item) => item.title === title),
);

const leadershipCategories = [
  "All",
  "Academia & Judging",
  "Speaking",
  "Community & Writing",
];

const certificationCategories = [
  "All",
  "GenAI & LLMs",
  "ML & MLOps",
  "Data & Cloud",
  "Software Engineering",
  "Professional Development",
];

function getLeadershipCategory(item) {
  if (["Judging Panel", "Teaching and Academia"].includes(item.group)) {
    return "Academia & Judging";
  }
  if (item.group === "Presentations") return "Speaking";
  return "Community & Writing";
}

function getCertificationCategory(certificate) {
  const skills = certificate.skills;
  if (skills.includes("GenAI & AI Agents")) return "GenAI & LLMs";
  if (
    skills.includes("AI/ML & Deep Learning") ||
    skills.includes("MLOps")
  ) {
    return "ML & MLOps";
  }
  if (
    skills.includes("NLP & Big Data") ||
    skills.includes("Data Analysis") ||
    /snowflake|cloud|azure|aws/i.test(certificate.title)
  ) {
    return "Data & Cloud";
  }
  if (skills.includes("Full Stack Development")) return "Software Engineering";
  return "Professional Development";
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <header className={styles.pageIntro}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.pageTitle} id="page-title">
        {title}
      </h1>
      <p className={styles.pageDescription}>{description}</p>
    </header>
  );
}

function SelectedProjectCard({ project, workflow }) {
  return (
    <article className={styles.selectedWorkCard}>
      <img
        className={styles.selectedWorkImage}
        src={getImageURL(project.imageSrc)}
        alt=""
        loading="lazy"
      />
      <div className={styles.selectedWorkContent}>
        <p className={styles.projectCategories}>{project.category.join(" · ")}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <WorkflowDiagram workflow={workflow} />
        <ul className={styles.tagList} aria-label="Technologies">
          {project.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className={styles.projectLinks}>
          {project.source && (
            <a href={project.source} target="_blank" rel="noopener noreferrer">
              Source <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Demo <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          {project.report && (
            <a href={project.report} target="_blank" rel="noopener noreferrer">
              Report <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SelectedWorkGrid() {
  return (
    <div className={styles.selectedWorkGrid}>
      {featuredProjects.map(({ project, workflow }) => (
        <SelectedProjectCard
          key={project.title}
          project={project}
          workflow={workflow}
        />
      ))}
    </div>
  );
}

function createWorkflowPath(edge, nodesById) {
  const source = nodesById[edge.from];
  const target = nodesById[edge.to];
  const sourceX = source.x * 10;
  const sourceY = source.y * 10;
  const targetX = target.x * 10;
  const targetY = target.y * 10;

  if (edge.loopY) {
    const loopY = edge.loopY * 10;
    return `M ${sourceX} ${sourceY} C ${sourceX} ${loopY}, ${targetX} ${loopY}, ${targetX} ${targetY}`;
  }

  const controlX = (sourceX + targetX) / 2;
  return `M ${sourceX} ${sourceY} C ${controlX} ${sourceY}, ${controlX} ${targetY}, ${targetX} ${targetY}`;
}

function WorkflowDiagram({ workflow }) {
  const markerId = `workflow-arrow-${useId().replace(/:/g, "")}`;
  const nodesById = Object.fromEntries(
    workflow.nodes.map((node) => [node.id, node]),
  );
  const variantClass = styles[`workflow${workflow.variant[0].toUpperCase()}${workflow.variant.slice(1)}`];

  return (
    <figure
      className={`${styles.workflowDiagram} ${variantClass}`}
      role="img"
      aria-label={workflow.description}
      tabIndex={0}
    >
      <div className={styles.workflowCanvas} aria-hidden="true">
        <svg
          className={styles.workflowEdges}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="5"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" />
            </marker>
          </defs>
          {workflow.edges.map((edge, index) => (
            <path
              key={`${edge.from}-${edge.to}`}
              className={`${styles.workflowEdge} ${
                edge.loopY ? styles.workflowFeedbackEdge : ""
              }`}
              d={createWorkflowPath(edge, nodesById)}
              markerEnd={`url(#${markerId})`}
              style={{ "--edge-index": index }}
            />
          ))}
        </svg>
        <div className={styles.workflowNodes}>
          {workflow.nodes.map((node, index) => {
            const roleClass =
              styles[
                `workflowNode${node.role[0].toUpperCase()}${node.role.slice(1)}`
              ];
            return (
              <span
                className={`${styles.workflowNode} ${roleClass}`}
                data-node-id={node.id}
                key={node.id}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  "--node-index": index,
                }}
              >
                {node.label}
              </span>
            );
          })}
        </div>
      </div>
    </figure>
  );
}

function LeadershipCard({ item, featured = false }) {
  const images = Array.isArray(item.image) ? item.image : [item.image];
  const [activeImage, setActiveImage] = useState(0);
  const [imageOpen, setImageOpen] = useState(false);
  const lightboxRef = useRef(null);
  const category = getLeadershipCategory(item);
  const moveImage = (direction) => {
    setActiveImage((current) => (current + direction + images.length) % images.length);
  };

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (imageOpen && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [imageOpen]);

  const closeImage = () => lightboxRef.current?.close();

  return (
    <article
      className={`${featured ? styles.highlightCard : styles.archiveCard} ${
        featured ? "" : styles.leadershipArchiveCard
      }`}
    >
      <div className={`${styles.leadershipMedia} ${featured ? styles.highlightMedia : ""}`}>
        <button
          className={styles.photoButton}
          type="button"
          onClick={() => setImageOpen(true)}
          aria-label={`Enlarge photo ${activeImage + 1} of ${images.length} for ${item.title}`}
          aria-haspopup="dialog"
        >
          <img
            src={getImageURL(images[activeImage])}
            alt={item.caption || item.title}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = getImageURL("leadership/default.jpg");
            }}
          />
          <span className={styles.photoEnlargeIcon} aria-hidden="true">
            <Maximize2 size={17} />
          </span>
        </button>
        {images.length > 1 && (
          <>
            <button
              className={`${styles.carouselControl} ${styles.previousControl}`}
              type="button"
              onClick={() => moveImage(-1)}
              aria-label={`Previous image for ${item.title}`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              className={`${styles.carouselControl} ${styles.nextControl}`}
              type="button"
              onClick={() => moveImage(1)}
              aria-label={`Next image for ${item.title}`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <span className={styles.slideCount} aria-live="polite">
              {activeImage + 1} / {images.length}
            </span>
          </>
        )}
      </div>
      <div className={featured ? styles.highlightContent : styles.archiveContent}>
        {!featured && <p className={styles.archiveCategory}>{category}</p>}
        <h3>{item.title}</h3>
        <p className={styles.highlightOrganization}>
          {item.organization} · {item.period}
        </p>
        <p>{item.description}</p>
      </div>
      {imageOpen && (
        <dialog
          className={styles.photoLightbox}
          ref={lightboxRef}
          aria-label={`Leadership photo: ${item.title}`}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              closeImage();
            }
          }}
          onCancel={(event) => {
            event.preventDefault();
            closeImage();
          }}
          onClose={() => setImageOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeImage();
          }}
        >
          <div className={styles.lightboxContent}>
            <button
              className={styles.lightboxClose}
              type="button"
              onClick={closeImage}
              aria-label="Close enlarged photo"
              autoFocus
            >
              <X size={21} aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  className={`${styles.carouselControl} ${styles.lightboxPrevious}`}
                  type="button"
                  onClick={() => moveImage(-1)}
                  aria-label={`Previous image for ${item.title}`}
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  className={`${styles.carouselControl} ${styles.lightboxNext}`}
                  type="button"
                  onClick={() => moveImage(1)}
                  aria-label={`Next image for ${item.title}`}
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </>
            )}
            <img
              src={getImageURL(images[activeImage])}
              alt={item.caption || item.title}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = getImageURL("leadership/default.jpg");
              }}
            />
            <p>
              {item.caption || item.title}
              {images.length > 1 && ` · ${activeImage + 1} of ${images.length}`}
            </p>
          </div>
        </dialog>
      )}
    </article>
  );
}

export function FeaturedWork() {
  return (
    <section
      className={styles.section}
      id="featured-work"
      aria-labelledby="featured-work-title"
    >
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Selected work</p>
        <h2 id="featured-work-title">
          Independent research and portfolio projects
        </h2>
        <p>
          Publicly shareable work across retrieval, computer vision,
          forecasting, and reinforcement learning.
        </p>
      </div>
      <SelectedWorkGrid />
      <div className={styles.sectionAction}>
        <a className={styles.buttonSecondary} href="/projects">
          Explore all projects <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function LeadershipHighlights() {
  return (
    <section
      className={styles.section}
      id="leadership-highlights"
      aria-labelledby="leadership-highlights-title"
    >
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Beyond delivery</p>
        <h2 id="leadership-highlights-title">
          Leadership, teaching, and technical communication
        </h2>
      </div>
      <div className={styles.highlightGrid}>
        {leadershipHighlights.map((item) => (
          <LeadershipCard item={item} featured key={item.title} />
        ))}
      </div>
      <div className={styles.sectionAction}>
        <a className={styles.buttonSecondary} href="/credentials">
          View all leadership, talks &amp; 23 certifications
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(projects.flatMap((project) => project.category))],
    [],
  );
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.category.includes(selectedCategory),
        );

  return (
    <div className={styles.page}>
      <PageIntro
        eyebrow="Personal projects"
        title="Projects"
        description="A curated archive of independently shareable personal projects. Company work is not presented as a case study."
      />
      <section className={styles.section} aria-labelledby="selected-projects-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Selected work</p>
          <h2 id="selected-projects-title">Independent projects</h2>
          <p>
            Project workflows and evaluations below are drawn from public
            portfolio records; employer systems are intentionally excluded.
          </p>
        </div>
        <SelectedWorkGrid />
      </section>

      <section className={styles.section} aria-labelledby="additional-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Earlier work</p>
          <h2 id="additional-title">Project archive</h2>
          <p>
            Forecasting, reinforcement learning, computer vision, and analytics
            projects from earlier in my career.
          </p>
        </div>
        <div className={styles.filterList} aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.filterButton} ${
                selectedCategory === category ? styles.filterButtonActive : ""
              }`}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
        <p className={styles.resultCount} aria-live="polite">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        <div className={styles.projectGrid}>
          {filteredProjects.map((project) => (
            <article className={styles.projectCard} key={project.title}>
              <img
                className={styles.projectImage}
                src={getImageURL(project.imageSrc)}
                alt=""
                loading="lazy"
              />
              <div className={styles.projectContent}>
                <p className={styles.projectCategories}>
                  {project.category.join(" · ")}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className={styles.tagList} aria-label="Technologies">
                  {project.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <div className={styles.projectLinks}>
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Demo <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Report <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ResearchPage() {
  return (
    <div className={styles.page}>
      <PageIntro
        eyebrow="Research record"
        title="Research & publications"
        description="A growing archive of papers, abstracts, authorship, conference details, and available publication links."
      />
      <ResearchPublications />
    </div>
  );
}

function ResearchPublications() {
  return (
    <section
      className={styles.section}
      id="publications"
      aria-labelledby="publications-title"
    >
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Publication archive</p>
        <h2 id="publications-title">Selected publications</h2>
        <p>
          Citation details and abstracts are listed below. Direct paper links
          are shown when available in the source records.
        </p>
        <a
          className={styles.textLink}
          href={googleScholarProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar profile <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
      <div className={styles.publicationGrid}>
        {research.map((paper) => (
          <article
            className={`${styles.publicationCard} ${
              paper.presentation ? styles.featuredPublication : ""
            }`}
            key={paper.title}
          >
            <p className={styles.archiveCategory}>
              {paper.conference} · {paper.year}
            </p>
            {paper.presentation && (
              <p className={styles.publicationBadge}>{paper.presentation}</p>
            )}
            <h3>{paper.title}</h3>
            {paper.session && (
              <p className={styles.publicationSession}>{paper.session}</p>
            )}
            <p className={paper.presentation ? styles.publicationAbstract : undefined}>
              {paper.abstract}
            </p>
            {paper.impact && (
              <div className={styles.researchImpact}>
                <h4>Research impact</h4>
                <p>{paper.impact}</p>
              </div>
            )}
            <p className={styles.publicationAuthors}>
              {paper.authors.join(", ")}
            </p>
            {paper.link && (
              <a
                className={styles.textLink}
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {paper.linkLabel || "Read publication"}{" "}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function LeadershipArchive() {
  const [category, setCategory] = useState("All");
  const filtered = leadership.filter(
    (item) => category === "All" || getLeadershipCategory(item) === category,
  );

  return (
    <section
      className={styles.section}
      id="leadership-archive"
      aria-labelledby="leadership-archive-title"
    >
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Complete archive</p>
        <h2 id="leadership-archive-title">
          Leadership, academia, speaking &amp; community
        </h2>
        <p>
          Teaching, research judging, technical talks, writing, and community
          leadership.
        </p>
      </div>
      <div className={styles.filterList} aria-label="Filter leadership entries">
        {leadershipCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={`${styles.filterButton} ${
              category === item ? styles.filterButtonActive : ""
            }`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      <p className={styles.resultCount} aria-live="polite">
        Showing {filtered.length} of {leadership.length} entries
      </p>
      <div className={styles.archiveGrid}>
        {filtered.map((item) => (
          <LeadershipCard item={item} key={item.title} />
        ))}
      </div>
    </section>
  );
}

function CertificationArchive() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = certificates.filter((certificate) => {
    const matchesCategory =
      category === "All" || getCertificationCategory(certificate) === category;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      query.length === 0 ||
      `${certificate.title} ${certificate.description} ${certificate.skills.join(" ")}`
        .toLowerCase()
        .includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      className={styles.section}
      id="certification-archive"
      aria-labelledby="certification-archive-title"
    >
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Continuous learning</p>
        <h2 id="certification-archive-title">
          Certifications &amp; professional development
        </h2>
        <p>
          Search all {certificates.length} credentials or filter by subject.
        </p>
      </div>
      <label className={styles.searchBox}>
        <Search size={18} aria-hidden="true" />
        <span className={styles.srOnly}>Search certifications</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search certification titles and topics"
        />
      </label>
      <div className={styles.filterList} aria-label="Filter certifications">
        {certificationCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={`${styles.filterButton} ${
              category === item ? styles.filterButtonActive : ""
            }`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      <p className={styles.resultCount} aria-live="polite">
        Showing {filtered.length} of {certificates.length} certifications
      </p>
      <div className={styles.certificateGrid}>
        {filtered.map((certificate) => (
          <article className={styles.certificateCard} key={certificate.title}>
            <img
              src={
                certificate.imageSrc.startsWith("http")
                  ? certificate.imageSrc
                  : getImageURL(certificate.imageSrc)
              }
              alt=""
              loading="lazy"
            />
            <div className={styles.certificateContent}>
              <p className={styles.archiveCategory}>
                {getCertificationCategory(certificate)}
              </p>
              <h3>{certificate.title}</h3>
              <p>{certificate.description}</p>
              <a
                className={styles.textLink}
                href={certificate.certificate_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View credential <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <p className={styles.emptyState}>
            No certifications match that search. Try another title or topic.
          </p>
        )}
      </div>
    </section>
  );
}

export function CredentialsPage() {
  return (
    <div className={styles.page}>
      <PageIntro
        eyebrow="The full record"
        title="Leadership & Credentials"
        description="A complete archive of my teaching, research judging, speaking, community work, and professional learning."
      />
      <LeadershipArchive />
      <CertificationArchive />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <section className={`${styles.page} ${styles.notFound}`}>
      <p className={styles.eyebrow}>404</p>
      <h1 className={styles.pageTitle} id="page-title">
        Page not found
      </h1>
      <p className={styles.pageDescription}>
        That page does not exist. Head back to the portfolio home page.
      </p>
      <a className={styles.buttonPrimary} href="/">
        Go to home <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
