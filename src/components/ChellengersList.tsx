import { ChallengerPlayer } from "@/types";
import Link from "next/link"
import Image from "next/image"

type Props = {
    playerData: ChallengerPlayer[]
}

export function ChallengersList ({ playerData}: Props) {
    return (
         <div className="h-[459px] min-w-[280px] w-[410px] rounded-[18px] border-1 border-[#1B3440] p-[24px]">
                    <div>
                        <div className="flex flex-col font-inter font-normal">
                            <span className="text-[18px] text-white">Лідери сезону</span>
                            <span className="text-[10px] text-grey">Solo/Duo · оновлено 2 хв тому</span>
                        </div>
                        
                    </div>
                    <div className="flex flex-col gap-[6px] mt-[16px]">
                        {
                            playerData.map((player, i) =>(
                                <div key={i} className="h-[58px] p-[12px_9px] flex items-center gap-[12px] rounded-[8px] border-1 border-[#1B3440] cursor-pointer">
                                    <span className="font-mono font-normal text-[12px] text-white">{i}</span>
                                    <div className="bg-[#111E29] rounded-[99px] h-[30px] w-[30px] flex items-center justify-center">
                                        <span className="font-mono font-bold text-[12px] text-white">{player.gameName[0]}</span>
                                    </div>
                                    <div className="flex flex-col flex-1 min-w-0">
                                        <span className="font-inter font-bold text-[12px] text-white">{player.gameName}</span>
                                        <span className="font-robot font-normal text-[8px] text-[#64787D]">EUW  ·  {((player.wins / (player.wins + player.losses)) * 100).toFixed(1) }% WR</span>
                                    </div>
                                    <span className="font-inter font-bold text-[12px] text-white">{player.leaguePoints} LP</span>
                                </div>
                            ))
                        }
                    </div>
                    <div className="flex items-center justify-center mt-[16px]">
                        <Link href=""><span className="w-full inline-flex items-center gap-1 font-roboto text-[12px] font-bold leading-none text-blue">Повний лідерборд
                            <Image
                                src="/arrow.svg"
                                alt="ArrowButton"
                                width={15}
                                height={15}
                            />
                        </span>
                        </Link>
                    </div>
                </div>
    )
}