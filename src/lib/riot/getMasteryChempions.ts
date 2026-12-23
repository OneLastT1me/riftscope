import { Platform } from "@/types"
import { RIOT_PLATFORM_URLS } from "./config"

export async function getMasteryChempions(puuid: String, platform: Platform) {
    const apiKey = process.env.RIOT_API_KEY

    if(!apiKey){ throw new Error("RIOT_API_KEY is not configured") }

    const response = await fetch(`${RIOT_PLATFORM_URLS[platform]}/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}`,
        {
            headers: {
                "X-Riot-Token": apiKey
        },
            next: {
                revalidate: 300
            }
        }
    )

    if(!response.ok){
        throw new Error("`Failed to fetch Challenger players: ${response.status}`")
    }

    return response.json()
}