import type { BoardElement } from "../../element/element"
import {rotatePoint} from "../../util/rotatePoint"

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
| {
    type: "rotate"
    angle: number
    originX: number
    originY: number
}

function translateElement(
    el: BoardElement,
    dx:number,
    dy:number
):BoardElement {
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
                x: el.x + dx,
                y: el.y + dy
            }
        case "line":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
        case "arrow":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
         case "text":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
         case "diamond":
            return {
                ...el,
                x: el.x + dx,
                y: el.y + dy
            }
         default:
      return el;
    }
}


function scaleElement(
    el: BoardElement,
    scaleX: number,
    scaleY: number,
    ox: number,
    oy:number
):BoardElement  {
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
        //  case "text": ?后面想想怎么缩放文本框

         case "diamond":
            return {
                ...el,
                width: el.width * scaleX,
                height: el.height * scaleY
            }

         default:
        return el;
    }

}

function rotateElement(
    el: BoardElement,
    angle: number,
    ox: number,
    oy:number
):BoardElement {
    switch(el.type) {
        // case "ellipse":
        case "rectangle":
            return {
                ...el,
                rotation: (el.rotation ?? 0) + angle
            }

        case "pencil":
            {
                const newPoints = [];

                for(let i=0;i<el.points.length;i+=2){
                    const x = el.points[i];
                    const y = el.points[i+1];

                    const p = rotatePoint(x,y,angle,ox,oy);

                    newPoints.push(p.x,p.y);
                }

                return {
                    ...el,
                    points:newPoints
                }
            }
            
        // case "diamond":
        // case "line":
        // case "arrow":
        // case "text":
         default:
        return el;
    }
}

export function tranformElement(
    element: BoardElement,
    transform: Transform
  ):BoardElement {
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
        case "rotate":
            return rotateElement(
                element,
                transform.angle,
                transform.originX,
                transform.originY
            )
    }
  }

