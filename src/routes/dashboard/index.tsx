import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRightLeftIcon,
  CircleCheckBigIcon,
  CpuIcon,
  UsersIcon,
} from "lucide-react";
import AddBot from "#/components/bashboard/AddBot";
import Card from "#/components/bashboard/StatCard";
import StatCard from "#/components/bashboard/StatCard";
import NewAIIntegrationForm from "#/components/NewAIIntegrationForm";
import NewGitIntegrationForm from "#/components/NewGitIntegrationForm";
import Sidebar from "#/components/Sidebar";
import Search from "#/components/bashboard/Search";
import PieChartDefaultIndex from "#/components/bashboard/PieChartDefaultIndex";
import DemoPieChart from "#/components/bashboard/DemoPieChart";
export const Route = createFileRoute("/dashboard/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div className="flex justify-between p-10">
        <Link to="/bots">
          <button className="btn btn-primary" type="button">
            Configure Bots
          </button>
        </Link>

        <Link to="/ai">
          <button className="btn btn-primary" type="button">
            AI Settings
          </button>
        </Link>
        <Link to="/git">
          <button className="btn btn-primary" type="button">
            Connect Git Provider
          </button>
        </Link>
      </div>

      <div className="p-8 flex flex-row gap-[20px] justify-between ml-20 mr-20">
        <StatCard
          title="Total Bots"
          value={1}
          icon={CpuIcon}
          bgColor="#4357AD"
        />
        <StatCard
          title="Active Bots"
          value={42}
          icon={CircleCheckBigIcon}
          bgColor="#48A9A6"
          titleColor="#d1fae5"
          numberColor="#ffffff"
        />
        <StatCard
          title="Total Calls"
          value={42}
          icon={ArrowRightLeftIcon}
          bgColor="#D4B483"
          titleColor="#ffffff"
          numberColor="#ffffff"
        />
        <StatCard
          title="Token Used"
          value={42}
          icon={Activity}
          bgColor="#C1666B"
          titleColor="#ffffff"
          numberColor="#ffffff"
        />
      </div>
      <Search />
      {/*<PieChartDefaultIndex />*/}
      <DemoPieChart />
    </div>
  );
}
