import type { BoardElement } from "../element/element"

export function getElementBBox(el: BoardElement) {

  switch(el.type){

    case "rectangle":
      return {
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height
      }
    case "diamond":
       return {
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height
      }
    

    case "ellipse":
      return {
        x: el.x,
        y: el.y,
        width: el.radiusX,
        height: el.radiusY
      }

    case "line":
      {
        const xs = el.points.filter((_,i)=> i%2===0)
        const ys = el.points.filter((_,i)=> i%2===1)

        const minX = Math.min(...xs)
        const maxX = Math.max(...xs)

        const minY = Math.min(...ys)
        const maxY = Math.max(...ys)

        return {
          x: minX,
          y: minY,
          width: maxX-minX,
          height: maxY-minY
        }

      }
    case "arrow":
       {
        const xs = el.points.filter((_,i)=> i%2===0)
        const ys = el.points.filter((_,i)=> i%2===1)

        const minX = Math.min(...xs)
        const maxX = Math.max(...xs)

        const minY = Math.min(...ys)
        const maxY = Math.max(...ys)

        return {
          x: minX,
          y: minY,
          width: maxX-minX,
          height: maxY-minY
        }

      }

    case "pencil":
       {
        const xs = el.points.filter((_,i)=> i%2===0)
        const ys = el.points.filter((_,i)=> i%2===1)

        const minX = Math.min(...xs)
        const maxX = Math.max(...xs)

        const minY = Math.min(...ys)
        const maxY = Math.max(...ys)

        return {
          x: minX,
          y: minY,
          width: maxX-minX,
          height: maxY-minY
        }

      }
      

    default:
      return null
  }
}