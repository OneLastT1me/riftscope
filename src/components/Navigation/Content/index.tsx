import SearchBar from "./SearchBar";
import { ProfileCard } from "./ProfileCard";

type Props = {
    gameName: string,
    tier: string,
    winRate: number,
    KDA: number,
    csMin: number,
    tagLine: string
    actualPatch: string
}

export default function Content({winRate = 0, KDA = 0, csMin = 0, gameName, tier, tagLine, actualPatch}:Props ) {
    return(
        <div className="flex justify-between mx-[clamp(24px,5.56vw,80px)] my-[162px]">
            <SearchBar 
                gameName={gameName} 
                tagLine={tagLine} 
                actualPatch={actualPatch}
            />
            <ProfileCard 
                gameName={gameName} 
                tier={tier} 
                winRate={winRate} 
                KDA={KDA} csMin={csMin} 
                tagLine={tagLine} 
                actualPatch={actualPatch} 
            />
        </div>    
    )
}