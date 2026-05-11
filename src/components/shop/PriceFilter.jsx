"use client";
import { useState } from "react";

export default function PriceFilter({ onApply }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [isApplied, setIsApplied] = useState(false);

  const handleApplyPrice = () => {
    const min = minPrice ? parseInt(minPrice) : null;
    const max = maxPrice ? parseInt(maxPrice) : null;

    // Validate: min không được lớn hơn max
    if (min !== null && max !== null && min > max) {
      alert("Giá tối thiểu không được lớn hơn giá tối đa!");
      return;
    }

    onApply({ min, max });
    setIsApplied(!!(min || max));
  };

  const handleClearPrice = () => {
    setMinPrice("");
    setMaxPrice("");
    setIsApplied(false);
    onApply({ min: null, max: null });
  };

  return (
    <div className="mb-6 pt-5 border-t border-stone-100">
      <h3 className="text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-3">Khoảng giá</h3>
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Từ"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="input-premium text-xs !py-2.5 !px-3"
          />
          <input
            type="number"
            placeholder="Đến"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input-premium text-xs !py-2.5 !px-3"
          />
        </div>
        <button
          onClick={handleApplyPrice}
          className="w-full py-2.5 bg-stone-900 hover:bg-amber-800 text-white font-semibold rounded-xl transition-all duration-300 text-xs active:scale-[0.97]"
        >
          Áp dụng
        </button>
        {isApplied && (
          <button
            onClick={handleClearPrice}
            className="w-full py-2.5 text-stone-500 hover:text-amber-800 hover:bg-amber-50 font-medium rounded-xl transition-all duration-300 text-xs"
          >
            ✕ Xóa bộ lọc giá
          </button>
        )}
      </div>
    </div>
  );
}
