
// components/ElementRenderer.tsx
import type { BoardElement } from './element';
import { Rectangle } from './Rectangle';
import { Ellipse } from './Ellipse';
import { Pencil } from './Pencil'; 
import { Line } from './Line';
import { Arrow } from './Arrow';
import { Text } from './Text';

export const ElementRenderer = ({ element }: { element: BoardElement }) => {
  // 这里通过 switch 进行类型收窄 (Type Narrowing)
  // TS 会根据 element.type 自动知道 element 此时拥有哪些属性
  switch (element.type) {
    case 'rectangle':
      return <Rectangle element={element} />;
    case 'ellipse':
      return <Ellipse  element={element}/>
    case 'pencil':
      return <Pencil element={element}/>
    
    case 'line':
      return <Line element={element}/>
    
    case 'arrow':
      return <Arrow element={element}/>;

    case 'text':
      return <Text element={element}/>;
  
    default:
      return null;
  }
};