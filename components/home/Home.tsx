"use client";
import {
  ActionResponse,
  getHeatData,
  saveHeatData,
} from "@/app/actions/heat-caclulator";
import { MyBarChart } from "@/components/chart/BarChart";
import { AlertChart } from "@/components/common/AlertChart";
import { ChartButton } from "@/components/common/ChartButton";
import { DataPoint } from "@/types/data.type";
import { useMemo, useState } from "react";

import { TempInput } from "@/components/common/TempInput";

type HeatFormValues = {
  temp: number;
  time: string;
};

export function HomePage() {
  const [chartData, setChartData] = useState<DataPoint[]>([]);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async (values: HeatFormValues) => {
    console.log("Form Submitted:", values);
    await saveHeatData(values);
    handleFetchData();
  };

  const handleFetchData = async () => {
    setIsLoading(true);
    const result: ActionResponse = await getHeatData().finally(() => {
      setIsLoading(false);
    });

    if (result.status === 200) {
      console.log("Success:", result.data);

      setChartData(result.data);
      setPrediction(result.prediction || null);
      return result.data;
    } else {
      setChartData([]);
      console.error("Error:", result.message);
    }
  };

  const handleFetchData2 = async () => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);

    const result = {
      data: [
        { time: 1, temp: 25 }, // สุ่มค่าให้เห็นกราฟขยับ
        { time: 2, temp: 30 },
        { time: 3, temp: 35 },
        { time: 4, temp: 40 },
        { time: 5, temp: 50 },
        { time: 6, temp: 55 },
        { time: 7, temp: 60 },
        { time: 8, temp: 70 },
        { time: 9, temp: 80 },
        { time: 10, temp: 90 },
      ],
      status: 200,
      message: "Success",
    };

    if (result.status === 200) {
      console.log("Success:", result.data);

      setChartData(result.data);
      setPrediction(2);
      return result.data;
    } else {
      setChartData([]);
      console.error("Error:", result.message);
    }
  };

  const alertMsg = useMemo(() => {
    if (chartData.length === 0) return null;

    if (prediction && prediction > 0) {
      const message = `คาดว่าเครื่องจักรจะ Overheat ในอีก ${prediction.toFixed(
        2
      )} ชั่วโมง`;

      console.log(`\n**คำตอบ:** ${message}`);
      return message;
    } else {
      console.log(
        "\n**คำตอบ:** ไม่สามารถทำนายได้ เนื่องจากแนวโน้มอุณหภูมิไม่เพิ่มขึ้น"
      );
      return "ไม่สามารถทำนายได้ เนื่องจากแนวโน้มอุณหภูมิไม่เพิ่มขึ้น";
    }
  }, [chartData.length, prediction]);

  return (
    <main className="flex min-h-screen w-full max-w-3xl flex-col items-center p-16 bg-white dark:bg-black sm:items-start">
      <h1 className="flex flex-wrap items-center gap-2 text-3xl font-bold text-zinc-500 dark:text-zinc-50 pb-6">
        Heat Calculator
        <ChartButton
          onFetch={handleFetchData}
          isLoading={isLoading}
          caseType={1}
        />
        <ChartButton
          onFetch={handleFetchData2}
          isLoading={isLoading}
          caseType={2}
        />
      </h1>
      <div className="flex w-full justify-center gap-4 text-base font-medium sm:flex-row mb-4">
        <MyBarChart data={chartData} />
      </div>

      {chartData.length > 0 && alertMsg && (
        <AlertChart
          isOverHeatStatus={prediction && prediction <= 2 ? true : false}
          message={alertMsg}
        />
      )}

      <TempInput onSubmit={handleFormSubmit} />
    </main>
  );
}
