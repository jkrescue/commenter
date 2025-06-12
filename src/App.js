import React from "react";
import DiagramCanvas from "./DiagramCanvas";

export default function App() {
  return (
    <div>
      <h1>SysML 图协同标注系统</h1>
      <DiagramCanvas diagramId="IBD_Test" />
    </div>
  );
}
