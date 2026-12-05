import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Summary from "./components/Summary/Summary";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import TechStack from "./components/TechStack/TechStack";
import Education from "./components/Education/Education";
import {
  CredentialsPage,
  FeaturedWork,
  LeadershipHighlights,
  NotFoundPage,
  ProjectsPage,
  ResearchPage,
} from "./components/PortfolioPages";
import "./portfolio.css";

const pageMetadata = {
  "/": {
    title: "Arsalan Anwar | Senior Applied & Research Scientist",
    description:
      "Arsalan Anwar, Senior Applied & Research Scientist and Senior Data Scientist, on LLM post-training, SFT/QLoRA, vLLM inference, evaluation, A/B testing, Agentic AI and RAG.",
  },
  "/projects": {
    title: "Projects & Research | Arsalan Anwar",
    description:
      "Explore Arsalan Anwar's independently shareable personal projects and academic research in RAG, reinforcement learning, forecasting, computer vision, and model evaluation.",
  },
  "/research": {
    title: "Research & Publications | Arsalan Anwar",
    description:
      "A growing archive of Arsalan Anwar's research publications, authorship, abstracts, and available paper links.",
  },
  "/credentials": {
    title: "Leadership & Credentials | Arsalan Anwar",
    description:
      "Explore Arsalan Anwar's complete archive of academic leadership, research, speaking, community work, education, and 23 professional certifications.",
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const route = pageMetadata[pathname] ? pathname : "/not-found";
  const metadata =
    pageMetadata[route] ?? {
      title: "Page Not Found | Arsalan Anwar",
      description: "The requested page could not be found.",
    };

  useEffect(() => {
    const canonicalUrl = `https://arsalananwar.com${route === "/" ? "/" : route}`;
    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:type", "website");
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [metadata, route]);

  return (
    <>
      <Navbar />
      {route === "/" && (
        <>
          <main>
            <Summary />
            <Experience />
            <FeaturedWork />
            <LeadershipHighlights />
          </main>
          <Contact />
        </>
      )}
      {route === "/projects" && (
        <>
          <main>
            <ProjectsPage />
          </main>
          <Contact />
        </>
      )}
      {route === "/research" && (
        <>
          <main>
            <ResearchPage />
          </main>
          <Contact />
        </>
      )}
      {route === "/credentials" && (
        <>
          <main>
            <CredentialsPage />
            <Education />
            <TechStack />
          </main>
          <Contact />
        </>
      )}
      {route === "/not-found" && (
        <>
          <main>
            <NotFoundPage />
          </main>
          <Contact />
        </>
      )}
    </>
  );
}
