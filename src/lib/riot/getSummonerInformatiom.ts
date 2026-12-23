import { Platform, SummonerInfo } from "@/types";
import { RIOT_PLATFORM_URLS } from "./config";


export async function getSummonerInfo( platform: Platform, puuid: string):Promise<SummonerInfo> {
    const apiKey = process.env.RIOT_API_KEY
    
    if(!apiKey){ throw new Error("RIOT_API_KEY is not configured")}

    const response = await fetch(`${RIOT_PLATFORM_URLS[platform]}/lol/summoner/v4/summoners/by-puuid/${puuid}`,
        {headers: {
            "X-Riot-Token": apiKey,
        },
        next: {
                revalidate: 300
            }}
    )

    if(!response.ok){
        throw new Error(`Failed to fetch summoner information players: ${response.status}`)
    }

    return (await response.json()) as SummonerInfo
}