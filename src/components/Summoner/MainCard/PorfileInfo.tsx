import { Platform, SummonerInfo } from "@/types"
import Image from "next/image"

type Props ={
    summoner: SummonerInfo
    actualPatch: string
    region: Platform;
    gameName: string
    tagLine: string
    mainRole: string
    rankPosition: {
        tier: string
        leaguePoints: number
        rank: string
    }
}

export function ProfileInfo ({summoner, actualPatch, gameName, tagLine,  region, mainRole ,  rankPosition}: Props){

    return(
        <div>
            <div className="flex gap-[24px]">
                <div className="flex flex-col items-center mt-[14px]">
                    <Image 
                        src={`https://ddragon.leagueoflegends.com/cdn/${actualPatch}/img/profileicon/${summoner.profileIconId}.png`} 
                        alt={"ProfileIMg"}
                        title={"ProfileIMg"}
                        width={104}
                        height={104}
                        className="rounded-full border-4 border-[#DAB867] object-cover"
                    />
                    <div className="relative z-10 -mt-5 flex w-[65px] h-[28px] rounded-[6px] border-1 border-[#DAB867] items-center justify-center text-mono text-[13px] text-[#DAB867] text-semibold bg-[#081018]">
                        {summoner.summonerLevel}
                    </div>
                    <div className="mt-[37px]">
                        <span className="font-inter text-[12px] text-normal text-grey">
                            Оновлено 2 хв тому
                        </span>
                    </div>
                </div>
                <div>
                    <div className="flex gap-[38px] items-center">
                        <span className="font-inter text-semibold text-[42px] text-white">{gameName}</span>
                        <span className="font-inter text-normal text-[20px] text-grey">#{tagLine}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="font-inter text-normal text-[13px] text-grey">{region}&emsp;·&emsp;Рівень {summoner.summonerLevel}&emsp;·&emsp;Patch: {actualPatch}</span>
                    </div>
                    <div className="flex gap-[10px] mt-[15px]">
                        <div className="h-[36px] w-[106px] bg-[#0D1721] rounded-[8px] border-1 border-[#1B3440] flex items-center pl-[14px]">
                            <span className="font-inter font-semibold text-[12px] text-white">{mainRole === "UTILITY" ? 'SUPP' : mainRole} MAIN</span>
                        </div>
                        <div className="h-[36px] w-[184px] bg-[#0D1721] rounded-[8px] border-1 border-[#1B3440] flex items-center pl-[14px]">
                            <span className="font-inter font-semibold text-[12px] text-white">{rankPosition.tier} {rankPosition.rank} · {rankPosition.leaguePoints} LP</span>
                        </div>
                    </div>
                    <div className="flex gap-[12px] pl-[74px] mt-[29px]">
                        <button type="submit" className=" flex justify-center h-[36px] w-[136px] shrink-0 items-center gap-[10px] rounded-[13px] bg-blue px-[17px] text-[13px] font-bold text-[#060B10] cursor-pointer">
                            <span>Оновити дані</span>
                        </button>
                        <button type="submit" className=" flex justify-center h-[36px] w-[136px] shrink-0 items-center gap-[10px] rounded-[13px] bg-[#0D1721] border-1 border-[#1B3440] px-[17px] cursor-pointer">
                            <span className="font-inter text-[12px] font-semibold text-white">Поділитися ↗</span>
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}