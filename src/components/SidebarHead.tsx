import logo from '../assets/Recovery_logo.png'

export default function SidebarHead() {
    return (
        <div className="flex content-between">
            <img src={logo} className='w-[40px] h-[40px]'/>
        </div>
    )
}