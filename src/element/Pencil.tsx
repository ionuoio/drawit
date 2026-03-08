import { Line } from "react-konva";
import type { PencilElement } from "./element";


export const Pencil = ({ element }: { element: PencilElement }) => {
  return (
    <Line
      points={element.points}
      stroke={element.stroke}
      strokeWidth={2}
      tension={0.5}
      lineCap="round"
      lineJoin="round"
    />
  )
};