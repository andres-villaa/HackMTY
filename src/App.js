import './App.css';
import { SidebarWithContentSeparator } from './components/SidebarWithContentSeparator';
import { CardDefault } from './components/CardDefault';
import { LineChart } from './components/LineChart';

export default function App() {
  return (
    <div className="flex">
      <div className="w-fit flex gap-4 ">
        <SidebarWithContentSeparator />
      </div>
      <div className="w-screen h-dvh flex justify-center-safe p-7 overflow-y-auto">
        <div className="grid grid-cols-3 gap-x-4 gap-y-4 ">
          <div className="border-2 border-purple-500 inline-block">
            <LineChart />
          </div>
          <div className="border-2 border-purple-500 inline-block">
            <LineChart />
          </div>
          <div className="border-2 border-purple-500 inline-block">
            
          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
          <div className="border-2 border-purple-500 inline-block">

          </div>
        </div>
      </div>
    </div>
  );
}
