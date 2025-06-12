import React, { useState } from "react";
import { commentStore } from "./commentStore";

export default function CommentTool({ diagramId, viewBox, tool, stroke, strokeWidth, fill, opacity, setActiveId }) {
  const [stage, setStage] = useState(0); // 0: idle, 1: drawing
  const [startPt, setStartPt] = useState(null);

  const beginDraw = (e) => {
    const pt = e.currentTarget.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const svgPt = pt.matrixTransform(e.currentTarget.getScreenCTM().inverse());
    setStartPt({ x: svgPt.x / viewBox.width, y: svgPt.y / viewBox.height });
    setStage(1);
  };

  const endDraw = (e) => {
    if (stage === 1 && startPt) {
      const pt = e.currentTarget.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      const svgPt = pt.matrixTransform(e.currentTarget.getScreenCTM().inverse());
      const sx = startPt.x, sy = startPt.y;
      const ex = svgPt.x / viewBox.width, ey = svgPt.y / viewBox.height;
      const id = "cmt" + Date.now();
      const base = { id, diagramId, author: "me", createdAt: new Date().toISOString(), stroke, strokeWidth, fill, opacity };
      const r = Math.hypot(ex - sx, ey - sy);
      const shape = { type: "circle", cx: sx, cy: sy, r };
      commentStore.addComment({ ...base, shape, text: "" });
      setActiveId(id);
      setStage(0); // Reset to idle
    }
  };

  return (
    <svg className="comment-layer"
      viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
      onMouseDown={beginDraw}
      onMouseUp={endDraw}>
    </svg>
  );
}
