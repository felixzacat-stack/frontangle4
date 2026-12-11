import erModel from "./img/rs-er-model.png";

export default function Model() {
  return (
    <div style={{ margin: "30px" }}>
      <h1>Data Model</h1>
      <p className="rs-intro">
        Jobs have criteria (the rubric) and candidates. The AI's answers are stored as JSON next to the candidate.
        Corpus chunks hold the handbook text and its embedding, and are only used for retrieval.
      </p>
      <img className="model-diagram" src={erModel} alt="Resume Scanner entity-relationship diagram" />
    </div>
  );
}
