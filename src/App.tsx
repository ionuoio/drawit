import  { useState, useMemo } from 'react';
import MenuButton from './layout/MenuButton';
import Toolbar from './layout/ToolBar';
import BottomControls from './layout/BottonControls';
import CanvasBoard from './layout/CanvasBoard';
import type { Tool } from './element/element';
import type { BoardElement } from './element/element';
import type { text, SelectionState } from './type';


function App() {
  const [activeTool, setActiveTool] = useState<Tool>("selection");

  const [startPos, setStartPos] = useState<{x:number,y:number}|null>(null)

  const [elements, setElements] = useState<BoardElement[]>([]);
  const [drawingElement, setDrawingElement] = useState<BoardElement|null>(null);

  const [editingText, setEditingText] = useState<text|null>(null)

  
  const [selection, setSelectionState] = useState<SelectionState>({
  selectionIds: [],
  selectionRect: null,
  });

  const setSelection = (
    update: Partial<SelectionState> | ((prev: SelectionState) => SelectionState)
  ) => {
    setSelectionState((prev) => {
      // 如果 update 是函数，执行它
      if (typeof update === "function") {
        return update(prev);
      }
      // 如果 update 是对象，合并它
      return { ...prev, ...update };
    });
  };

  const updateElementById = (
    id: string,  
    updater: (el:BoardElement)=>BoardElement) => {
    setElements(prev => 
      prev.map(el => 
        el.id === id 
          ? updater(el)
          : el
      )
    )
}

const toolContext = useMemo(() => ({
    startPos,
    setStartPos,
    elements,
    setElements,
    drawingElement,
    setDrawingElement,
    activeTool,
    editingText,
    setEditingText,
    selection,
    setSelection,
    updateElementById 

  }), [startPos, elements, drawingElement, activeTool, editingText, selection]);

  return (
    <div className="min-h-screen bg-gray-50 relative">
        <CanvasBoard   
        elements={elements}
        drawingElement={drawingElement}
        activeTool={activeTool}
        ctx={toolContext}
        />
        <MenuButton />
        <Toolbar activeTool={activeTool} setActiveTool={setActiveTool}/>
        <BottomControls />
    </div>

  )
}


export default App
