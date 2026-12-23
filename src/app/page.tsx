import Navigation from '@/components/Navigation'
import HistoryPage from '@/components/StatisticCard';
import { ActualChempions } from '@/components/MetricMeta/ChempionState';
import { Builds } from '@/components/MetricMeta/BuildState/Index';
import { LiveGame } from '@/components/LiveGames';
import { Footer } from '@/components/Footer';
import { getActualpatch } from '@/lib/riot/getActualPatch';
import TopChangeMeta from '@/components/MetricMeta/TopChangeMeta';
import { getChallengerPlayers } from '@/lib/riot/getChallengerPlayers';
import getPlayerData from './api/getBestPlayerData';

export default async function Home() {
  const challengerPlayers = await getChallengerPlayers('SOLO_DUO','EUW1')
  const puuidTopPlayer = challengerPlayers.entries[0].puuid

  const data = await getPlayerData('SOLO_DUO', 'EUW1', puuidTopPlayer)
  const pacth = await getActualpatch();
  
  return (
    <main>
      <Navigation player={data} actualPatch={pacth.actualPatch}/>
      <TopChangeMeta actualPatch={pacth.actualPatch}/>
      <HistoryPage 
          wins={data.wins} 
          KDA_Avarage={data.KDA_Avarage} 
          csMin={data.csMin} 
          visionMin={1.34} 
          games={data.games}
          />
      <ActualChempions />
      <Builds />
      <LiveGame actualPatch={pacth.actualPatch} chimpions={pacth.chimpions} />
      <Footer />
    </main>
  );
}
