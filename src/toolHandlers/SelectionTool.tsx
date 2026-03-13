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

      // 点击 transformer 或 anchor
      if(shape.getParent()?.className === "Transformer"){
        return
      }

      const id = shape.id();

      console.log("selected shape id :" , id);
      ctx.setSelectedId(id)
    },

    onDragEnd(e, ctx) {
        const node = e.target
        console.log("ondragend node", node)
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
    onTransformEnd(e, ctx) {
        const node = e.currentTarget.nodes()
        console.log("nodes:",node)
        if(!node) return
        const id = ctx.selectedId
        if(!id) return

        const el = ctx.elements.find(el=>el.id===id)
        if(!el) return
        
        const scaleX = node.scaleX
        const scaleY = node.scaleY

        const rotation = node.rotation

        const box = node.getClientRect

        const newX = node.x;
        const newY = node.y;

        const ox = box.x + box.width / 2
        const oy = box.y + box.height / 2

        let result = { ...el, x: newX, y: newY }; // 先把位置同步了

        if(Math.abs(scaleX - 1) > 0.001 || Math.abs(scaleY - 1) > 0.001){
        const scaled = tranformElement(result,{
          type:"scale",
          scaleX,
          scaleY,
          originX:ox,
          originY:oy
        })

        if(scaled) result = scaled
      }

      if(Math.abs(rotation) > 0.001){
        const rotated = tranformElement(result,{
          type:"rotate",
          angle:rotation,
          originX:ox,
          originY:oy
        })

        if(rotated) result = rotated
      }

      ctx.updateElementById(id,()=>result)

      node.scaleX(1)
      node.scaleY(1)
      node.rotation(0)
    },
}