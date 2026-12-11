import { Outlet } from "react-router-dom";
import { ProjectHeader } from "src/pages/shapeshop/HeaderPanel";
import logo from "./img/rs-logo.svg";
// Same sub-site look as Shape Shop (header, carousel, screenshot grid), with the scanner's own colour.
import "src/pages/shapeshop/index.scss";
import "src/pages/shapeshop/Screenshots.scss";
import "./resumescanner.scss";

export const DEMO_URL = "https://shapeshop-aks.eastus.cloudapp.azure.com/resumescanner/";

const MENU_ITEMS = [
  { to: "/resumescanner", label: "Home" },
  {
    to: "/resumescanner/screenshots",
    label: "Screenshots",
    subItems: [
      { to: "/resumescanner/screenshots#scanner", label: "Scanner" },
      { to: "/resumescanner/screenshots#site", label: "Company site" },
    ],
  },
  { to: "/resumescanner/how-it-works", label: "How it works" },
  { to: "/resumescanner/model", label: "Model" },
  { to: "/resumescanner/contact", label: "Contact" },
];

export default function PageLayoutResumeScanner() {
  return (
    <div className="shapeshop-site resumescanner-site">
      <ProjectHeader
        title={
          <h1 className="rs-title">
            <img src={logo} alt="" width={44} height={44} />
            Resume Scanner
          </h1>
        }
        blurb="A RAG proof of concept: AI resume screening with the Claude API, embeddings and vector search."
        menuItems={MENU_ITEMS}
      />
      <div className="shapeshop-main">
        <Outlet />
      </div>
    </div>
  );
}
