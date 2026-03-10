import type { BaseToolHandler } from "./BaseToolHandler";

export const SelectionTool: BaseToolHandler = {
    onMouseDown(e, ctx) {
      const shape = e.target;

      if(shape===e.target.getStage()) {
        ctx.setSelectedId(null)
        return
      }

      const id = shape.id();
      console.log("selected shape id :" + id);
      ctx.setSelectedId(id)
    },

    onMouseMove(e, ctx) {
       return;
    },

    onMouseUp(e, ctx) {
        return;
    },
}