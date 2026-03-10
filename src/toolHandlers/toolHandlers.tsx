import type { Tool } from "../element/element";
import  {rectangleTool} from "./rectangleTool"
import { ellipseTool } from "./ellipseTool";
import type { BaseToolHandler } from "./BaseToolHandler";
import { pencilTool } from "./pencilTool";
import { LineTool } from "./LineTool";
import { ArrowTool } from "./ArrowTool";
import { TextTool } from "./TextTool";
import { SelectionTool } from "./SelectionTool";


// 定义一个空的 Handler 模板，避免写重复的 undefined
const emptyHandler: BaseToolHandler = {
  onMouseDown: () => {},
  onMouseMove: () => {},
  onMouseUp: () => {}
};

export const toolHandlers: Record<Tool, BaseToolHandler> = {
  rectangle: rectangleTool,
  ellipse: ellipseTool,
  selection: SelectionTool,
  drag: emptyHandler,
  diamond: emptyHandler,
  arrow: ArrowTool,
  line: LineTool,
  pencil: pencilTool,
  text: TextTool,
  image: emptyHandler,
  eraser: emptyHandler
};

