import { searchPlayer } from "@/app/api/searchPlayer";
import { getChampionsMap } from "@/lib/helper";
import { getActualpatch } from "@/lib/riot/getActualPatch";
import { getMasteryChempions } from "@/lib/riot/getMasteryChempions";

import { MainCard } from "./MainCard/Index";
import { getPlayerStats } from "@/lib/riot/getPlayerStats";
import { getSummonerInfo } from "@/lib/riot/getSummonerInformatiom";
import getPlayerData from "@/app/api/getBestPlayerData";
import { Platform } from "@/types";
import { Mastery } from "./Mastery";


type Props = {
  region: Platform;
  riotId: string;
};

interface ChampionMastery {
  championId: number;
  championLevel: number;
  championPoints: number;
}


export async function SummonerPage({ region, riotId }: Props) {
    const [gameName, tagLine] = riotId.split("~")
    const account = await searchPlayer(gameName.trim(), tagLine.trim(), region);
    const masteryChempions = await getMasteryChempions(account.puuid, region)
    const patch = await getActualpatch();
    const championsMap = getChampionsMap(patch.chimpions)
    const mastery = masteryChempions.map((player: ChampionMastery) =>({
        ...player, 
        name: championsMap.get(player.championId)?.name,
    }))
    const summoner = await getSummonerInfo(region, account.puuid)
    const matches = await getPlayerStats(region, account.puuid)
    const data = await getPlayerData('SOLO_DUO', region, account.puuid)
    console.log(mastery)
    // count role pick ( Top,  Jungle, Mid, Bottom, Utilllity(supp))
    const roleCount = matches.reduce<Record<string, number>>((acc, match) => {
        const role = match.teamPosition;

        if (role && role !== "NONE") {
            acc[role] = (acc[role] || 0) + 1;
        }

        return acc;
    }, {}) as Record<string, number>;

    const mainRole = Object.entries(roleCount).sort(
        (a, b) => b[1] - a[1]
    )[0]?.[0];


    return (
        <div>
            <MainCard 
                gameName={gameName}
                region={region}
                tagLine={tagLine}
                mainChempion={mastery[0]}
                summoner={summoner}
                actualPatch={patch.actualPatch}
                lengthMathces={data.rankPosition.losses + data.rankPosition.wins}
                mainRole={mainRole} rankPosition={{
                    tier: data.rankPosition.tier,
                    leaguePoints: data.rankPosition.leaguePoints,
                    rank: data.rankPosition.rank
                }}
            />
            <Mastery chempions={mastery.slice(0,3)} actualPatch={patch.actualPatch}/>
        </div>
    )
}