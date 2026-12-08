import { PlayerState } from "./mock"
import Image from "next/image"

type Props = {
    wins: number,
    KDA_Avarage: number,
    csMin: number,
    visionMin: number,
}

export function StateAcc ({wins, KDA_Avarage, csMin, visionMin}:Props) {
    const allState = [wins, KDA_Avarage, csMin, visionMin]
    const state = PlayerState.map((obj, i) =>({...obj,  count: allState[i] ?? 0}))

    return(
        <div className="flex gap-[16px] mt-[12px]">
                {state.map((state, index) => (
                    <div key={index} className="w-[308px] h-[197px] rounded-[12px] border-[1px] p-[20px] border-[#1B3440] bg-[#0D1721]">
                        <div className="flex h-[16px] justify-between">
                            <span className="font-inter text-[12px] font-normal text-[#9CB0B3]">{state.type}</span>
                            <Image
                                src={state.url}
                                alt={state.type}
                                width={18}
                                height={18}
                                style={{ width: "18px", height: "18px" }}
                            />
                        </div>
                        <div className="mt-[16px]">
                            <span className="font-inter text-[28px] font-bold text-white leading-none tracking-[0.05em]">{state.count}</span>
                        </div>
                         <div className="mt-[16px] h-[44px] f-[260px]">
                                {/* blcok % winrate for 10 day */}
                        </div>
                        <div  className="mt-[16px]">
                            <span className="font-inter font-normal text-[10px] leading-none tracking-normal text-[#64787D]">проти попередніх 20 матчів</span>
                        </div>
                    </div>
                ))}
            </div>
    )
}