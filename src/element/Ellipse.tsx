import { Ellipse as KonvaEllipse } from 'react-konva';
import type { EllipseElement } from './element'; 

export const Ellipse = ({ element, isSelected }: { element: EllipseElement, isSelected: boolean }) => (
  <KonvaEllipse
    id={element.id}
    x={element.x}
    y={element.y}
    radiusX={element.radiusX}
    radiusY={element.radiusY}
    scaleX={element.scaleX}
    scaleY={element.scaleY}
    rotation={element.rotation}
    stroke={element.stroke}
    strokeWidth={isSelected ? 2 : 1} // 顺便加个粗，视觉更明显
    draggable={isSelected}
  />
);