"use client";
import { useState } from "react";

export default function PriceFilter({ onChange }) {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const handleApply = () => {
    const minVal = min === "" ? 0 : parseFloat(min);
    const maxVal = max === "" ? Infinity : parseFloat(max);
    onChange({ min: minVal, max: maxVal });
  };

  return (
    <div className="flex items-center gap-2 my-4">
      <input
        type="number"
        placeholder="Min"
        value={min}
        onChange={(e) => setMin(e.target.value)}
        className="w-24 border p-2 rounded"
      />
      <input
        type="number"
        placeholder="Max"
        value={max}
        onChange={(e) => setMax(e.target.value)}
        className="w-24 border p-2 rounded"
      />
      <button
        onClick={handleApply}
        className="px-4 py-2 bg-[var(--color-4)] text-white rounded"
      >
        Uygula
      </button>
    </div>
  );
}
