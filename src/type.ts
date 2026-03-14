import type { RectangleElement } from "./element/element"

export type text = {
    x: number
    y: number
    text: string
  }

  export type SelectionState = {
    selectionIds: string[]
    selectionRect: RectangleElement | null
  }

  export type Bbox = {
    x: number,
    y: number,
    width: number,
    height: number
  }