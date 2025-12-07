"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon, Info } from "lucide-react";

interface AlertChartProps {
  isOverHeatStatus: boolean;
  message: string | null;
}

export function AlertChart({ isOverHeatStatus, message }: AlertChartProps) {
  if (!isOverHeatStatus) {
    return (
      <div className="w-full items-start">
        <Alert>
          <Info />
          <AlertTitle>Machine Heat is normal</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="w-full items-start">
      <Alert variant="destructive" className="items-center">
        <AlertCircleIcon />
        <AlertTitle>Machine heat too high.</AlertTitle>
        <AlertDescription>
          <div className="text-2xl">{message}</div>
          <ul className="list-inside list-disc text-sm">
            <li>Check machine status</li>
            <li>Check machine temperature</li>
            <li>Check machine fan</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
}
