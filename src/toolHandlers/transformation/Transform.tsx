import type { BoardElement } from "../../element/element"

type Transform = 
| {
    type:"translate"
    dx:number
    dy:number
  }
| {
    type:"scale"
    scaleX:number
    scaleY:number
    originX:number
    originY:number
  }

function translateElement(
    el: BoardElement,
    dx:number,
    dy:number
):BoardElement | null{
    switch(el.type){
        case "ellipse":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
        case "rectangle":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
        case "pencil":
            return {
                ...el,
                points: el.points.map((p,i)=>
                i%2===0
                    ? p+dx
                    : p+dy
                )
            }
        case "line":
            return {
                ...el,
                points: el.points.map((p,i)=>
                i%2===0
                    ? p+dx
                    : p+dy
                )
            }
        case "arrow":
            return {
                ...el,
                points: el.points.map((p,i)=>
                i%2===0
                    ? p+dx
                    : p+dy
                )
            }
        // case "text":
        // case "diamond"
         default:
      return null;
    }
}

function scaleElement(
    el: BoardElement,
    scaleX: number,
    scaleY: number,
    ox: number,
    oy:number
):BoardElement | null {
    switch(el.type) {
        case "ellipse":
            return {
                ...el,
                radiusX: el.radiusX * scaleX,
                radiusY: el.radiusY * scaleY
            }
        case "rectangle":
            return {
                ...el,
                width: el.width * scaleX,
                height: el.height * scaleY
            }
        case "pencil":
            return {
                ...el,
                points: el.points.map((p,i)=>{
                const origin = i%2===0 ? ox : oy
                const scale = i%2===0 ? scaleX : scaleY

                return origin + (p-origin)*scale
                })
            }
        case "line":
            return {
                ...el,
                points: el.points.map((p,i)=>{
                const origin = i%2===0 ? ox : oy
                const scale = i%2===0 ? scaleX : scaleY

                return origin + (p-origin)*scale
                })
            }
        case "arrow":
            return {
                ...el,
                points: el.points.map((p,i)=>{
                const origin = i%2===0 ? ox : oy
                const scale = i%2===0 ? scaleX : scaleY

                return origin + (p-origin)*scale
                })
            }
        // case "text":
        // case "diamond"
         default:
        return null;
    }

}

export function tranformElement(
    element: BoardElement,
    transform: Transform
  ):BoardElement | null {
    switch(transform.type) {
        case "translate":
            return translateElement(element,transform.dx,transform.dy)
        case "scale":
            return scaleElement(
                element,
                transform.scaleX,
                transform.scaleY,
                transform.originX,
                transform.originY
            )
    }
  }

