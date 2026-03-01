import { useState } from "react";
import RichTextEditor from "./components/RichTextEditor/RichTextEditor";
import ErrorBoundary from "./ErrorBoundary";
import "./App.css";

export default function App() {
  const [html, setHtml] = useState("");

  return (
    <div className="appContainer">
      <div className="appInner">
        <ErrorBoundary>
          <RichTextEditor onChange={setHtml} />
        </ErrorBoundary>

        <h3 style={{ marginTop: "24px" }}>Live HTML Output:</h3>

        <pre className="outputBox">{html}</pre>
      </div>
    </div>
  );
}