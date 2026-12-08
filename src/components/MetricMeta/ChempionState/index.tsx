
import { StateCard } from "./StateCard";
import { ChampionsTable } from "./Table";

export function ActualChempions () {
    return(
        <div className="bg-[#0A131C] p-[80px] min-h-[761px]">
            <div className="flex flex-col gap-[12px]">
                <span className="font-roboto text-[10px] font-bold leading-none text-blue leading-none uppercase">— Глобальна статистика</span>
                <span className="font-inter text-[32px] font-normal text-white">Хто керує метою зараз.</span>
                <span className="font-inter text-[14px] font-bold  text-grey">Рейтинг побудований на матчах Master+ за останні 7 днів. Дані нормалізовано за роллю та регіоном.</span>
            </div>
            <div className='flex gap-[24px]'>
                <ChampionsTable />
                <StateCard />
            </div>
        </div>
    )
}