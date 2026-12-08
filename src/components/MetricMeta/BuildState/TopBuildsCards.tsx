import Image from "next/image";
import { build_mock } from "../mock";
import { capitalizeFirst } from "@/lib/helper";
import { championStats } from "@/rateChampions";

export function TopBuildsCards () {  
    return(
        <div className="flex mt-[32px] gap-[16px]">
            {championStats.sort((a,b) => b.winRate - a.winRate).slice(0,3).map((champion, i) =>(
                <div key={i} className={`h-[227px] w-[416px] rounded-[12px] border-1 border-[#1B3440] bg-[#0D1721;] p-[20px] 
                    ${i === 1 ? "max-lg:!hidden" : ""}
                    ${i === 2 ? "max-xl:!hidden" : ""}
                `}>
                    <div className="flex items-center gap-[12px]">
                        <Image
                            src='./Champion-Portrait.svg'
                            alt='Champion-Portrait'
                            width={54}
                            height={54}
                            style={{ width: "45px", height: "54px" }}
                        />
                        <div className="flex justify-between items-start flex-1 min-w-0">
                            <div className="flex flex-col font-inter font-normal">
                                <span className="text-[16px] text-white">{capitalizeFirst(champion.championId)  }</span>
                                <span className="text-[10px] text-[#64787D]">{champion.role} Ranked</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-robot font-bold text-[12px] text-green">{champion.winRate}% WR</span>
                                <span className="font-inter font-normal text-[10px] text-[#64787D]">{champion.matches} матчів</span>
                            </div>
                        </div>
                    </div>
                     <div className="mt-[8px]">
                        <span className="font-robot font-normal text-[8px] text-[#64787D] leading-none">CORE BUILD</span>
                        <div className="flex gap-[7px] mt-[8px]">
                            {build_mock[i].map((img, index) =>(
                                <Image
                                    key={index}
                                    src={img}
                                    alt={img[index]}
                                    width={40}
                                    height={40}
                                    style={{ width: "40px", height: "40px" }}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="mt-[16px] pt-[10px] border-t-1 border-t-[#1B3440] flex justify-between items-center pb-auto">
                        <div className="flex  gap-[8px]">
                            <div  className="bg-[#352D1D] rounded-[50px] w-[30px] h-[30px]"/>
                            <div className="flex flex-col">
                                <span className="font-inter font-normal text-[9px] text-[#64787D]">Основна руна</span>
                                <span className="font-inter font-bold text-[10px] text-white">Precision</span>
                            </div>
                        </div>
                        <div>
                            <Image
                                src='./mock/fire-build.svg'
                                alt='./mock/fire-build.svg'
                                width={28}
                                height={28}
                                style={{ width: "28px", height: "28px" }}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}