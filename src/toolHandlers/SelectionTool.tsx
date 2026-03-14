import { tranformElement } from "./transformation/Transform";
import type { BaseToolHandler } from "./BaseToolHandler";
import { getElementBBox } from "../util/getElementBBox";
import { intersect } from "../util/intersect";

let startPoint: {x:number,y:number} | null = null
let isMarqueeSelecting = false

export const SelectionTool: BaseToolHandler = {

    onMouseDown(e, ctx) {
      const target = e.target
      const stage = target.getStage()
      const pointer = stage?.getPointerPosition()

      if(!pointer) return

      // 点击空白 开始框选！
      if(target === stage){
        startPoint = pointer
        isMarqueeSelecting = true

        ctx.setSelection({
          selectionIds: [],
          selectionRect: {
            id: "selection-rect",
            type: "rectangle",
            x: pointer.x,
            y: pointer.y,
            width: 0,
            height: 0,
            stroke: "blue",
            scaleX:1,
            scaleY:1,
            rotation:0,
          }
          
        })
        console.log("点击到空白了！")
        return
      }

      // 点击 transformer handle
      if(target.getParent()?.className === "Transformer"){
        return
      }

      const id = target.id()
      console.log("id：", id)
      if(!id) return

      
        ctx.setSelection({
          selectionIds: [id],
          selectionRect: null
        })
    
  },
    onMouseMove(e, ctx){

    if(!isMarqueeSelecting || !startPoint) return

    const stage = e.target.getStage()
    const pointer = stage?.getPointerPosition()

    if(!pointer) return

    const x = Math.min(startPoint.x, pointer.x)
    const y = Math.min(startPoint.y, pointer.y)

    const width = Math.abs(pointer.x - startPoint.x)
    const height = Math.abs(pointer.y - startPoint.y)

      if(!ctx.selection) return

      ctx.setSelection({
        ...ctx.selection,
        selectionRect:{
          ...ctx.selection.selectionRect!,
          x,
          y,
          width,
          height
        }
      })
  },
  onMouseUp(_, ctx){
    if(!ctx.selection){
      isMarqueeSelecting = false
      startPoint = null
      return
    }

    if(!isMarqueeSelecting || !ctx.selection.selectionRect){
      isMarqueeSelecting = false
      startPoint = null
      return
    }

    const rect = ctx.selection.selectionRect

    const selectedIds: string[] = []

    ctx.elements.forEach(el=>{

      const bbox = getElementBBox(el)
      const rectBBox = getElementBBox(rect)

      if(bbox&&rectBBox&&intersect(rectBBox, bbox)){
        selectedIds.push(el.id)
      }

    })

    ctx.setSelection({
      selectionIds: selectedIds,
      selectionRect: null
    })

    startPoint = null
    isMarqueeSelecting = false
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

        const id = node.id()
        if(!id) return

        const el = ctx.elements.find(el=>el.id===id)
        if(!el) return
        
        const scaleX = node.scaleX()
        const scaleY = node.scaleY()

        const rotation = node.rotation()

        const box = node.getClientRect()

        const newX = node.x();
        const newY = node.y();

        const ox = box.x() + box.width / 2
        const oy = box.y() + box.height / 2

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