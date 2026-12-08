import { GameState } from "@/types"
import { StateAcc } from "./StateAcc";
import { TableHistory } from "./TableHistory";

type Props = {
    wins: number,
    KDA_Avarage: number,
    csMin: number,
    visionMin: number,
    games: GameState[]
}

export default function HistoryPage ({wins, KDA_Avarage, csMin, visionMin, games}:Props) {
    return(
        <div className="bg-[#081018] p-[80px] min-h-[1163px]">
            <div className="flex flex-col gap-[12px]">
                <span className="font-roboto text-[10px] font-bold leading-none text-blue leading-none uppercase">— ПЕРСОНАЛЬНА АНАiТИКА</span>
                <span className="font-inter text-[32px] font-normal text-white">Ваші цифри. Без шуму.</span>
                <span className="font-inter text-[14px] font-bold  text-grey">Порівнюйте форму, знаходьте просідання та відстежуйте прогрес по кожній ключовій метриці.</span>
            </div>
            <StateAcc 
                wins={wins} 
                KDA_Avarage={KDA_Avarage} 
                csMin={csMin} 
                visionMin={visionMin} 
            />
            <TableHistory games={games} />
        </div>
    )
}