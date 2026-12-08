"use client"

import { capitalizeFirst } from "@/lib/helper";
import { championStats, rank } from "@/rateChampions";
import { useState } from "react";

export function MetaList () {
    const [selectedMode, setSelectedMode] = useState('Усі ролі');

    return(
        <div className="mt-[43px]">
                <div className="flex justify-between">
                    <div className="flex flex-row gap-[12px]">   
                        <span className="font-inter font-normal text-[20px] text-white">Meta Tierlist</span>
                        <div className="w-[93px] h-[23px] bg-[#14312F] rounded-[4px] border-1 border-green p-[5px_8px] font-robot font-bold text-[10px] text-green">
                            Master + EUW
                        </div>
                    </div>
                    <div>
                        <div className="flex gap-[6px]">
                            {['Усі ролі', 'Top', 'Jungle', 'Mid', 'ADC', 'Support'].map((mode) => (
                                <button
                                    key={mode}
                                    type="button"
                                    onClick={() => setSelectedMode(mode)}
                                    className={`h-[28px] rounded-[8px] border px-[12px] py-[8px] font-inter text-[10px] font-bold leading-none cursor-pointer transition-colors
                                        ${selectedMode === mode
                                            ? 'border-green bg-[#14312F] text-green'
                                            : 'border-dark-teal bg-[#0A131C] text-[#9CB0B3] hover:border-green'
                                        }`}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="h-[304px] w-full mt-[24px] rounded-[18px] border-1 border-[#245363] bg-[#0D1721]"> 
                    {
                        ['S+','S','A+','A'].map((tier, indexLine) => (
                            <div className="flex h-[74px]" key={indexLine}>
                                <div className="w-[84px] flex shrink-0 justify-center items-center mr-[16px]" style={{color: rank[indexLine].color , borderRightColor: rank[indexLine].color, borderRightWidth: '1px' }}>
                                    {tier}
                                </div>
                                <div className="flex flex-1 items-center gap-[8px]">
                                    {championStats.filter(champion => champion.tier === tier &&
                                        (selectedMode === 'Усі ролі' || champion.role === selectedMode)).slice(0,7).map((champion, indexItem) =>(
                                        <div className="h-26px rounded-[8px] border-1 border-1 border-[#1B3440] bg-[#111E29] p-[5px_8px]" key={indexItem}>
                                            <span className="inline-block h-[6px] w-[6px] rounded-full mr-[7px]" style={{backgroundColor: rank[indexLine].color}}/>
                                            <span className="font-inter fonr-normal text-[10px]" style={{color: rank[indexLine].color}}>{capitalizeFirst(champion.championId)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
    )
}