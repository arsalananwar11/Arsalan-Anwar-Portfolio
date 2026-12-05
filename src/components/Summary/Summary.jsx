import { ArrowRight, Download } from "lucide-react";
import styles from "./Summary.module.css";
import { getImageURL } from "../../utils";

const proofPoints = [
  { value: "$6M", label: "reported annual operational savings" },
  { value: "6+ yrs", label: "applied ML & data science experience" },
    { value: "∞", label: "Ideas & Energy" },
];

export default function Summary() {
  return (
    <section
      className={styles.heroSection}
      id="summary"
      aria-labelledby="hero-title"
    >
      <div className={styles.heroContent}>
        <div className={styles.heroLeft}>
          <p className={styles.heroIntro}>Arsalan Anwar</p>
          <h1 className={styles.heroName} id="hero-title">
            Senior Applied &amp; Research Scientist
          </h1>
          <h2 className={styles.heroHeadline}>
            Post-Training (SFT/QLoRA) · Evaluation &amp; A/B Testing ·
            Low-Latency Inference (vLLM) · Production Retrieval &amp; ML Systems
          </h2>
          <p className={styles.heroSummary}>
            I design
            and evaluate ML systems across retrieval, language, and computer
            vision. Over 6+ years, I have delivered systems in regulated
            clinical and manufacturing environments and academic research,
            contributing to $6M in reported annual savings and collaborative
            research impacting millions of cancer patients. 
            My work spans post-training LLMs, RAG systems, low-latency inference, and production ML pipelines.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href="/projects">
              Browse selected work <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className={styles.secondaryAction}
              href="/Arsalan_Anwar_Resume.pdf"
              download
            >
              <Download size={17} aria-hidden="true" />
              Download resume
            </a>
            <a className={styles.textAction} href="#contact">
              Contact
            </a>
          </div>
          <div className={styles.heroStatsRow} aria-label="Selected outcomes">
            {proofPoints.map((point) => (
              <div className={styles.heroStat} key={point.label}>
                <span className={styles.heroStatNumber}>{point.value}</span>
                <span className={styles.heroStatLabel}>{point.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroRight}>
          <img
            className={styles.heroImage}
            src={getImageURL("summary/Arsalan_Anwar.png")}
            alt="Arsalan Anwar"
            fetchPriority="high"
          />
          <p className={styles.heroCaption}>
            Empirical ML for high-stakes, real-world systems
          </p>
        </div>
      </div>
    </section>
  );
}
