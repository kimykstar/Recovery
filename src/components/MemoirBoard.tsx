import PrograssCircles from "./ProgressCircles.tsx";
import EditPageButtons from "./EditPageButtons.tsx";

export default function MemoirBoard() {

    return (
        <div className="flex-col flex-1 p-10 content-between">
            <p className="text-3xl text-center font-bold">~님 오늘 하루는 어떠셨나요?</p>
            <p className="text-center text-sm text-gray-500 mt-3">모두에겐 비밀로 할게요! 제게 맘껏 이야기해주세요.</p>
            <textarea className="resize-none border border-yellow-200 rounded-md w-full mt-20 p-3 overflow-y-auto h-100"/>
            <PrograssCircles/>
            <EditPageButtons/>
        </div>
    )
}