import logo from '../assets/Recovery_logo.png'
import close_btn from '../assets/close.png';

export default function SidebarHead() {
    return (
        <div className="flex justify-between border-b border-gray-300">
            <img src={logo} className='w-[40px] h-[40px]'/>
            <p className="my-auto">Recovery</p>
            <img src={close_btn} className='w-[30px] h-[30px] my-auto' />
        </div>
    )
}