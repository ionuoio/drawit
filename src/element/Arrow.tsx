import { Arrow as KnovaArrow } from "react-konva";
import type{ ArrowElement } from "./element";

export const Arrow = ({element}:{element : ArrowElement}) => (
  <KnovaArrow 
      points={element.points}
      stroke={element.stroke}
      strokeWidth={2}
      pointerLength={20}
      pointerWidth={20}
      fill="black"
  />
);