import { Ellipse as KonvaEllipse } from 'react-konva';
import type { EllipseElement } from './element'; 

export const Ellipse = ({ element }: { element: EllipseElement }) => (
  <KonvaEllipse
    x={element.x}
    y={element.y}
    radiusX={element.radiusX}
    radiusY={element.radiusY}
    stroke={element.stroke}
  />
);