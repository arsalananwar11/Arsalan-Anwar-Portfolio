import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import history from "../../data/experience.json";
import { getImageURL } from "../../utils";
import styles from "./Experience.module.css";

const monthNumbers = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function getMonthIndex(date) {
  const match = date.match(/^([A-Za-z]+),?\s+(\d{4})$/);
  if (!match) return null;
  const month = monthNumbers[match[1].slice(0, 3).toLowerCase()];
  if (month === undefined) return null;
  return Number(match[2]) * 12 + month;
}

function formatRoleDate(date) {
  if (date === "Present") return date;
  const match = date.match(/^([A-Za-z]+),?\s+(\d{4})$/);
  return match ? `${match[1].slice(0, 3)} ${match[2]}` : date;
}

function getDurationLabel(startDate, endDate) {
  const start = getMonthIndex(startDate);
  const now = new Date();
  const end =
    endDate === "Present"
      ? now.getFullYear() * 12 + now.getMonth()
      : getMonthIndex(endDate);
  if (start === null || end === null || end < start) return "";

  const totalMonths = end - start + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [];
  if (years > 0) duration.push(`${years} yr${years === 1 ? "" : "s"}`);
  if (months > 0) duration.push(`${months} mo${months === 1 ? "" : "s"}`);
  return duration.join(" ");
}

const chronologicalHistory = [...history].sort(
  (first, second) =>
    (getMonthIndex(second.startDate) ?? 0) -
    (getMonthIndex(first.startDate) ?? 0),
);

function ExperienceTimeline({ roles }) {
  return (
    <ol className={styles.timeline}>
      {roles.map((role) => (
        <li
          className={styles.timelineItem}
          key={`${role.organization}-${role.startDate}-${role.role}`}
        >
          <span className={styles.timelineMarker} aria-hidden="true" />
          <article className={styles.roleCard}>
            <div className={styles.roleHeading}>
              <div>
                <p className={styles.roleOrganization}>{role.organization}</p>
                <h3 className={styles.roleTitle}>{role.role}</h3>
              </div>
              <img
                src={getImageURL(role.imageSrc)}
                alt=""
                className={styles.companyLogo}
                loading="lazy"
              />
            </div>
            <p className={styles.roleDates}>
              <span>
                {formatRoleDate(role.startDate)} – {formatRoleDate(role.endDate)}
              </span>
              <span className={styles.roleTenure}>
                {getDurationLabel(role.startDate, role.endDate)}
              </span>
            </p>
            <ul className={styles.achievementList}>
              {role.experiences.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  const [showAdditionalRoles, setShowAdditionalRoles] = useState(false);
  const fullTimeRoles = chronologicalHistory.filter(
    (role) => role.employmentType === "Full-time",
  );
  const additionalRoles = chronologicalHistory.filter(
    (role) => role.employmentType !== "Full-time",
  );

  return (
    <section
      className={styles.container}
      id="experience"
      aria-labelledby="experience-title"
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Career progression</p>
        <h2 className={styles.title} id="experience-title">
          Full-time experience
        </h2>
        <p className={styles.subtitle}>
          Building and evaluating retrieval, language, vision, and data systems
          across enterprise analytics and regulated manufacturing.
        </p>
        <p className={styles.focusAreas}>
          <strong>Technical scope:</strong> LLM and RAG systems, vector
          retrieval, model validation, production data pipelines, computer
          vision, and traceable ML deployment in regulated environments.
        </p>
      </header>

      <ExperienceTimeline roles={fullTimeRoles} />
      {additionalRoles.length > 0 && (
        <div className={styles.additionalRoles}>
          <button
            className={styles.additionalRolesToggle}
            type="button"
            aria-expanded={showAdditionalRoles}
            aria-controls="additional-experience"
            onClick={() => setShowAdditionalRoles((show) => !show)}
          >
            <span>
              {showAdditionalRoles ? "Hide" : "Show"} internships and
              part-time roles ({additionalRoles.length})
            </span>
            {showAdditionalRoles ? (
              <Minus size={18} aria-hidden="true" />
            ) : (
              <Plus size={18} aria-hidden="true" />
            )}
          </button>
          <div id="additional-experience" hidden={!showAdditionalRoles}>
            <ExperienceTimeline roles={additionalRoles} />
          </div>
        </div>
      )}
      <p className={styles.timelineNote}>
        Tenures use inclusive calendar months from the supplied month-level
        dates. Internships and part-time appointments are available above.
      </p>
    </section>
  );
}
