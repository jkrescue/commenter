import { useState } from "react";

export function useDiagramViewBox(initial = { x: 0, y: 0, width: 800, height: 600 }) {
  const [viewBox, setViewBox] = useState(initial);
  const zoom = (factor) =>
    setViewBox(v => ({ ...v, width: v.width * factor, height: v.height * factor }));
  const pan = (dx, dy) => setViewBox(v => ({ ...v, x: v.x + dx, y: v.y + dy }));
  const toViewBoxString = () => `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`;
  return { viewBox, zoom, pan, toViewBoxString };
}
