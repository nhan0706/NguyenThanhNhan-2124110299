"use client";

import { getCategories } from "@/services/categoryService";
import { isEmpty } from "@/utils/validators";
import React, { useEffect, useState } from "react";
import Select from "./Select";

export default function CategorySelect({ name, value, onChange }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // Gọi API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getCategories({ trash: 0 });
        setCategories(data.data || data);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải danh mục" });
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
        <p className="text-gray-500 text-sm">Đang tải danh mục...</p>
      ) : (
        <Select
          options={categories}
          valueKey="cat_id"
          labelKey="cat_name"
          name={name}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}
