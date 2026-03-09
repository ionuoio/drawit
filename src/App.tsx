import  { useState, useMemo } from 'react';
import MenuButton from './layout/MenuButton';
import Toolbar from './layout/ToolBar';
import BottomControls from './layout/BottonControls';
import CanvasBoard from './layout/CanvasBoard';
import type { Tool } from './element/element';
import type { BoardElement } from './element/element';
import type { text } from './type';


function App() {
  const [activeTool, setActiveTool] = useState<Tool>("pointer");

  const [startPos, setStartPos] = useState<{x:number,y:number}|null>(null)

  const [elements, setElements] = useState<BoardElement[]>([]);
  const [drawingElement, setDrawingElement] = useState<BoardElement|null>(null);

  const [editingText, setEditingText] = useState<text|null>(null)

const toolContext = useMemo(() => ({
    startPos,
    setStartPos,
    elements,
    setElements,
    drawingElement,
    setDrawingElement,
    activeTool,
    editingText,
    setEditingText
  }), [startPos, elements, drawingElement, activeTool, editingText]);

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
