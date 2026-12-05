import { ArrowUpRight } from "lucide-react";
import { getImageURL } from "../../utils";
import styles from "./Contact.module.css";

const contactMethods = [
  {
    id: "email",
    icon: "contact/emailIcon.png",
    label: "Email",
    value: "arsalan.anwar.7777@gmail.com",
    href: "mailto:arsalan.anwar.7777@gmail.com",
  },
  {
    id: "linkedin",
    icon: "contact/linkedinIcon.png",
    label: "LinkedIn",
    value: "linkedin.com/in/arsalan-anwar-ai",
    href: "https://www.linkedin.com/in/arsalan-anwar-ai",
  },
  {
    id: "github",
    icon: "contact/githubIcon.png",
    label: "GitHub",
    value: "github.com/arsalananwar11",
    href: "https://github.com/arsalananwar11",
  },
  {
    id: "leetcode",
    icon: "contact/leetcodeIcon.png",
    label: "LeetCode",
    value: "leetcode.com/arsalananwar11",
    href: "https://leetcode.com/arsalananwar11",
  },
];

export default function Contact() {
  return (
    <footer
      id="contact"
      className={styles.container}
      aria-labelledby="contact-title"
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Contact</p>
          <h2 className={styles.title} id="contact-title">
            Let&apos;s connect
          </h2>
          <p className={styles.subtitle}>
            For research collaborations, senior applied-science opportunities,
            or technical conversations, email or LinkedIn is the best way to
            reach me.
          </p>
        </div>

        <nav className={styles.contactGrid} aria-label="Contact links">
          {contactMethods.map((method) => {
            const external = method.id !== "email";
            return (
              <a
                key={method.id}
                className={styles.contactCard}
                href={method.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={`${method.label}: ${method.value}`}
              >
                <span className={styles.cardIcon} aria-hidden="true">
                  <img
                    src={getImageURL(method.icon)}
                    alt=""
                    className={styles.icon}
                  />
                </span>
                <span className={styles.cardContent}>
                  <span className={styles.methodLabel}>{method.label}</span>
                  <span className={styles.contactLink}>{method.value}</span>
                </span>
                {external && (
                  <ArrowUpRight
                    className={styles.externalIcon}
                    size={17}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
