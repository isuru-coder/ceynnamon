"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type QuantityControlProps = {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
};

export function QuantityControl({
  quantity,
  onChange,
  min = 1,
  max = 99
}: QuantityControlProps) {
  return (
    <div className="grid h-10 w-32 grid-cols-3 overflow-hidden rounded-md border bg-white">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-10 rounded-none"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, quantity - 1))}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <input
        className="h-10 border-x text-center text-sm font-semibold outline-none"
        aria-label="Quantity"
        value={quantity}
        inputMode="numeric"
        onChange={(event) => {
          const value = Number(event.target.value);
          if (Number.isFinite(value)) {
            onChange(Math.min(max, Math.max(min, value)));
          }
        }}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-10 rounded-none"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, quantity + 1))}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
