"use server";

import { getPlayerAccountTagName } from "@/lib/riot/getPlayerAccountTagName";
import type { Platform } from "@/types";

export async function searchPlayer (gameName: string, tagLine: string, platform: Platform){
    const account = await getPlayerAccountTagName(
        gameName,
        tagLine,
        platform
    );

    return {
        puuid: account.puuid,
    };
}