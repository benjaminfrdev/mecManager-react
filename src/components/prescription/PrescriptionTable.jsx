// components/PrescriptionTableComponent.jsx
import React from "react";
import { Table, Empty } from "antd";

export default function PrescriptionTableComponent({
  columns,
  dataSource,
  rowKey = "id",
  pageSize = 10,
  totalLabel = "đơn thuốc",
  loading = false,
  onRowClick = null,
}) {
  const total = dataSource?.length || 0;
  return (
    <Table
      columns={columns}
      dataSource={dataSource}
      rowKey={rowKey}
      loading={loading}
      pagination={{
        pageSize: pageSize,
        showSizeChanger: true,
        showTotal: () => `Tổng ${total} ${totalLabel}`,
        locale: {
          items_per_page: "/ trang",
          jump_to: "Đến trang",
          jump_to_confirm: "xác nhận",
          page: "trang",
        },
      }}
      locale={{
        emptyText: <Empty description={`Không có ${totalLabel} nào`} />,
      }}
      rowClassName={(_, index) => (index % 2 === 0 ? "bg-white" : "bg-gray-50")}
      scroll={{ x: 800 }}
      onRow={(record) => ({
        onClick: () => onRowClick?.(record),
      })}
    />
  );
}
