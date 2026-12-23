import Header from "@/components/Navigation/Header"
import { SummonerPage } from "@/components/Summoner"
import { Platform } from "@/types"

type Props = {
    params: Promise<{
        region: Platform
        riotId: string
    }>
}

export default async function Summoner ({params}: Props) {
    const {region, riotId} = await params

    return(
        <main className="bg-[#081018]">
            <Header />
            <SummonerPage region={region} riotId={riotId} />
        </main>
    )
}