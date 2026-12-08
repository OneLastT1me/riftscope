import { cardStats } from "../mock"
import Image from "next/image";

type Props = {
    gameName: string,
    tier: string,
    winRate: number,
    KDA: number,
    csMin: number,
    tagLine: string
    actualPatch: string
}

export function ProfileCard ({winRate = 0, KDA = 0, csMin = 0, gameName, tier, actualPatch}:Props){
    const list = [winRate, KDA, csMin]
    const listState = cardStats.map((obj, i) => ({...obj,  value: list[i] ?? obj.value}))
    
    return(
         <div className="w-[clamp(320px,27.78vw,400px)] h-[353px] p-[24px] border-[1px] border-dark-teal rounded-[18px] opacity-88 bg-[#0A141D]">
            <div className="flex justify-between items-center gap-[9px] h-[23px]">
                <div className="flex items-center gap-[7px]">
                    <span className="h-[6px] w-[6px] rounded-full bg-blue" />
                    <span className="font-roboto text-[10px] font-bold text-blue">
                        MATCH INTELLIGENCE
                    </span>
                </div>
                <div className="flex flex-col  w-[89px] h-[23px] px-[6px] py-[5px] text-center rounded-[4px] border-bold border-[1px] border-yellow text-[10px] text-yellow bg-[#352D1D]">
                    <span className="font-roboto flex flex-col whitespace-nowrap">PATCH {actualPatch}</span>
                </div>
            </div>
            <div className="flex  mt-[24px] gap-[16px]">
                <div className="w-[76px] h-[76px] shrink-0 border rounded-[12px] border-blue bg-cover bg-center" style={{ backgroundImage: `url(Champion-Portrait.svg)` }}></div>
                <div className="flex flex-col gap-[5px]">
                    <span className="font-normal text-[20px] text-white">{gameName} <br /></span>
                    <span className="font-bold text-[12px] text-yellow font-roboto">{tier}<br /></span>
                    <span className="text-min-body text-[12px] font-roboto">Solo/Duo<br /></span>
                </div>
            </div>
            <div className="flex w-full h-[68px] mt-[20px]">
                {listState.map((stat, index) => (
                    <div
                        key={stat.label}
                        className={`flex flex-1 flex-col items-center justify-center font-roboto ${
                        index > 0 ? "border-l border-[#17303d]" : ""}`}
                    >
                        <span
                            className="font-roboto  text-[19px] font-bold leading-[100%] tracking-[0%]"
                            style={{ color: stat.color }}
                        >
                            {stat.label === "WIN RATE" ? stat.value + '%' : stat.value }
                        </span>
                        <span className="font-roboto mt-[9px] text-[8px] uppercase text-[#53656f] ">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>
            <div className="р-[66px] mt-[24px] rounded-[8px] border-[#123C3B] bg-[#14312F] ">
                <span className="text-min-body gap-[12px] text-[12px] flex p-[16px] !font-normal !leading-[145%]">
                    <Image
                        src="/Activity.svg"
                        alt="Activity"
                        width={15}
                        height={15}
                        className="h-auto"
                        style={{ width: "15px", height: "15px" }}
                    />
                    <p><span className="text-white">Сильна форма.</span> Ваш vision score виріс на 14% за тиждень.</p>
                </span>
            </div>
        </div>
    )
}