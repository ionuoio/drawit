import { tranformElement } from "./transformation/Transform";
import type { BaseToolHandler } from "./BaseToolHandler";
import { getElementBBox } from "../util/getElementBBox";
import { intersect } from "../util/intersect";
import distance from "../util/distance";

type InteractionState = 
| "idle"
| "pointerDown"
| "marquee"
| "drag"
| "transform"

let startPoint: {x:number,y:number} | null = null
let interaction: InteractionState = "idle"
let downTargetId: string | null = null

export const SelectionTool: BaseToolHandler = {

    onMouseDown(e, ctx) {
      const target = e.target
      const stage = target.getStage()
      const pointer = stage?.getPointerPosition()

      if(!pointer) return
      // 如果点击的是控制点，设置状态为 transform 并直接返回，不触发后续的选择逻辑
      if (target.getParent()?.className === 'Transformer') {
        interaction = "transform"
        return
      }

      startPoint = pointer
      if(target === stage){
          console.log("onMousedown-state: idle")
        downTargetId = null
      }else{
        downTargetId = target.id() || null
      }

      interaction = "pointerDown"
    
  },
    onMouseMove(e, ctx){
      if(interaction === "idle"||interaction === "transform") return
      if(!startPoint) return
      
      const stage = e.target.getStage()
      const pointer = stage?.getPointerPosition()

      if(!pointer) return

      const pointDistance = distance(pointer.x, pointer.y, startPoint.x, startPoint.y)
      console.log("pointDistance: ", pointDistance)
      if(interaction==="pointerDown") {
        if(pointDistance < 5) return
        if(!downTargetId) {
          interaction="marquee"
           ctx.setSelection({
            selectionIds: ctx.selection?.selectionIds || [],
            selectionRect:{
              id:"selection-rect",
              type:"rectangle",
              x:startPoint.x,
              y:startPoint.y,
              width:0,
              height:0,
              stroke:"blue",
              scaleX:1,
              scaleY:1,
              rotation:0
            }
          })
        }else{
          interaction="drag"
        }
      }

      if(interaction === "marquee"){
        const x = Math.min(startPoint.x, pointer.x)
        const y = Math.min(startPoint.y, pointer.y)

        const width = Math.abs(pointer.x - startPoint.x)
        const height = Math.abs(pointer.y - startPoint.y)

        if(!ctx.selection?.selectionRect) return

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

  }
  },
  onMouseUp(e, ctx){
      const target = e.target
      const stage = target.getStage()
      console.log("mouseup interaction:", interaction)
      // 如果是 transform 结束，不做任何选择逻辑，直接回到 idle
      if (interaction === "transform") {
        interaction = "idle"
        return
      }else if(interaction === "marquee"){
        //框选完成
        const rect = ctx.selection?.selectionRect
        if(!rect) return
        
        const rectBBox = getElementBBox(rect)

        const selectedIds:string[] = []

        ctx.elements.forEach(el=>{
          const bbox = getElementBBox(el)

          if(bbox && rectBBox && intersect(rectBBox,bbox)){
            selectedIds.push(el.id)
          }
        })

        ctx.setSelection({
          selectionIds: selectedIds,
          selectionRect: null
        })
        
      }else if(interaction==="pointerDown") {
        //点击空白取消选择
        if(target===stage){
          ctx.setSelection({
            selectionIds: [],
            selectionRect: null
          })
        }else{
          const id = target.id()
        if(!id) return
        //点击已有 不变
        if(ctx.selection?.selectionIds.includes(id)){
          return
        }
        //点击单个元素 更新
          ctx.setSelection({
            selectionIds: [id],
            selectionRect: null
          })
        }
      }
      
      console.log("pointupIs: ", ctx.selection?.selectionIds)
      interaction = "idle"
      startPoint = null
      downTargetId = null
    },
    onTransformEnd(e, ctx) {
      // 1. 获取所有选中的节点
      const nodes = e.currentTarget.nodes(); 
      console.log("nodes to update:", nodes);

      if (!nodes || nodes.length === 0) return;
      // 2. 遍历每一个节点进行数据同步
      nodes.forEach((node) => {
        // 关键：使用 node.id() 获取 Konva 节点的 ID
        const id = node.id(); 
        if (!id) return;

        const el = ctx.elements.find((el) => el.id === id);
        if (!el) return;

        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        const rotation = node.rotation();

        // getClientRect 获取的是节点相对于 stage 的实际占据范围
        const box = node.getClientRect();
        const newX = node.x();
        const newY = node.y();

        // 计算中心点用于变换
        const ox = box.x + box.width / 2;
        const oy = box.y + box.height / 2;

        let result = { ...el, x: newX, y: newY };

        // 处理缩放
        if (Math.abs(scaleX - 1) > 0.001 || Math.abs(scaleY - 1) > 0.001) {
          const scaled = tranformElement(result, {
            type: "scale",
            scaleX,
            scaleY,
            originX: ox,
            originY: oy,
          });
          if (scaled) result = scaled;
        }

        // 处理旋转
        if (Math.abs(rotation) > 0.001) {
          const rotated = tranformElement(result, {
            type: "rotate",
            angle: rotation,
            originX: ox,
            originY: oy,
          });
          if (rotated) result = rotated;
        }

        // 3. 更新数据层
        ctx.updateElementById(id, () => result);

        // 4. 重要：重置 Konva 节点的变换属性
        // 因为我们已经把变换应用到数据的 width/height/rotation 上了
        // 如果不重置为 1，下次变换就会在现在的基础上翻倍
        node.scaleX(1);
        node.scaleY(1);
        node.rotation(0);
      });

      console.log("All elements updated. Current elements in ctx:", ctx.elements);
    //     const node = e.currentTarget.nodes()
    //     console.log("nodes:",node)
    //     console.log("Before transformed-element: ", ctx.elements)

    //     if(!node) return

    //     const id = node.id()
    //     console.log("transformerId:", id)
    //     if(!id) return

    //     const el = ctx.elements.find(el=>el.id===id)
    //     if(!el) return
        
    //     const scaleX = node.scaleX()
    //     const scaleY = node.scaleY()

    //     const rotation = node.rotation()

    //     const box = node.getClientRect()

    //     const newX = node.x();
    //     const newY = node.y();

    //     const ox = box.x() + box.width / 2
    //     const oy = box.y() + box.height / 2

    //     let result = { ...el, x: newX, y: newY }; // 先把位置同步了

    //     if(Math.abs(scaleX - 1) > 0.001 || Math.abs(scaleY - 1) > 0.001){
    //     const scaled = tranformElement(result,{
    //       type:"scale",
    //       scaleX,
    //       scaleY,
    //       originX:ox,
    //       originY:oy
    //     })

    //     if(scaled) result = scaled
    //   }

    //   if(Math.abs(rotation) > 0.001){
    //     const rotated = tranformElement(result,{
    //       type:"rotate",
    //       angle:rotation,
    //       originX:ox,
    //       originY:oy
    //     })

    //     if(rotated) result = rotated
    //   }

    //   ctx.updateElementById(id,()=>result)
    //   console.log("aftertransformed-element: ", ctx.elements)


    //   node.scaleX(1)
    //   node.scaleY(1)
    //   node.rotation(0)
    // },
},
}