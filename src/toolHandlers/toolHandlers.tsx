import type { Tool } from "../element/element";
import  {rectangleTool} from "./rectangleTool"
import { ellipseTool } from "./ellipseTool";
import type { BaseToolHandler } from "./BaseToolHandler";
import { pencilTool } from "./pencilTool";


// 定义一个空的 Handler 模板，避免写重复的 undefined
const emptyHandler: BaseToolHandler = {
  onMouseDown: () => {},
  onMouseMove: () => {},
  onMouseUp: () => {}
};

export const toolHandlers: Record<Tool, BaseToolHandler> = {
  rectangle: rectangleTool,
  ellipse: ellipseTool,
  pointer: emptyHandler,
  drag: emptyHandler,
  diamond: emptyHandler,
  arrow: emptyHandler,
  line: emptyHandler,
  pencil: pencilTool,
  text: emptyHandler,
  image: emptyHandler,
  eraser: emptyHandler
};

