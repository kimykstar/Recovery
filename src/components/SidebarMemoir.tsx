import laugh from '../assets/expressions/laugh.png';

export default function SidebarMemoir() {
    return (
        <div className="flex justify-between p-2 border border-xl rounded-xl border-yellow-200">
            <img src={laugh} className="w-[25px] h-[25px] my-auto"/>
            <p className="text-base text-gray-500">2025/12/21</p>
            <p className="border border-gray-200 rounded-md text-xs mt-auto p-1 text-gray-500">회고</p>
        </div>
    )
}