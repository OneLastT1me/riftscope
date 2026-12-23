import { Platform } from "@/types"
import { RIOT_PLATFORM_URLS } from "./config"

type RankPlayer ={
    queueType: string
    tier: string
    rank: string
    puuid: string
    leaguePoints: number
    wins: number
    losses: number
    veteran: boolean
    inactive: boolean
    freshBlood: boolean
    hotStreak: boolean
}[]

export async function getRankPlayer(platform: Platform, puuid: string) {
    const apiKey = process.env.RIOT_API_KEY

    if(!apiKey){
        throw new Error("RIOT_API_KEY is not configured")
    }

    const response = await fetch(`${RIOT_PLATFORM_URLS[platform]}/lol/league/v4/entries/by-puuid/${puuid}`,
        {headers: {
            "X-Riot-Token": apiKey,
        },
        next: {
                revalidate: 300
            }}
    )

    if(!response.ok){
        throw new Error(
            `Failed to fetch Challenger players: ${response.status}`
        )
    }
    
    return (await response.json()) as RankPlayer
}