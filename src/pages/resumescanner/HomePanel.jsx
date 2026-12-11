import { Link } from "react-router-dom";
import LiveSiteLink from "src/pages/shapeshop/LiveSiteLink";
import Carousel from "src/pages/shapeshop/Carousel";
import { DEMO_URL } from "./PageLayoutResumeScanner";
import candidate from "./img/rs-candidate.png";
import ranking from "./img/rs-ranking.png";
import retrieval from "./img/rs-retrieval.png";
import injection from "./img/rs-injection.png";
import site from "./img/rs-site.png";

const IMAGES = [
  { src: candidate, alt: "A candidate's scores per criterion, each backed by quotes from the resume" },
  { src: ranking, alt: "Candidates ranked against the job's rubric, with blind review on" },
  { src: retrieval, alt: "Retrieval explorer: vector search over the company handbook" },
  { src: injection, alt: "Hidden text and prompt injection in a PDF resume, flagged for a human" },
  { src: site, alt: "The fictional company's public site, the corpus that retrieval searches" },
];

export default function HomePanel() {
  return (
    <div style={{ margin: "30px" }} className="rs-intro">
      <p>
        Resume Scanner is a proof of concept built to explore retrieval-augmented generation (<strong>RAG</strong>):
        calling an LLM API (Claude) and searching a company handbook with embeddings and a vector store. It ranks the
        resumes for a job against a rubric, with the most relevant handbook passages added to each prompt.
      </p>
      <p>
        It is set in a fictional company, Haldern Health, whose public site and intranet pages are the corpus that
        retrieval searches. All resumes in the demo are made up.
      </p>
      <ul>
        <li>React, TypeScript, Spring Boot</li>
        <li>Anthropic Java SDK (Claude, structured outputs)</li>
        <li>
          <strong>RAG</strong>: local embeddings, vector search, query decomposition
        </li>
        <li>Prompt-injection checks, anonymised scoring</li>
      </ul>

      <div className="rs-carousel">
        <Carousel images={IMAGES} />
      </div>

      <p>
        See <Link to="/resumescanner/how-it-works">how it works</Link>, browse the{" "}
        <Link to="/resumescanner/screenshots">screenshots</Link>, or try it yourself.
      </p>
      <p>
        <LiveSiteLink href={DEMO_URL}>Try the live demo on Azure</LiveSiteLink>
      </p>
    </div>
  );
}
