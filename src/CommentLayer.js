import React from "react";
export default function CommentLayer({ diagramId, viewBox, activeId }) {
  const comments = React.useMemo(() => window.commentStore.getByDiagram(diagramId), [diagramId, viewBox]);
  return (
    <svg className="comment-layer" viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}>
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10"
          refX="10" refY="5" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L10,5 L0,10 Z" fill="context-stroke" />
        </marker>
      </defs>
      {comments.map(c => {
        const { shape, text, id, stroke, strokeWidth, fill, opacity } = c;
        const common = { stroke, strokeWidth, fill, opacity: opacity || 1 };
        const highlight = id === activeId ? { stroke: "#FF9800", strokeWidth: strokeWidth + 2 } : {};
        switch (shape.type) {
          case "circle": return <circle key={id} cx={shape.cx * viewBox.width + viewBox.x} cy={shape.cy * viewBox.height + viewBox.y} r={shape.r * viewBox.width}{...common}{...highlight} fill="none" />;
          case "rect": return <rect key={id} x={shape.x1 * viewBox.width + viewBox.x} y={shape.y1 * viewBox.height + viewBox.y} width={(shape.x2-shape.x1) * viewBox.width} height={(shape.y2-shape.y1) * viewBox.height}{...common} fill={fill || "none"} />;
          case "ellipse": return <ellipse key={id} cx={shape.cx * viewBox.width + viewBox.x} cy={shape.cy * viewBox.height + viewBox.y} rx={shape.rx * viewBox.width} ry={shape.ry * viewBox.height}{...common} fill={fill || "none"} />;
          case "line": return <line key={id} x1={shape.x1 * viewBox.width + viewBox.x} y1={shape.y1 * viewBox.height + viewBox.y} x2={shape.x2 * viewBox.width + viewBox.x} y2={shape.y2 * viewBox.height + viewBox.y}{...common}{...highlight} />;
          case "arrow": return <line key={id} x1={shape.x1 * viewBox.width + viewBox.x} y1={shape.y1 * viewBox.height + viewBox.y} x2={shape.x2 * viewBox.width + viewBox.x} y2={shape.y2 * viewBox.height + viewBox.y} {...common}{...highlight} markerEnd="url(#arrow)" />;
          case "text": return <text key={id} x={shape.x * viewBox.width + viewBox.x} y={shape.y * viewBox.height + viewBox.y} fill={stroke} fontSize={shape.fontSize || 14} {...highlight}>{text}</text>;
          default: return null;
        }
      })}
    </svg>
  );
}
