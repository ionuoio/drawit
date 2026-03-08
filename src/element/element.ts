import type {LucideIcon} from 'lucide-react'

export type Tool =
| "pointer"
| "drag"
| "rectangle"
| "diamond"
| "ellipse"
| "arrow"
| "line"
| "pencil"
| "text"
| "image"
| "eraser"

export type BoardElement =
| EllipseElement
| RectangleElement
| PencilElement
| DiamondElement
| LineElement
| ArrowElement

export type ElementType =
  | "rectangle"
  | "ellipse"
  | "pencil"
  | "diamond"
  | "line"
  | "arrow"


export interface BaseElement {
  id: string
  type: ElementType

  x: number
  y: number
  
  stroke: string

}

export interface EllipseElement extends BaseElement {
  type: "ellipse"

  radiusX: number
  radiusY: number
} 

export interface RectangleElement extends BaseElement {
  type: "rectangle",

  width: number
  height: number
}

export interface PencilElement extends BaseElement {
  type: "pencil",

  points: number[]
}

export interface DiamondElement extends BaseElement {
  type: "diamond"
  
  width: number
  height: number
}

export interface LineElement extends BaseElement {
  type: "line"

  points: number[]
}

export interface ArrowElement extends BaseElement {
  type: "arrow"

  points: number[]
}

export type ToolItem = {
  icon: LucideIcon
  id: Tool
}

