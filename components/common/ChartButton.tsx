"use client";
import { RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChartButtonProps {
  onFetch: () => void;
  isLoading: boolean;
  caseType: number;
}

export function ChartButton({
  onFetch,
  isLoading,
  caseType,
}: ChartButtonProps) {
  if (caseType === 1) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onFetch}
        disabled={isLoading}
      >
        <RefreshCcw /> {isLoading ? "Loading..." : "Update graph"}
      </Button>
    );
  }

  if (caseType === 2) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onFetch}
        disabled={isLoading}
      >
        <RefreshCcw /> {isLoading ? "Loading..." : "Fix graph"}
      </Button>
    );
  }
}
