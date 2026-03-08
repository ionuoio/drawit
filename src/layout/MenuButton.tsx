import { Menu } from 'lucide-react';
import DropdownMenu from './DropdownMenu';
import { useState, useRef, useEffect } from 'react';


export default function MenuButton() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    
    useEffect(()=>{
        function handleClickOutside( event : MouseEvent ) {
            if(menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);

        return ()=>{
            document.removeEventListener("mousedown", handleClickOutside);
        }
    },[]);

    return (
    <div className="absolute top-4 left-4" ref={menuRef}>
        <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200/60">
          <button 
            className="p-2.5 hover:bg-slate-100 rounded-xl transition-all active:scale-95 group"
            onClick={()=> setIsOpen(prev=>!prev)}
            >
            <Menu size={18} strokeWidth={1.5} className=" text-slate-600 group-hover:text-indigo-600" />
          </button>
        </div>
        {isOpen && <DropdownMenu/>}
      </div>

    )
}