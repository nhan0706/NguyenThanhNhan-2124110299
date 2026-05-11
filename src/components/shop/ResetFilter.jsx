"use client";

export default function ResetFilter({ onReset }) {
  const handleReset = () => {
    onReset();
  };

  return (
    <button
      onClick={handleReset}
      className="w-full py-2.5 text-stone-400 hover:text-amber-800 hover:bg-amber-50 font-medium rounded-xl transition-all duration-300 text-xs border border-dashed border-stone-200 hover:border-amber-200 mt-2"
    >
      ↻ Đặt lại tất cả bộ lọc
    </button>
  );
}
