import { Lock, MousePointer2, Hand, Square, Diamond, Circle, MoveRight, LineDotRightHorizontal, Pencil, Type, Image, Eraser } from 'lucide-react';
import { Fragment } from 'react';
import type { Tool } from '../element/element';

const tools = [
        { icon: Lock, id: 'lock' },
        { icon: MousePointer2, id: 'selection' },
        { icon: Hand, id: 'drag' },
        { icon: Square, id: 'rectangle' },
        { icon: Diamond, id: 'diamond' },
        { icon: Circle, id: 'ellipse' },
        { icon: MoveRight, id: 'arrow' },
        { icon: LineDotRightHorizontal, id: 'line' },
        { icon: Pencil, id: 'pencil' },
        { icon: Type, id: 'text' },
        { icon: Image, id: 'image' },
        { icon: Eraser, id: 'eraser' },
      ]

type ToolbarProps = {
  activeTool : Tool,
  setActiveTool : (tool:Tool)=>void 
}

export default function Toolbar({
  activeTool,
  setActiveTool
}: ToolbarProps) {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2">
      <div className="flex items-center gap-1 bg-white px-3 py-2 rounded-2xl shadow border border-gray-100">
        {tools.map((item, index) => (
          <Fragment key={item.id}>
            {index === 1 && (
              <div className="w-px h-6 bg-gray-100 mx-2" />
            )}

            <button 
              className={`p-2.5 rounded-xl transition-all group active:scale-95 ${activeTool === item.id ? "bg-indigo-100" : "hover:bg-gray-100"}`}
              onClick={()=>{
                setActiveTool(item.id as Tool);
                console.log(activeTool);
                }}>
              <item.icon
                size={18}
                strokeWidth={1.5}
                className="text-gray-600 group-hover:text-indigo-600"
              />
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  )
}