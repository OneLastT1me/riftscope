import { TopBuildsCards } from "./TopBuildsCards";
import { MetaList } from "./MetaList";

export function Builds () {  
    return(
        <div className="bg-[#081018] p-[80px] min-h-[910px]">
            <div className="flex flex-col gap-[12px]">
                <span className="font-roboto text-[10px] font-bold leading-none text-blue leading-none uppercase">— Підготовка до гри</span>
                <span className="font-inter text-[32px] font-normal text-white">Білди, що конвертують перевагу.</span>
                <span className="font-inter text-[14px] font-bold  text-grey">Оптимальні предмети, руни та spells за реальними результатами поточного патчу.</span>
            </div>
            <TopBuildsCards />
            <MetaList />
        </div>

    )
}