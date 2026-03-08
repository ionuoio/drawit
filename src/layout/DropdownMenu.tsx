 import { Download, Folder, ImageDown, Trash2 } from 'lucide-react';


const menuItems = [
    { icon: Folder, label: '打开' },
    // { type: 'separator' }, // 分割线
    { icon: Download, label: '保存到' },
    { icon: ImageDown, label: '导出图片' },
    { icon: Trash2, label: '重置画布' },
];


export default function DropdownMenu() {
    return (
        <div className="absolute mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="max-h-125 overflow-y-auto p-3 space-y-2">
            {menuItems.map((item)=>(
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 cursor-pointer transition">
                <item.icon />
                <span>{item.label}</span>
                </div> 
            ))}
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 cursor-pointer transition">
                <Download />
                <span>保存到</span>
            </div>
        </div>
    </div>
    );
}