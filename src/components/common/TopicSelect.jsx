"use client";

import { getTopics } from "@/services/topicService";
import { isEmpty } from "@/utils/validators";
import React, { useEffect, useState } from "react";
import Select from "./Select";

export default function TopicSelect({ name, value, onChange }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // Gọi API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getTopics({ trash: 0 });
        // Cấu trúc trả về có thể là { data: [...] } hoặc [...]
        const topicsList = data.data || data;
        setTopics(Array.isArray(topicsList) ? topicsList : []);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải chủ đề" });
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
        <p className="text-gray-500 text-sm">Đang tải chủ đề...</p>
      ) : (
        <Select
          options={topics}
          valueKey="topic_id" // Thử topic_id trước, nếu API trả về id thì sẽ fix sau
          labelKey="name"
          name={name}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}
