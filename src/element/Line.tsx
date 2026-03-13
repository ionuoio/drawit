import { Line as KnovaLine } from "react-konva";
import type{ LineElement } from "./element";

export const Line = ({element, isSelected}:{element : LineElement, isSelected: boolean}) => (
  <KnovaLine
      id={element.id}
      x={element.x}
      y={element.y}
      scaleX={element.scaleX}
      scaleY={element.scaleY}
      rotation={element.rotation}
      draggable={isSelected}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={2}
      tension={0.5}
      lineCap="round"
      lineJoin="round"
  />
);