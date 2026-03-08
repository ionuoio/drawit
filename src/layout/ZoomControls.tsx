import { Minus, Plus } from 'lucide-react';
import React from 'react'

export default function ZoomControls() {
    return (
      <div className='flex items-center bg-gray-200/80 backdrop-blur px-5 py-3 rounded-2xl gap-6'>
        <button className="text-xl text-gray-700">
          <Minus size={15} strokeWidth={1.5} className=" text-slate-600 group-hover:text-indigo-600" />
        </button>
            <span className="text-lg font-medium text-gray-800">51%</span>
        <button className="text-xl text-gray-700">
           <Plus size={15} strokeWidth={1.5} className=" text-slate-600 group-hover:text-indigo-600" />
        </button>
      </div>
    );
    
}