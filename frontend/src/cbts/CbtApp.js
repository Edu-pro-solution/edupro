import React, { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./styles";
const Entry = React.lazy(() => import("./Entry"));

// The outer site owns the router and the React root. Keep CBT styles local.
export default function CbtsApp() {
  const host = useRef(null);
  const [target, setTarget] = useState(null);
  useLayoutEffect(() => {
    const element = host.current;
    setTarget(element.shadowRoot || element.attachShadow({ mode: "open" }));
  }, []);
  return React.createElement(
    "div",
    { ref: host, id: "edupro-cbts" },
    target &&
      createPortal(
        React.createElement(
          React.Fragment,
          null,
          React.createElement("style", null, styles),
          React.createElement(React.Suspense, {fallback: React.createElement("div", {className: "loading"}, "Opening your question bank…")}, React.createElement(Entry)),
        ),
        target,
      ),
  );
}
