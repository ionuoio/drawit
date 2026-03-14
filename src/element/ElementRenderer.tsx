
// components/ElementRenderer.tsx
import type { BoardElement } from './element';
import { Rectangle } from './Rectangle';
import { Ellipse } from './Ellipse';
import { Pencil } from './Pencil'; 
import { Line } from './Line';
import { Arrow } from './Arrow';
import { Text } from './Text';
import { Diamond } from './Diamond';
import type { SelectionState } from '../type';

export const ElementRenderer = ({ element, selection }: { element: BoardElement, selection:SelectionState|null }) => {
  // 这里通过 switch 进行类型收窄 (Type Narrowing)
  // TS 会根据 element.type 自动知道 element 此时拥有哪些属性
    let isSelected = false;   // 先声明一个变量，并给一个默认值

    if (selection?.selectionIds.includes(element.id)) {
      isSelected = true;      // 重新赋值，注意这里不能用 const 或 let
    }

  switch (element.type) {
    case 'rectangle':
      return <Rectangle element={element} isSelected={isSelected}/>;
    case 'ellipse':
      return <Ellipse  element={element} isSelected={isSelected}/>
    case 'pencil':
      return <Pencil element={element} isSelected={isSelected}/>
    
    case 'line':
      return <Line element={element} isSelected={isSelected}/>
    
    case 'arrow':
      return <Arrow element={element} isSelected={isSelected}/>;

    case 'text':
      return <Text element={element} isSelected={isSelected}/>;
    
    case 'diamond':
      return <Diamond element={element} isSelected={isSelected}/>;
  
    default:
      return null;
  }
};