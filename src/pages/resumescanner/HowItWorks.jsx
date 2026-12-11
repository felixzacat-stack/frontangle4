// The pipeline in plain words, in the order things happen. Mirrors the scanner's own "How it works" page.
const STEPS = [
  {
    title: "Index the handbook",
    text: "At startup the company's pages are split into chunks of about 180 words. A small local model turns each chunk into 384 numbers (an embedding), stored next to the text.",
    tag: "Java, local",
  },
  {
    title: "Suggest a rubric",
    text: "The job posting is split into short queries. Each is embedded and compared with every chunk (cosine similarity); the hits are merged with Reciprocal Rank Fusion and sent to Claude with the posting.",
    tag: "Claude call",
    llm: true,
  },
  {
    title: "Upload resumes",
    text: "Text is extracted from PDF, Word or text files. Hidden text and lines aimed at an AI (prompt injection) are flagged for a human, never silently trusted.",
    tag: "Java",
  },
  {
    title: "Profile",
    text: "Claude turns each resume into an anonymised profile: skills and experience with quotes, but no name, age or photo. Scoring only ever sees this profile.",
    tag: "Claude call",
    llm: true,
  },
  {
    title: "Score",
    text: "For every criterion the closest handbook passages are retrieved, so the model knows what it means at this company. Claude scores each criterion 0 to 5, with reasons and quotes.",
    tag: "Claude call",
    llm: true,
  },
  {
    title: "Check in code",
    text: "Java computes the weighted total and must-have flags, and checks that every quote really is in the resume. People make every hiring decision.",
    tag: "Java",
  },
];

export default function HowItWorks() {
  return (
    <div style={{ margin: "30px" }}>
      <div className="rs-section">
        <h1>How it works</h1>
        <p>
          Retrieval-augmented generation (<strong>RAG</strong>) means finding the passages that matter and putting them
          into the prompt, so the model answers from your documents instead of from memory alone. Here the documents
          are a company handbook, and the questions are what each criterion of a job means at that company.
        </p>
      </div>

      <ol className="rs-steps">
        {STEPS.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className={"rs-tag" + (s.llm ? " rs-tag-llm" : "")}>{s.tag}</span>
          </li>
        ))}
      </ol>

      <div className="rs-section">
        <h2>Why it is built this way</h2>
        <ul>
          <li>
            <strong>Vector search in plain Java.</strong> Chunking, storage and cosine search are a few hundred lines
            of readable code, so every step can be inspected in the retrieval explorer.
          </li>
          <li>
            <strong>Structured outputs.</strong> Claude answers in typed JSON records, never free text that has to be
            parsed.
          </li>
          <li>
            <strong>The model scores, the code counts.</strong> Totals, flags and quote checks are deterministic, so
            the ranking can be explained.
          </li>
          <li>
            <strong>Measured, not guessed.</strong> A small gold set measures retrieval recall, so a change to the
            chunking or the queries shows whether it helped.
          </li>
          <li>
            <strong>Costs in view.</strong> Every Claude call is logged with its tokens and price, and the public demo
            has a daily budget.
          </li>
        </ul>
      </div>
    </div>
  );
}
