import { Rect } from 'react-konva';
import type { RectangleElement } from './element';

export const Rectangle = ({ element, isSelected }: { element: RectangleElement, isSelected: boolean }) => {
  
  return (
  <Rect
    id={element.id}
    x={element.x}
    y={element.y}
    scaleX={element.scaleX}
    scaleY={element.scaleY}
    rotation={element.rotation}
    width={element.width}
    height={element.height}
    stroke={element.stroke}
    strokeWidth={isSelected ? 2 : 1} // 顺便加个粗，视觉更明显
    draggable={isSelected}
  />
)};