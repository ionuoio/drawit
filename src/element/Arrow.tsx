import { Arrow as KnovaArrow } from "react-konva";
import type{ ArrowElement } from "./element";

export const Arrow = ({element, isSelected}:{element : ArrowElement, isSelected: boolean}) => (
  <KnovaArrow 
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
      pointerLength={20}
      pointerWidth={20}
      fill="black"
  />
);