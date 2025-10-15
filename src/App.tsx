import './App.css'
import Header from './component/Header/Header'
import UserInfoBlocks from './component/UserInfoBlocks';
import Dashboard from './component/Dashboard';
import TopCurrency from './component/TopCurrency';
import { DollarSign, Activity, TrendingUp, Wallet } from 'lucide-react';


function App() {
  return (
    <div className='bg-gradient-to-b from-[#0e121b] to-[#0f0f3d]  h-[100vh] w-[100vw]'>
      <div className='container mx-auto pt-12 flex flex-col gap-8'>
        <Header />
        <div className='grid grid-cols-4 gap-4'>
          <UserInfoBlocks 
          title={"Total Portfolio"}
          value={124567.89}
          icon={Wallet}
          upgrade={20}
          />
          <UserInfoBlocks 
          title={"24h Change"}
          value={8234.12}
          icon={TrendingUp}
          upgrade={6.8}
          />
          <UserInfoBlocks 
          title={"Total  Profit"}
          value={34891.23}
          icon={DollarSign}
          upgrade={18.2}
          />
          <UserInfoBlocks 
          title={"Active Trades"}
          value={14}
          icon={Activity}
          upgrade={2}
          />
        </div>
        <div>
          <Dashboard />
        </div>
        <div className='grid grid-row-2 grid-cols-4 gap-4'>
          <TopCurrency/>
        </div>
      </div>
    </div>
  )
}

export default App
