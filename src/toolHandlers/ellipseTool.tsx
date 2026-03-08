import type { BaseToolHandler } from "./BaseToolHandler";
import type { EllipseElement } from "../element/element";

export const ellipseTool: BaseToolHandler = {
    onMouseDown(e, ctx) {
            const pos = e.target.getStage()?.getPointerPosition();
            if(!pos) return;
        
            ctx.setStartPos(pos)
        
            const element: EllipseElement  = {
                id: Date.now().toString(),
                type: "ellipse",
                x: pos.x,
                y: pos.y,
                radiusX: 0,
                radiusY: 0,
                stroke: "black"
            }
        
            ctx.setDrawingElement(element)
    },

    onMouseMove(e, ctx) {
        const { startPos, drawingElement } = ctx;
        if (!drawingElement || !startPos || drawingElement.type !== "ellipse") return;

        const stage = e.target.getStage();
        const currentPos = stage?.getRelativePointerPosition();
        if (!currentPos) return;
        // 1. 计算圆心：永远在起点和当前点的中点
        const centerX = (startPos.x + currentPos.x) / 2;
        const centerY = (startPos.y + currentPos.y) / 2;

        // 2. 计算半径：总长度的一半
        const radiusX = Math.abs(currentPos.x - startPos.x) / 2;
        const radiusY = Math.abs(currentPos.y - startPos.y) / 2;

        console.log("centerX: "+ centerX )
        console.log("centerY: "+ centerY )

        ctx.setDrawingElement({
        ...drawingElement,
        x: centerX,      
        y: centerY,      
        radiusX: radiusX,
        radiusY: radiusY,
        });
    },

    onMouseUp(e, ctx) {
    const el = ctx.drawingElement;
    if (!el) return

    ctx.setElements(prev => [...prev, el])

    ctx.setDrawingElement(null)
    ctx.setStartPos(null)
    }
}