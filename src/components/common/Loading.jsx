import React from "react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <img
        src={`${process.env.NEXT_PUBLIC_IMG_URL}loading.gif`}
        alt="Loading"
        className="w-20 h-20"
      />
    </div>
  );
}
