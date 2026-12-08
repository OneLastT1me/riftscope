import Navigation from '@/components/Navigation'
import HistoryPage from '@/components/StatisticCard';
import getBestPlayerData from './api/getBestPlayerData';
import { ActualChempions } from '@/components/MetricMeta/ChempionState';
import { Builds } from '@/components/MetricMeta/BuildState/Index';
import { LiveGame } from '@/components/LiveGames';
import { Footer } from '@/components/Footer';
import { getActualpatch } from '@/lib/riot/getActualPatch';
import TopChangeMeta from '@/components/MetricMeta/TopChangeMeta';

export default async function Home() {
  const data = await getBestPlayerData()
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
