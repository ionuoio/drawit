import type { BoardElement } from "../element/element";

export function updateElement(
    elements: BoardElement[],
    id: string,
    patch: Partial<Omit<BoardElement, "id" | "type">>
): BoardElement[] {
    return elements.map(el =>
    el.id === id
      ? { ...el, ...patch }
      : el
    )
}