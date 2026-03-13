import type { BaseToolHandler } from "./BaseToolHandler";
import type { PencilElement } from "../element/element";

export const pencilTool: BaseToolHandler = {
    onMouseDown(e, ctx) {
       const pos = e.target.getStage()?.getPointerPosition();
       if(!pos) return;
       

       const element: PencilElement = {
        id: Date.now().toString(),
        type: "pencil",
        x: 0,
        y: 0,
        stroke: "black",
        points: [pos.x, pos.y]
       }

       ctx.setDrawingElement(element);

    },

    onMouseMove(e, ctx) {
        const el = ctx.drawingElement;
        if(!el || el.type!=="pencil") return;

         const pos = e.target.getStage()?.getPointerPosition();
        if (!pos) return;

        ctx.setDrawingElement({
        ...el,
        points: [...el.points, pos.x, pos.y]
        });
    },

    onMouseUp(e, ctx) {
        const el = ctx.drawingElement;
        if (!el) return;

        ctx.setElements(prev => [...prev, el]);
        ctx.setDrawingElement(null);
    },
}