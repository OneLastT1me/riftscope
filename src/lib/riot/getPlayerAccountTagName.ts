"server-only";

import type { Platform } from "@/types";
import { RIOT_PLATFORM_TO_REGIONAL, RIOT_REGIONAL_URLS } from "./config";

type AccountDto = {
    gameName: string, 
    tagLine: string,
    puuid: string
}

export async function getPlayerAccountTagName (gameName: string, tagLine: string, platform: Platform):Promise<AccountDto> {
    const regionalRoute = RIOT_PLATFORM_TO_REGIONAL[platform]
    const apiKey = process.env.RIOT_API_KEY

    if (!apiKey) {
        throw new Error("RIOT_API_KEY is not configured")
    }
    
    const response  = await fetch(`${RIOT_REGIONAL_URLS[regionalRoute]}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
        {
            headers: {
                "X-Riot-Token": apiKey,
            },
            next: {
                revalidate: 300
            }
        })

    if(!response.ok){
          const errorBody = await response.text();

    throw new Error(`Failed to fetch player account: ${response.status}`);
    }
    
    return (await response.json()) as AccountDto
}