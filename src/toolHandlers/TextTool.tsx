import type { BaseToolHandler } from "./BaseToolHandler";



export const TextTool: BaseToolHandler = {
  onMouseDown(e, ctx){
    if(ctx.editingText) return;

    const pos = e.target.getStage()?.getPointerPosition()
    if (!pos) return
    
    e.cancelBubble = true;

    ctx.setEditingText({
      x: pos.x,
      y: pos.y,
      text: ""
    })
  },

  onMouseMove(e, ctx){
   return;
  },

  onMouseUp(e, ctx){
   return;
    }
}