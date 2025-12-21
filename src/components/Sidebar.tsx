import SidebarHead from './SidebarHead.tsx';
import SidebarMemoir from './SidebarMemoir.tsx';

export default function Sidebar() {
    return (
        <div className="w-[248px] h-screen brder border-yellow-200 bg-yellow-50 flex-col">
            <SidebarHead/>
            <SidebarMemoir/>
        </div>
    )
}