import Table from "@/components/common/Table";

export default function AdminTable({
  columns,
  data,
  onEdit,
  onDelete
}) {
  const extendedColumns = [
    { key: "stt", label: "STT" },
    ...columns,
    { key: "actions", label: "Hành động" },
  ];

  const tableData = data.map((item, idx) => ({
    ...item,
    stt: (
      <span className="text-xs text-gray-400 font-medium">{idx + 1}</span>
    ),
    actions: (
      <div className="flex items-center gap-1.5">


        {/* Edit button */}
        <button
          onClick={() => onEdit && onEdit(item)}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-blue-600 hover:bg-blue-50 transition-all duration-200"
        >
          Sửa
        </button>

        {/* Delete button */}
        <button
          onClick={() => onDelete && onDelete(item)}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-rose-500 hover:bg-rose-50 transition-all duration-200"
        >
          Xóa
        </button>
      </div>
    ),
  }));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <Table
        columns={extendedColumns}
        data={tableData}
      />
    </div>
  );
}