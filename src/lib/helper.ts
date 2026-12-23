import type { Champion } from "@/types";

export function getChampionsMap(champions: Champion[]) {
  return new Map(
    champions.map((champion) => [
      Number(champion.key),
      champion,
    ])
  );
}
export function capitalizeFirst (str: string) {
    if(!str) return str   
    return str[0].toUpperCase() + str.slice(1)
}

export function formatGameTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`
}

export const formatTimeAgo  = (gameStartTimestamp: number, gameDuration: number) => {
        const gameEndTimestamp = gameStartTimestamp + gameDuration * 1000
        const diff = Date.now() - gameEndTimestamp
        const minutes = Math.floor(diff / 60000)
        const hours = Math.floor(diff / 3600000)
        const days = Math.floor(diff / 86400000)

        const formatter = new Intl.RelativeTimeFormat("ru", {
            numeric: "auto",
        })
        if (days >= 1) return formatter.format(-days, "day")
        if (hours >= 1) return formatter.format(-hours, "hour")

        return formatter.format(-minutes, "minute")
    }