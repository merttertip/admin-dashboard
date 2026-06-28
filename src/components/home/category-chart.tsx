import { getProducts } from "@/utils/service";
import { FC } from "react";
import DoughnutGraph from "../graphs/doughnut-graph";
import { GraphData } from "@/types";

const CategoryChart: FC = async () => {
  // api'den ürün verilerini al
  const products = await getProducts();

  // kategori başına ürün sayısı
  const countObj: Record<string, number> = {};

  // kategori başına ürün sayısını hesapla
  products.forEach((product) => {
    countObj[product.category] = (countObj[product.category] || 0) + 1;
  });

  // grafik verisini hazırla
  const data: GraphData = {
    labels: Object.keys(countObj),
    datasets: [
      {
        label: "Kategoriler",
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: [
          "#6366f1", // İndigo
          "#8b5cf6", // Mor
          "#ec4899", // Pembe
          "#14b8a6", // Teal
          "#f59e0b", // Amber
          "#06b6d4", // Cyan
        ],
        borderColor: "white",
        borderWidth: 1,
        hoverOffset: 8,
      },
    ],
  };

  return (
    <div className="card p-5 size-full lg:pb-16">
      <div>
        <h2 className="subtitle">Kategori Dağılımı</h2>
        <p className="text-sm text-zinc-500 mt-0.5">
          Kategori başına ürün sayısı
        </p>
      </div>

      <div className="size-full p-5">
        <DoughnutGraph data={data} />
      </div>
    </div>
  );
};

export default CategoryChart;
