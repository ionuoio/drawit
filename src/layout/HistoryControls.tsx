import { Redo2, Undo2} from 'lucide-react';


export default function HistoryControls() {
    return (
        <div className="flex items-center bg-gray-200/80 backdrop-blur px-5 py-3 rounded-2xl gap-6">
            <button className="text-gray-700">
                <Undo2 size={15} strokeWidth={1.5} className=" text-slate-600 group-hover:text-indigo-600" />
            </button>
            <button className="text-gray-400">
                <Redo2 size={15} strokeWidth={1.5} className=" text-slate-600 group-hover:text-indigo-600" />
            </button>
        </div>
    );
}