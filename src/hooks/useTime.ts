
export const getTimeAgo = (gameStartTimestamp: number, gameDuration: number) => {
        const gameEndTimestamp = gameStartTimestamp + gameDuration * 1000;
        const diff = Date.now() - gameEndTimestamp;

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        const formatter = new Intl.RelativeTimeFormat("ru", {
            numeric: "auto",
        });

        if (days >= 1) return formatter.format(-days, "day");
        if (hours >= 1) return formatter.format(-hours, "hour");

        return formatter.format(-minutes, "minute");
    }