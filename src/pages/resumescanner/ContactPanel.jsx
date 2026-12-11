import LiveSiteLink from "src/pages/shapeshop/LiveSiteLink";
import { DEMO_URL } from "./PageLayoutResumeScanner";

export default function ContactPanel() {
  return (
    <div style={{ margin: "30px" }}>
      <p>
        Interested in RAG or LLM features for your own application, or want to talk about how this one is built? Get
        in touch.
      </p>
      <ul>
        <li>
          Email: <a href="mailto:oliver.f.watkins@gmail.com">oliver.f.watkins@gmail.com</a>
        </li>
        <li>
          <LiveSiteLink href={DEMO_URL}>Live demo</LiveSiteLink>
        </li>
      </ul>
    </div>
  );
}
