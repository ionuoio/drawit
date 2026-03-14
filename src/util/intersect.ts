import type { Bbox } from "../type";

export function intersect(
    a: Bbox, 
    b: Bbox){
    if(!a || !b) return null

  return !(
    a.x > b.x + b.width ||
    a.x + a.width < b.x ||
    a.y > b.y + b.height ||
    a.y + a.height < b.y
  )
}