"use client";

import { Platform } from "@/types";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
    gameName: string,
    tagLine: string
    actualPatch: string
}

export default function SearchBar ({gameName, tagLine, actualPatch}:Props){
    const router = useRouter();
    const [riotId, setRiotId] = useState(`${gameName}#${tagLine}`);
    const [platform, setPlatform] = useState<Platform>("EUW1");
    const [loading, setLoading] = useState(false);

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const [gameName, tagLine] = riotId.split("#");

        if (!gameName || !tagLine) return;

        try{
            router.push(`/summoner/${platform}/${encodeURIComponent(`${gameName}~${tagLine}`)}`);
        } catch (error) {
            throw new Error(`${error}`);
        } finally {
            setLoading(false);
        }
    };

    return(
        <div className="w-[clamp(500px,50vw,720px)] h-[368px]">
            <div className="flex items-center gap-[9px] px-[11px] py-[7px] w-fit border-[1px] border-solid rounded-[999px] border-dark-teal bg-[#0b181e]">
                <span className="h-[6px] w-[6px] rounded-full bg-yellow" />
                <span className="font-roboto text-[10px] font-bold leading-none text-yellow">
                    ДАНІ ОНОВЛЕНО 4 ХВ ТОМУ · PATCH {actualPatch}
                </span>
            </div>
            <div className="mt-[24px] text-body">
                <span className="font-normal leading-[102%] text-[58px] text-white">Бач гру глибше.<br /></span>
                <span className="font-normal leading-[102%] text-[58px] text-blue">Перемагай точніше.<br /></span>
                <span className="mt-[26px] inline-block text-min-body text-[16px] !leading-[165%]">RiftScope перетворює кожен матч на зрозумілий план дій: актуальна мета,<br /> персональні KPI, білди та рішення, що реально впливають на результат.</span>
            </div>
            <form 
                onSubmit={handleSubmit}
                className="mt-[24px] flex justify-between h-[60px] w-full max-w-[650px] items-center gap-[12px] rounded-[12px] border  border border-dark-teal pr-[8px] pl-[18px]">
                <Image
                    src="/Search.svg"
                    alt="IconSearch"
                    width={19}
                    height={19}
                    style={{ width: "19px", height: "19px" }}
                />
                <div className="flex min-w-0 flex-1 flex-col">
                    <input
                        type="text"
                        value={riotId}
                        onChange={(e) => setRiotId(e.target.value)}
                        placeholder="GameName#EUW"
                        className="w-full bg-transparent font-roboto text-[16px] leading-[20px] text-white outline-none"
                    />
                </div>
                <select
                    className="cursor-pointer appearance-none bg-transparent font-roboto text-[12px] font-bold text-[#e6b94d] outline-none"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as Platform)}
                >
                    <option value="EUW1">EUW</option>
                    <option value="EUN1">EUNE</option>
                    <option value="NA1">NA</option>
                    <option value="KR">KR</option>
                </select>
                <button type="submit" className=" flex justify-center h-[44px] shrink-0 items-center gap-[10px] rounded-[13px] bg-blue px-[17px] text-[13px] font-bold text-[#060B10]">
                    <span>Знайти гравця</span>
                    <Image
                        src="/Arrow-Right.svg"
                        alt="ArrowButton"
                        width={15}
                        height={15}
                        style={{ width: "15px", height: "15px" }}
                    />
                </button>
            </form>
            <div className="mt-[24px] flex gap-[22px]">
                <span className="text-min-body gap-[7px] text-[12px] flex items-center">
                    <Image
                        src="/Check-Circle.svg"
                        alt="Check-Circle"
                        width={13}
                        height={13}
                        style={{ width: "13px", height: "13px" }}
                        />
                    42 млн матчів
                </span>
                <span className="text-min-body gap-[7px] text-[12px] flex items-center">
                    <Image
                        src="/Check-Circle.svg"
                        alt="Check-Circle"
                        width={13}
                        height={13}
                        style={{ width: "13px", height: "13px" }}
                    />
                    12 регіонів
                </span>
                <span className="text-min-body gap-[7px] text-[12px] flex items-center">
                    <Image
                        src="/Check-Circle.svg"
                        alt="Check-Circle"
                        width={13}
                        height={13}
                        style={{ width: "13px", height: "13px" }}
                    />
                    Оновлення щогодини
                </span>
            </div>
        </div>
    )
}