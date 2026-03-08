import { Stage, Layer } from 'react-konva';
import Konva from "konva"
import type { BoardElement, Tool } from '../element/element';
import { ElementRenderer } from '../element/ElementRenderer'; 
import { toolHandlers} from "../toolHandlers/toolHandlers"
import type { ToolContext } from '../toolHandlers/BaseToolHandler';

interface Props {
  elements: BoardElement[]
  drawingElement: BoardElement | null
  activeTool: Tool
  ctx: ToolContext
}

export default function CanvasBoard ({
  elements,
  drawingElement,
  activeTool,
  ctx
}: Props){

const allElements = drawingElement
    ? [...elements, drawingElement]
    : elements

 const handler = toolHandlers[activeTool]
const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
  handler.onMouseDown?.(e, ctx)
}

const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
  handler.onMouseMove?.(e, ctx)
}

const handleMouseUp = (e: Konva.KonvaEventObject<MouseEvent>) => {
  handler.onMouseUp?.(e, ctx)
}

    return (
                <div className="absolute inset-0">
                  <Stage
                      width={window.innerWidth}
                      height={window.innerHeight}
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                  >
                    <Layer>
                      {allElements?.map(element=>(<ElementRenderer key={element.id} element={element}/>))}
                    </Layer>
                  </Stage>
                </div>
    )
}