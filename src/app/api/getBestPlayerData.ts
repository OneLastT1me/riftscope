import getPlayerAccountPuuid from "@/lib/riot/getPlayerAccountPuuid";
import { getPlayerStats } from "@/lib/riot/getPlayerStats";
import { getRankPlayer } from "@/lib/riot/getRankPlayer";

import { Platform, PlayerState, TypeGame} from "@/types";

export default async function getPlayerData (typeGame: TypeGame, platform: Platform, puuid: string) {
        const account = await getPlayerAccountPuuid("EUROPE" , puuid)
        const games = await getPlayerStats('EUW1', puuid)
        const rankPlayer = await getRankPlayer(platform, puuid)

        const wins = games.filter(player => player.win).length
        const kills = games.reduce((sum, games) => sum + games.kills,0);
        const deaths = games.reduce((sum, games) => sum + games.deaths,0);
        const assists = games.reduce((sum, games) => sum + games.assists,0);
        const KDA_Avarage = Number(((kills + assists) / deaths).toFixed(2))
        const countCsMin = games.reduce((sum, games) =>
            sum + games.totalMinionsKilled + games.neutralMinionsKilled,0) /
                (games.reduce((sum, games) => sum + games.gameDuration,0) / 60);
        const csMin = Number(countCsMin.toFixed(1))
  
        return {
            wins,
            kills,
            deaths,
            assists,
            KDA_Avarage,
            csMin,
            account, 
            puuid,
            rankPosition: {
                tier: rankPlayer[0].tier,
                queue: rankPlayer[0].queueType,
                leaguePoints: rankPlayer[0].leaguePoints,
                losses: rankPlayer[0].losses,
                wins: rankPlayer[0].wins,
                rank: rankPlayer[0].rank,
            },
            games,
        } as  PlayerState
        
}