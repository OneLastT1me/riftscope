import { Platform, GameState, SummonerInfo } from "@/types";
import { ProfileInfo } from "./PorfileInfo";
import { AdditionalInfo } from "./AdditionalInfo";

type Props = {
    summoner: SummonerInfo
    actualPatch: string
    region: Platform;
    gameName: string
    tagLine: string
    mainChempion: {
        championName: string
        championLevel: string
        name: string
    }
    lengthMathces: number
    mainRole: string
    rankPosition: {
        tier: string
        leaguePoints: number
        rank: string
    }
}

export function MainCard({gameName, tagLine, mainChempion, region, summoner, actualPatch, lengthMathces, mainRole, rankPosition}: Props ) {
    return(
        <div className="relative h-[360px] bg-cover bg-right bg-no-repeat
            p-[24px_80px]
            bg-[linear-gradient(to_right,#081018_0%,rgba(8,16,24,0.95)_25%,rgba(8,16,24,0.65)_50%,rgba(8,16,24,0.15)_100%)]"
            style={{
                backgroundImage: `
                linear-gradient(
                    to right,
                    #081018 0%,
                    rgba(8, 16, 24, 0.95) 25%,
                    rgba(8, 16, 24, 0.65) 50%,
                    rgba(8, 16, 24, 0.15) 100%
                ),
                url(https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${mainChempion.name.replace(/[^a-zA-Z]/g,"").toLowerCase().replace(/^./, char => char.toUpperCase())}_0.jpg)
                
                `,
                backgroundPosition: "center, right 40%",
            }}>
            <div className="flex justify-between">
                <div>
                    <span className="font-robot text-normal text-[11px] text-[#9CB0B3] ">SUMMONER&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;{region.replace(/\d+/g, '')}&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;{gameName}</span>
                </div>
                <div className="h-[36px] w-[256px] p-[4px_14px] items-center rounded-[8px] border-1 border-[#1B3440] rorder-[#1B3440] bg-[#0D1721]">
                    <span className="font-inter text-semibold text-[12px] text-[#EDF7F6]">Найчастіше грає · {mainChempion.name}</span>
                </div>
            </div>
            <div className="flex justify-between">
                <div className="flex mt-[77px] gap-[500px]">
                    <ProfileInfo 
                        summoner={summoner}
                        actualPatch={actualPatch}
                        region={region}
                        gameName={gameName}
                        tagLine={tagLine}
                        mainRole={mainRole} rankPosition={{
                            tier: rankPosition.tier,
                            leaguePoints: rankPosition.leaguePoints,
                            rank: rankPosition.rank
                        }}/>
                    <AdditionalInfo mainChempion={mainChempion.name} lengthMathces={lengthMathces} />
                </div>
            </div>
        </div>
    )
}