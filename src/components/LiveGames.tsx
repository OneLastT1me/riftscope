import { getChallengerPlayers } from "@/lib/riot/getChallengerPlayers"
import Image from "next/image"
import { getActiveGame } from "@/lib/riot/getActiveGame"
import { formatGameTime } from "@/lib/helper"
import { PatchData } from "@/types"
import { ChallengersList } from "./ChellengersList"
import getPlayerAccountPuuid from "@/lib/riot/getPlayerAccountPuuid"

export async function LiveGame ({actualPatch, chimpions}: PatchData) {
    const allTopPlayers = await getChallengerPlayers('SOLO_DUO','EUW1')
    const puuids = allTopPlayers.entries.map((player) => player.puuid).filter((puuid): puuid is string => Boolean(puuid))
    const liveGames = await getActiveGame('EUW1', puuids.slice(0,3))
    const championsMap = new Map(chimpions.map((champion) => [Number(champion.key),champion,]))
    const challengerPlayers = allTopPlayers.entries.slice(0, 5)
    const account = await getPlayerAccountPuuid("EUROPE" , challengerPlayers.map((player) => player.puuid))
    const playerData = account.map(account => ({
            ...account,
            ...challengerPlayers.find(stat => stat.puuid === account.puuid)
        }))
    
    return(
        <div className="bg-[#0A131C] p-[80px] min-h-[843px]">
            <div className="flex flex-col gap-[12px]">
                <span className="font-roboto text-[10px] font-bold leading-none text-blue leading-none uppercase">— Спостерігай за найкращими</span>
                <span className="font-inter text-[32px] font-normal text-white">Rift зараз</span>
                <span className="font-inter text-[14px] font-bold  text-grey">Живі high-elo матчі, ключові об’єктиви та гонка за перше місце — в одному tactical feed.</span>
            </div>
            <div className="flex mt-[32px] gap-[24px] ">
                <div className="h-[557px] w-[846px] rounded-[18px] border-1 border-[#245353] p-[24px] bg-[#0D1721]">
                    <div className="flex  items-center gap-[9px]">
                        <span className="inline-block h-[6px] w-[6px] rounded-full bg-red" />
                        <span className="font-inter font-normal text-[#18px] text-white">Live-матчі</span>
                    </div>
                    <div className="flex flex-col gap-[16px] mt-[16px]">
                        {
                            liveGames.map((game, i) => (
                                <div key={i} className="h-[146px] rounded-[18px] border-1 border-[#1B3440] bg-[#0A131C] p-[20px]">
                                    <div className="flex justify-center">
                                        <span className=" text-white">{formatGameTime(game.gameLength)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                            <div>
                                                <span className="text-inter text-normal text-[10px] text-white ">Peaks</span>
                                                <div className="flex">
                                                    {game.participants.slice(0,5).map((item: { championId: number; puuid?: string; riotId?: string }) => {
                                                        const champion = championsMap.get(item.championId);
                                                        return (
                                                            <div key={item.puuid ?? item.riotId}>
                                                                {champion && (
                                                                    <Image
                                                                        src={`https://ddragon.leagueoflegends.com/cdn/${actualPatch}/img/champion/${champion.image.full}`}
                                                                        alt={champion.name}
                                                                        title={champion.name}
                                                                        width={16}
                                                                        height={16}
                                                                    />
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                            <div>
                                                <span className="text-inter text-normal text-[10px] text-white ">Peaks</span>
                                                <div className="flex">
                                                    {game.participants.slice(5,10).map((item: { championId: number; puuid?: string; riotId?: string }) => {
                                                        const champion = championsMap.get(item.championId);
                                                        return (
                                                            <div key={item.puuid ?? item.riotId}>
                                                            {champion && (
                                                                <Image
                                                                    src={`https://ddragon.leagueoflegends.com/cdn/${actualPatch}/img/champion/${champion.image.full}`}
                                                                    alt={champion.name}
                                                                    title={champion.name}
                                                                    width={16}
                                                                    height={16}
                                                                />
                                                            )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                    </div>
                                    <div className="flex flex-col justify-center items-center">
                                        <span className="text-inter text-normal text-[10px] text-white ">Bans</span>
                                        <div className="flex">
                                            {game.bannedChampions.map((item: {championId: number}, i: number) =>{
                                                const champion = championsMap.get(item.championId);
                                                    return (
                                                        <div key={i}>
                                                            {champion ? (
                                                                <Image
                                                                    src={`https://ddragon.leagueoflegends.com/cdn/${actualPatch}/img/champion/${champion.image.full}`}
                                                                    alt={champion.name}
                                                                    title={champion.name}
                                                                    width={16}
                                                                    height={16}
                                                                />
                                                            ):(<div className="w-4 h-4 bg-gray-700" />)}
                                                            </div>
                                                        );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <ChallengersList playerData={playerData} />
            </div>
        </div>
    )
}