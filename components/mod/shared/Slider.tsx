"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider as UiSlider } from "@/components/ui/slider";

interface PriceRange {
  min: number;
  max: number;
}

interface PriceSliderProps {
  lable?: string;
  minPrice?: number;
  maxPrice?: number;
  minValue?: number;
  maxValue: number;
  step?: number;
  currency?: string;
  className?: string;
  onValueChange?: (range: PriceRange) => void;
}

export function Slider({
  lable = "Range",
  minPrice = 0,
  maxPrice = 1000,
  minValue = 0,
  maxValue = 1000,
  step = 10,
  currency = "USD",
  className,
  onValueChange,
}: PriceSliderProps) {
  const effectiveMinValue = typeof minValue === "number" ? minValue : 0;
  const effectiveMaxValue = typeof maxValue === "number" ? maxValue : 1000;
  const range = Math.max(effectiveMaxValue - effectiveMinValue, 1);

  const initialMinPrice =
    typeof minPrice === "number" ? minPrice : effectiveMinValue;
  const initialMaxPrice =
    typeof maxPrice === "number" ? maxPrice : effectiveMaxValue;

  const [value, setValue] = React.useState<number[]>([
    ((initialMinPrice - effectiveMinValue) / range) * 100,
    ((initialMaxPrice - effectiveMinValue) / range) * 100,
  ]);

  const currentMin = Math.round(effectiveMinValue + (value[0] / 100) * range);
  const currentMax = Math.round(effectiveMinValue + (value[1] / 100) * range);

  const hasChanged =
    currentMin !== initialMinPrice || currentMax !== initialMaxPrice;

  const handleSliderChange = (newValue: number[]) => {
    setValue(newValue);
    onValueChange?.({
      min: Math.round(effectiveMinValue + (newValue[0] / 100) * range),
      max: Math.round(effectiveMinValue + (newValue[1] / 100) * range),
    });
  };

  const handleMinInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputNum = Number(e.target.value);
    const capped = Math.min(
      Math.max(inputNum, effectiveMinValue),
      effectiveMinValue + (value[1] / 100) * range,
    );
    const normalized = ((capped - effectiveMinValue) / range) * 100;
    setValue([normalized, value[1]]);
    onValueChange?.({
      min: capped,
      max: Math.round(effectiveMinValue + (value[1] / 100) * range),
    });
  };

  const handleMaxInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputNum = Number(e.target.value);
    const capped = Math.max(
      Math.min(inputNum, effectiveMaxValue),
      effectiveMinValue + (value[0] / 100) * range,
    );
    const normalized = ((capped - effectiveMinValue) / range) * 100;
    setValue([value[0], normalized]);
    onValueChange?.({
      min: Math.round(effectiveMinValue + (value[0] / 100) * range),
      max: capped,
    });
  };

  const reset = () => {
    setValue([
      ((initialMinPrice - effectiveMinValue) / range) * 100,
      ((initialMaxPrice - effectiveMinValue) / range) * 100,
    ]);
    onValueChange?.({ min: initialMinPrice, max: initialMaxPrice });
  };

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <div className="flex items-center justify-between text-sm">
        <span>{lable}</span>
        {hasChanged && (
          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            className="text-muted-foreground h-7 px-2 text-xs hover:text-blue-500"
          >
            Reset
          </Button>
        )}
      </div>
      <div className="ml-2 flex flex-col gap-3">
        <UiSlider
          value={value}
          max={100}
          min={0}
          step={(step / range) * 100}
          className="w-full max-w-70 sm:max-w-50"
          onValueChange={handleSliderChange}
        />
        <div className="flex w-full items-center gap-3">
          <div className="flex items-center gap-1">
            <Label className="text-xs font-medium">Min:</Label>
            <Input
              type="number"
              value={currentMin}
              onChange={handleMinInputChange}
              min={effectiveMinValue}
              max={currentMax}
              className="h-7 w-16 text-xs"
            />
          </div>
          <div className="flex items-center gap-1">
            <Label className="text-xs font-medium">Max:</Label>
            <Input
              type="number"
              value={currentMax}
              onChange={handleMaxInputChange}
              min={currentMin}
              max={effectiveMaxValue}
              className="h-7 w-16 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
