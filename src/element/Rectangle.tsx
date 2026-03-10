import { Rect } from 'react-konva';
import type { RectangleElement } from './element';

export const Rectangle = ({ element, isSelected }: { element: RectangleElement, isSelected: boolean }) => {
  let stroke = element.stroke;
  if(isSelected) stroke="blue";
  console.log(element.id)
  return (
  <Rect
    id={element.id}
    x={element.x}
    y={element.y}
    width={element.width}
    height={element.height}
    stroke={stroke}
    strokeWidth={isSelected ? 2 : 1} // 顺便加个粗，视觉更明显
    draggable={isSelected}
  />
)};