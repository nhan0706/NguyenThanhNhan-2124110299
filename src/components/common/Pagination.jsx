import React from "react";

export default function Pagination({
  totalPages = 1,
  params = {},
  onChangeParams,
}) {
  const currentPage = Number(params.page) || 1;

  const startPage = Math.max(1, currentPage - 3);
  const endPage = Math.min(totalPages, currentPage + 3);

  const handleClick = (newPage) => {
    newPage = Number(newPage);
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    onChangeParams &&
      onChangeParams({
        ...params,
        page: newPage,
      });
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex gap-1.5 justify-center items-center mt-10 flex-wrap animate-fade-in">
      {/* Previous */}
      <button
        onClick={() => handleClick(currentPage - 1)}
        disabled={currentPage === 1}
        title="Trang trước"
        className="w-10 h-10 rounded-xl flex items-center justify-center border border-gray-200 text-gray-500 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Page numbers */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => handleClick(1)}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 transition-all duration-300"
          >
            1
          </button>
          {startPage > 2 && (
            <span className="w-8 h-10 flex items-center justify-center text-gray-300 text-sm">⋯</span>
          )}
        </>
      )}

      {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
        const p = startPage + i;
        return (
          <button
            key={p}
            onClick={() => handleClick(p)}
            disabled={p === currentPage}
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
              p === currentPage
                ? "bg-gray-900 text-white shadow-md scale-105"
                : "border border-gray-200 text-gray-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600"
            }`}
          >
            {p}
          </button>
        );
      })}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="w-8 h-10 flex items-center justify-center text-gray-300 text-sm">⋯</span>
          )}
          <button
            onClick={() => handleClick(totalPages)}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 transition-all duration-300"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next */}
      <button
        onClick={() => handleClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        title="Trang sau"
        className="w-10 h-10 rounded-xl flex items-center justify-center border border-gray-200 text-gray-500 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Page info */}
      <span className="text-xs text-gray-400 font-medium ml-3">
        {currentPage}/{totalPages}
      </span>
    </div>
  );
}