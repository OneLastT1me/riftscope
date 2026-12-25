import Link from "next/link";
import Image from "next/image"

type ChampionMastery = {  
    championId: number
    championLevel: number
    championPoints: number
    name: string
}

type Props = {
  chempions: ChampionMastery[];
  actualPatch: string
};

export function Mastery ({chempions, actualPatch}: Props) {

    return(
        <div className="h-[220px] bg-[#0A131C] p-[30px_80px] flex gap-[41px]">
            <div className="py-[5px_9px] flex flex-col">
                <span className="font-inter font-semibold text-[24px] text-white">Твій чемпіонський пул</span>
                <span className="font-inter font-normal text-[13px] text-grey mt-[8px]">Топ-3 за кількістю матчів</span>
                <span className="font-inter font-normal text-[12px] text-grey mt-[7px]">Усі режими · сезон 2026</span>
                <span className="font-robot font-bold text-[10px] text-yellow mt-[48px]"><Link href="">МАЙСТЕРНІСТЬ ЧЕМПІОНІВ</Link></span>
            </div>
            <div className="flex gap-[16px]">
                {
                    chempions.map((champion, index) => (
                        <div key={index} className={`w-[304px] h-[160px] flex gap-[18px] rounded-[12px] border-1 border-[#1b3440] p-[22px_19px] hover:border-green  
                                ${index === 1 ? "max-lg:!hidden" : ""}
                                ${index === 2 ? "max-xl:!hidden" : ""}`
                            }>
                            <div className="flex flex-col items-center mt-[10px]">
                                <Image 
                                    src={`https://ddragon.leagueoflegends.com/cdn/${actualPatch}/img/champion/${champion.name.replace(/[^a-zA-Z]/g,"").toLowerCase().replace(/^./, char => char.toUpperCase())}.png`} 
                                    alt={"ProfileIMg"}
                                    title={"ProfileIMg"}
                                    width={77}
                                    height={77}
                                    className="rounded-full border-2 border-yellow object-cover"
                                />
                                <span className="font-robot font-bold text-[11px] text-yellow mt-[9px]"># {index + 1}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-inter font-semibold text-[20px] text-white">{champion.name}</span>
                                <span className="font-robot font-bold text-[18px] text-yellow  mt-[8px]">{champion.championPoints.toLocaleString("ru-RU")}</span>
                                <span className="font-inter font-normal text-[11px] text-grey mt-[4px]">очок майстерності</span>
                                <span className="font-inter font-normal text-[11px] text-grey  mt-[21px]">{champion.championLevel} lvl champion</span>
                            </div>
                        </div>
                    ))
                }                
            </div>
        </div>
    )
}