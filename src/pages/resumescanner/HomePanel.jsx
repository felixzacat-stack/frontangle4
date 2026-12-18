import { Link } from "react-router-dom";
import LiveSiteLink from "src/pages/shapeshop/LiveSiteLink";
import { DEMO_URL } from "./PageLayoutResumeScanner";
import pipeline from "./img/rs-pipeline.png";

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

      <a href={pipeline} target="_blank" rel="noreferrer" title="Open full size">
        <img
          className="model-diagram rs-pipeline"
          src={pipeline}
          alt="Resume Scanner pipeline: startup, posting a job, rubric suggestion, uploading resumes and analysis"
        />
      </a>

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
