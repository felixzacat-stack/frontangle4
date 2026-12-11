import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import candidate from "./img/rs-candidate.png";
import ranking from "./img/rs-ranking.png";
import rubric from "./img/rs-rubric.png";
import injection from "./img/rs-injection.png";
import retrieval from "./img/rs-retrieval.png";
import howItWorks from "./img/rs-how-it-works.png";
import infoScore from "./img/rs-info-score.png";
import site from "./img/rs-site.png";
import siteValues from "./img/rs-site-values.png";
import siteSearch from "./img/rs-site-search.png";

// Desktop only (1400x900, like the Shape Shop shots). Fictional data throughout: job 1 and the sample resumes.
const SECTIONS = [
  {
    id: "scanner",
    title: "Scanner",
    shots: [
      { src: ranking, alt: "Candidates ranked by weighted score, with flags and the recruiter's decision" },
      { src: candidate, alt: "Candidate detail: summary and a score per criterion, each backed by quotes" },
      { src: rubric, alt: "The job's scoring rubric, suggested by Claude from the posting and the handbook" },
      { src: injection, alt: "A PDF resume with hidden text and an instruction aimed at the AI, flagged for a human" },
      { src: retrieval, alt: "Retrieval explorer: a question, its embedding, and the closest handbook chunks" },
      { src: howItWorks, alt: "How it works: the pipeline, step by step" },
      { src: infoScore, alt: "How it works: the scoring call, with a worked example" },
    ],
  },
  {
    id: "site",
    title: "Company site (the corpus)",
    shots: [
      { src: site, alt: "Haldern Health home page (a fictional company)" },
      { src: siteValues, alt: "A values page: the behaviour a resume can show evidence of" },
      { src: siteSearch, alt: "Site search by meaning, using the same vector search" },
    ],
  },
];

export default function Screenshots() {
  const [lightbox, setLightbox] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
  }, [location.hash, location.key]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => e.key === "Escape" && setLightbox(null);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <>
      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="screenshot-category">
          <h2>{section.title}</h2>
          <div className="screenshot-grid">
            {section.shots.map((s) => (
              <figure key={s.src} className="screenshot-figure">
                <img
                  src={s.src}
                  className="screenshot-image"
                  alt={s.alt}
                  title={s.alt}
                  onClick={() => setLightbox(s)}
                />
                <figcaption className="screenshot-caption">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      {lightbox && (
        <div className="screenshot-lightbox" onClick={() => setLightbox(null)}>
          <button className="screenshot-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
            &times;
          </button>
          <img
            src={lightbox.src}
            className="screenshot-lightbox-image"
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
