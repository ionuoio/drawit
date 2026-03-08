import type { BoardElement } from "../element/element";
import type { Tool } from "../element/element";
import Konva from 'konva';

export type ToolContext = {
  startPos: { x: number; y: number } | null;
  setStartPos: (pos: { x: number; y: number } | null) => void;
  
  elements: BoardElement[];
  setElements: React.Dispatch<React.SetStateAction<BoardElement[]>>;
  
  drawingElement: BoardElement | null;
  setDrawingElement: React.Dispatch<React.SetStateAction<BoardElement | null>>;

  activeTool: Tool
};

export type BaseToolHandler = {
    onMouseDown?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onMouseMove?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onMouseUp?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
}