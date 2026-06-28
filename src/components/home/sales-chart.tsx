import { FC } from "react";
import LineGraph from "../graphs/line-graph";
import { getOrders } from "@/utils/service";

const SalesChart: FC = async () => {
 const orders = await getOrders()

  const data = {
    labels: orders.map((i)=> i.order_date),
    datasets: [
      {
        label: "Satış Toplamı",
        data: orders.map((i)=> i.total_price),
        borderColor: "rgb(0,150,255)",
        backgroundColor: "rgba(0,50,255,0.5)",
        fill:true,
        tension:0.4,
        
      },
    ],
  };
  return (
    <div className="card p-5 size-full lg:pb-16">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="subtitle">Satış Grafiği</h2>
          <p className="text-sm text-zinc-500 mt-0.5">
            Dönemsel satış toplamları
          </p>
        </div>
      </div>

      <div className="size-full pt-5">
        <LineGraph data={data}/>
      </div>
    </div>
  );
};

export default SalesChart;
