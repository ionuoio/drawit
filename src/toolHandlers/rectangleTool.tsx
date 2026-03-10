import type { BaseToolHandler } from "./BaseToolHandler";
import type { RectangleElement } from "../element/element";



export const rectangleTool: BaseToolHandler = {
  onMouseDown(e, ctx){
    const pos = e.target.getStage()?.getPointerPosition();
    if(!pos) return;

    ctx.setStartPos(pos)
    console.log(pos)

    const element: RectangleElement = {
        id: Date.now().toString(),
        type: "rectangle",
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        stroke: "black"
    }

    ctx.setDrawingElement(element)

  },

  onMouseMove(e, ctx){
   const { startPos, drawingElement } = ctx;
    if (!drawingElement || !startPos || drawingElement.type !== "rectangle") return;

    const stage = e.target.getStage();
    const currentPos = stage?.getRelativePointerPosition();
    if (!currentPos) return;
    

    // --- 终极算法：动态计算左上角 ---
    const newX = Math.min(startPos.x, currentPos.x);
    const newY = Math.min(startPos.y, currentPos.y);
    const newWidth = Math.abs(currentPos.x - startPos.x);
    const newHeight = Math.abs(currentPos.y - startPos.y);

    ctx.setDrawingElement({
      ...drawingElement,
      x: newX,      // 更新起点为左上角
      y: newY,      // 更新起点为左上角
      width: newWidth,
      height: newHeight,
    });
  },

  onMouseUp(e, ctx){
    const el = ctx.drawingElement;
    if (!el) return

    ctx.setElements(prev => [...prev, el])

    ctx.setDrawingElement(null)
    ctx.setStartPos(null)
  },
  

}