import { Text as KnovaText } from "react-konva";
import type{ TextElement } from "./element";

export const Text = ({element}:{element : TextElement}) => (
  <KnovaText
    x= {element.x}
    y= {element.y}
    text= {element.text}
    fontSize= {element.fontSize}
  />
);