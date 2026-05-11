"use client";

import { useState } from "react";
import { uploadSingleFile } from "@/services/uploadService";

export default function UploadSingleFile({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  // chọn file
  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError("");
  };

  // upload file
  const handleUpload = async () => {
    if (!file) {
      setError("Vui lòng chọn file");
      return;
    }
    try {
      setLoading(true);
      setProgress(0);
      setError("");
      const res = await uploadSingleFile(file, setProgress);
      const fileUrl = res.file;
      setImageUrl(fileUrl);
      
      const fileName = fileUrl.split("/").pop();
      if (onUploadSuccess) {
        onUploadSuccess(fileName);
      }
    } catch (err) {
      console.log(err);
      setError(err.message || "Upload thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-rose-300 hover:bg-rose-50/30 transition-all duration-200">
        <div className="flex flex-col items-center justify-center py-4">
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="w-24 h-24 object-cover rounded-lg"
            />
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-300 mb-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
              </svg>
              <p className="text-xs text-gray-400 font-medium">Nhấp để chọn ảnh</p>
              <p className="text-[10px] text-gray-300 mt-0.5">PNG, JPG, WEBP</p>
            </>
          )}
        </div>
        <input type="file" className="hidden" onChange={handleChange} accept="image/*" />
      </label>

      {/* Progress */}
      {loading && (
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="bg-gradient-to-r from-rose-500 to-pink-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
      
      {/* Button */}
      <button
        type="button"
        onClick={handleUpload}
        disabled={loading || !file}
        className="w-full bg-gray-900 hover:bg-rose-600 disabled:bg-gray-200 text-white disabled:text-gray-400 font-semibold py-2.5 rounded-xl transition-all duration-200 text-xs disabled:cursor-not-allowed"
      >
        {loading ? `Đang upload ${progress}%` : "Upload ảnh"}
      </button>
      
      {/* Error */}
      {error && (
        <p className="text-rose-500 text-xs font-medium flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          {error}
        </p>
      )}
      
      {/* Result */}
      {imageUrl && (
        <div className="flex items-center gap-2 bg-emerald-50 px-3 py-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-emerald-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <p className="text-emerald-600 text-xs font-medium">Upload thành công</p>
        </div>
      )}
    </div>
  );
}
