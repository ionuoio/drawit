import { Stage, Layer, Transformer } from 'react-konva';
import Konva from "konva"
import type { BoardElement, Tool, TextElement } from '../element/element';

import { ElementRenderer } from '../element/ElementRenderer'; 
import { toolHandlers} from "../toolHandlers/toolHandlers"
import type { ToolContext } from '../toolHandlers/BaseToolHandler';

import { Rectangle } from '../element/Rectangle';

import { useEffect, useRef } from 'react';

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

const transformerRef = useRef<any>(null)

useEffect(()=>{
  console.log("selectionIds:", ctx.selection?.selectionIds)
  const tr = transformerRef.current;

  if(!tr) return;

  const stage = transformerRef.current?.getStage();
  if(!stage) return;

  const nodes = ctx.selection?.selectionIds
  .map(id => stage.findOne(`#${id}`)).filter(Boolean)

  tr.nodes(nodes)

  tr.getLayer()?.batchDraw()

},[ctx.selection?.selectionIds])

const allElements = drawingElement
    ? [...elements, drawingElement]
    : elements

const handler = toolHandlers[activeTool]
const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
  if (ctx.editingText) {
    finishText();
    return; // 结束逻辑，不要再触发 toolHandler
  }
    console.log("handelmousedown!")
  handler.onMouseDown?.(e, ctx)
}

const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
  if (ctx.editingText) return
  handler.onMouseMove?.(e, ctx)
}

const handleMouseUp = (e: Konva.KonvaEventObject<MouseEvent>) => {
  if (ctx.editingText) return
  handler.onMouseUp?.(e, ctx)
}

const handelDragEnd = (e: Konva.KonvaEventObject<MouseEvent>) => {
  if (ctx.editingText) return
  handler.onDragEnd?.(e, ctx);
}

const handelTransformEnd = (e: Konva.KonvaEventObject<MouseEvent>) => {
  if (ctx.editingText) return
  handler.onTransformEnd?.(e, ctx);
}

function finishText(){
  console.log("finishText!")
  const editingText = ctx.editingText;
  if(!editingText|| editingText.text.trim()==="") {
    ctx.setEditingText(null);
    return;
  }

  console.log(ctx.elements)

  const textElement:TextElement = {
      id: crypto.randomUUID(),
      type: "text",
      x: editingText.x,
      y: editingText.y,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      text: editingText.text,
      fontSize: 25,
      stroke: "black"
    }

  ctx.setElements(prev => [
    ...prev, textElement
  ])

  ctx.setEditingText(null)

}
console.log("render", ctx.editingText)



    return (
                <div 
                  className="relative w-full h-full overflow-hidden bg-gray-50"
                  >
                  <Stage
                      width={window.innerWidth}
                      height={window.innerHeight}
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onDragEnd={handelDragEnd}
                  >
                    <Layer>
                      {allElements?.map(element=>(
                        <ElementRenderer key={element.id} element={element} selection= {ctx.selection}/>
                        )
                      )}
                      {ctx.selection?.selectionRect && (
                        <Rectangle
                          element={ctx.selection?.selectionRect}
                          isSelected={false}
                        />
                      )}
                      <Transformer 
                        ref={transformerRef}
                        onTransformEnd={handelTransformEnd}/>
                    </Layer>
                  </Stage>

                  {/* 将输入框放在 Stage 之后，确保它能盖在画布上 */}
                  {ctx.editingText && (
                    <textarea
                      autoFocus
                      onMouseDown={(e)=>{  console.log("handeltextmousedown!"); return e.stopPropagation()} }
                      onClick={(e)=>{console.log("handeltextclick!"); return e.stopPropagation()}}
                      style={{
                        position: "absolute",
                        left: ctx.editingText.x,
                        top: ctx.editingText.y,
                        fontSize: "25px",
                        border: "1px solid #3b82f6",
                        outline: "none",
                        background: "transparent",
                        padding: 0,
                        margin: 0,
                        zIndex: 100, // 核心：确保它在最顶层
                        resize: "both",
                        minWidth: "100px",
                      }}
                      value={ctx.editingText.text}
                      onChange={(e) => {
                        ctx.setEditingText({
                          ...ctx.editingText!,
                          text: e.target.value
                        });
                      }}
                      // onBlur={finishText}
                    />
                  )}
                </div>
    )
}