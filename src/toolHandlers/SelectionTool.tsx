import { tranformElement } from "./transformation/Transform";
import type { BaseToolHandler } from "./BaseToolHandler";

export const SelectionTool: BaseToolHandler = {
    onMouseDown(e, ctx) {
      const shape = e.target;

      console.log("shape : ", shape , " target: ", e.target.getStage())

      if(shape===e.target.getStage()) {
        ctx.setSelectedId(null)
        return
      }

      const id = shape.id();
      console.log("selected shape id :" + id);
      ctx.setSelectedId(id)
    },

    onDragEnd(e, ctx) {
        const node = e.target
        const id  = node.id();

        const newX = node.x(); 
        const newY = node.y();

        const el = ctx.elements.find(el=>el.id===id)
        if(!el) return;

        const dx = newX - el.x;
        const dy = newY - el.y;

        const result = tranformElement(el, {
          type: "translate",
          dx,
          dy
        });

        if(!result) return;
        console.log(result)

        ctx.updateElementById(id, (el)=>el.id===id ? result : el);
    },
}