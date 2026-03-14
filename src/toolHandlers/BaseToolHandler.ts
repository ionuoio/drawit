import type { BoardElement } from "../element/element";
import type { Tool } from "../element/element";
import Konva from 'konva';
import type { SelectionState, text } from "../type";

export type ToolContext = {
  startPos: { x: number; y: number } | null;
  setStartPos: (pos: { x: number; y: number } | null) => void;
  
  elements: BoardElement[];
  setElements: React.Dispatch<React.SetStateAction<BoardElement[]>>;
  
  drawingElement: BoardElement | null;
  setDrawingElement: React.Dispatch<React.SetStateAction<BoardElement | null>>;

  activeTool: Tool;
  
  editingText: text | null;
  setEditingText: React.Dispatch<React.SetStateAction<text | null>>;

  selection: SelectionState | null;
  setSelection: (update: Partial<SelectionState> | ((prev: SelectionState) => SelectionState)) => void;

  updateElementById : (
    id: string,
    updater: (el: BoardElement) => BoardElement
  )=>void;
  
};

export type BaseToolHandler = {
    onMouseDown?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onMouseMove?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onMouseUp?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onDragEnd?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
    onTransformEnd?: (e:Konva.KonvaEventObject<MouseEvent>, ctx: ToolContext)=>void
}