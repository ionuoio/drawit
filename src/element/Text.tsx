import { Text as KnovaText } from "react-konva";
import type{ TextElement } from "./element";

export const Text = ({element, isSelected}:{element : TextElement, isSelected: boolean}) => (
  <KnovaText
    id={element.id}
    x= {element.x}
    y= {element.y}
    scaleX={element.scaleX}
    scaleY={element.scaleY}
    rotation={element.rotation}
    text= {element.text}
    fontSize= {element.fontSize}
    draggable={isSelected}
  />
);