import React, { useRef, useState } from "react";
import { useDiagramViewBox } from "./useDiagramViewBox";
import CommentLayer from "./CommentLayer";
import CommentTool from "./CommentTool";
import CommentSidebar from "./CommentSidebar";

export default function DiagramCanvas({ diagramId }) {
  const svgRef = useRef(null);
  const { viewBox, zoom, pan, toViewBoxString } = useDiagramViewBox();
  const [tool, setTool] = useState("circle");
  const [stroke, setStroke] = useState("#f00");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [fill, setFill] = useState("transparent");
  const [opacity, setOpacity] = useState(1);
  const [activeId, setActiveId] = useState(null);

  const handleWheel = (e) => { e.preventDefault(); zoom(e.deltaY < 0 ? 0.8 : 1.25); };
  const handleMouseDown = e => {
    if (e.button !== 0) return;
    const startX = e.clientX, startY = e.clientY;
    const move = ev => pan((startX - ev.clientX) * viewBox.width / svgRef.current.clientWidth,
                          (startY - ev.clientY) * viewBox.height / svgRef.current.clientHeight);
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const comments = commentStore.getByDiagram(diagramId);

  const jumpTo = cid => {
    const c = comments.find(x => x.id === cid);
    if (c && c.shape) {
      const dx = viewBox.width * (c.shape.cx - 0.5);
      const dy = viewBox.height * (c.shape.cy - 0.5);
      pan(dx, dy);
      setActiveId(cid);
    }
  };

  return (
    <div className="diagram-wrapper">
      <div className="toolbar">
        <select value={tool} onChange={e=>setTool(e.target.value)}>
          <option value="circle">圆</option><option value="rect">矩形</option><option value="ellipse">椭圆</option>
          <option value="line">直线</option><option value="arrow">箭头</option><option value="text">文字</option>
        </select>
        <input type="color" value={stroke} onChange={e=>setStroke(e.target.value)} />
        <input type="number" min="1" max="10" value={strokeWidth} onChange={e=>setStrokeWidth(+e.target.value)} />
        <input type="color" value={fill} onChange={e=>setFill(e.target.value)} />
        <input type="range" min="0.1" max="1" step="0.1" value={opacity} onChange={e=>setOpacity(+e.target.value)} />
      </div>
      <svg ref={svgRef}
        viewBox={toViewBoxString()}
        width="100%" height="100%"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}>
        <rect x="120" y="120" width="200" height="120" stroke="#000" fill="#eee" />
        <circle cx="500" cy="300" r="60" stroke="#000" fill="#eee" />
      </svg>
      <CommentLayer diagramId={diagramId} viewBox={viewBox} activeId={activeId} />
      <CommentTool diagramId={diagramId} viewBox={viewBox} tool={tool} stroke={stroke}
        strokeWidth={strokeWidth} fill={fill} opacity={opacity} setActiveId={setActiveId} />
      <CommentSidebar comments={comments} activeId={activeId} onJump={jumpTo} />
    </div>
  );
}
