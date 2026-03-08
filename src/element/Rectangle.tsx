import { Rect } from 'react-konva';
import type { RectangleElement } from './element';

export const Rectangle = ({ element }: { element: RectangleElement }) => (
  <Rect
    x={element.x}
    y={element.y}
    width={element.width}
    height={element.height}
    stroke={element.stroke}
  />
);