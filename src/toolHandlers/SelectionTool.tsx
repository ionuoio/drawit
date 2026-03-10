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

    onDragEnd(e, ctx) {
        const node = e.target
        const id  = node.id();

        const {x, y} = node.position();

        ctx.setElements(prev=>prev.map(el => el.id === id ? {...el, x: x, y: y} : el))
        
    },
}