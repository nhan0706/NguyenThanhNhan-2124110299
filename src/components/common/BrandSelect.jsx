"use client";

import { getBrands } from "@/services/brandService";
import { isEmpty } from "@/utils/validators";
import React, { useEffect, useState } from "react";
import Select from "./Select";

export default function BrandSelect({ name, value, onChange }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // Gọi API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getBrands({ trash: 0 });
        setBrands(data.data || data);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải thương hiệu" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {!isEmpty(errors) ? (
        <p className="text-red-500 text-sm">{errors.message}</p>
      ) : loading ? (
        <p className="text-gray-500 text-sm">Đang tải thương hiệu...</p>
      ) : (
        <Select
          options={brands}
          valueKey="brand_id"
          labelKey="brand_name"
          name={name}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}
