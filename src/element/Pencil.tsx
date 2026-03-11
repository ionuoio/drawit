import { Line } from "react-konva";
import type { PencilElement } from "./element";


export const Pencil = ({ element, isSelected }: { element: PencilElement, isSelected: boolean}) => {
  return (
    <Line
      id={element.id}
      x={element.x}
      y={element.y}
      draggable={isSelected}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={2}
      tension={0.5}
      lineCap="round"
      lineJoin="round"
    />
  )
};