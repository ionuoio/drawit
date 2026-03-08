import type { BaseToolHandler } from "./BaseToolHandler";
import type { ArrowElement } from "../element/element";
import distance from '../util/distance'

export const ArrowTool: BaseToolHandler = {
    onMouseDown(e, ctx) {
       const pos = e.target.getStage()?.getPointerPosition();
       if(!pos) return;

       ctx.setStartPos({x: pos.x,  y: pos.y})
       console.log(pos)

    },

    onMouseMove(e, ctx) {
        const pos = e.target.getStage()?.getPointerPosition();
        const startPos = ctx.startPos;
        if (!pos || !startPos) return;
        

        const d = distance(pos.x, pos.y, startPos.x, startPos.y);

        // 如果还没开始画，且移动距离太小，直接返回
        if (!ctx.drawingElement && d < 10) return;

        // 只有超过 10 像素了，才开始创建或更新
        const element: ArrowElement = {
            id: ctx.drawingElement?.id || Date.now().toString(),
            type: "arrow",
            x: startPos.x,
            y: startPos.y,
            stroke: "black",
            // 保持 points 只有四个值：[起点X, 起点Y, 当前末尾X, 当前末尾Y]
            points: [startPos.x, startPos.y, pos.x, pos.y]
        };

        ctx.setDrawingElement(element);
        
    },

    onMouseUp(e, ctx) {
        const el = ctx.drawingElement;
        if (el) {
            ctx.setElements(prev => [...prev, el]);
            ctx.setDrawingElement(null);
        };

        ctx.setStartPos(null)

        
    
    },
}