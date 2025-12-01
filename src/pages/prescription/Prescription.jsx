import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import PrescriptionTableComponent from "../../components/prescription/PrescriptionTable";
import {
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Button, Space, Input, Popconfirm } from "antd";
export default function PrescriptionPage() {
  const [searchText, setSearchText] = useState("");
  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      prescriptionCode: "3852NBVR2D09RB",
      patientName: "Nguyễn Văn A",
      treatmentAddress: "Phòng khám abc, 253 Trương Chính, Hà Nội",
    },
    {
      id: 2,
      prescriptionCode: "3852NBVR2D09YC",
      patientName: "Trần Thị B",
      treatmentAddress: "Bệnh viện Bạch Mai, Hà Nội",
    },
    {
      id: 3,
      prescriptionCode: "3852NBVR2D09TD",
      patientName: "Phạm Quốc C",
      treatmentAddress: "Phòng khám abc, 253 Trương Chính, Hà Nội",
    },
    {
      id: 4,
      prescriptionCode: "3852NBVR2D09CH",
      patientName: "Lê Minh D",
      treatmentAddress: "Bệnh viện Việt Đức, Hà Nội",
    },
    {
      id: 5,
      prescriptionCode: "3852NBVR2D09ER",
      patientName: "Hoàng Minh Hà",
      treatmentAddress: "Phòng khám Minh Hà, 253 Trương Chính, Hà Nội",
    },
  ]);
  const handleAdd = () => { };
  const handleView = () => { };

  const handleEdit = () => { };
  const handleDelete = () => { };
  const columns = [
    {
      title: "Mã Đơn Thuốc",
      dataIndex: "prescriptionCode",
      key: "prescriptionCode",
      width: 160,
      sorter: (a, b) => a.prescriptionCode.localeCompare(b.prescriptionCode),
      render: (text) => (
        <code className="bg-gray-100 px-2.5 py-1.5 rounded text-sm font-semibold text-teal-700">
          {text}
        </code>
      ),
    },
    {
      title: "Tên Bệnh Nhân",
      dataIndex: "patientName",
      key: "patientName",
      width: 160,
      sorter: (a, b) => a.patientName.localeCompare(b.patientName),
      render: (text) => (
        <span className="font-semibold text-gray-900">{text}</span>
      ),
    },
    {
      title: "Địa Chỉ Điều Trị",
      dataIndex: "treatmentAddress",
      key: "treatmentAddress",
      render: (text) => <span className="text-gray-700 text-sm">{text}</span>,
    },
    {
      title: "Hành Động",
      key: "action",
      width: 180,
      align: "center",
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            size="small"
            className="bg-blue-600 hover:bg-blue-700 border-blue-600"
          >
            Xem
          </Button>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            size="small"
            className="border-amber-400 text-amber-600 hover:border-amber-500 hover:text-amber-700"
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xóa đơn thuốc"
            description="Bạn có chắc chắn muốn xóa đơn thuốc này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button danger icon={<DeleteOutlined />} size="small">
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <MainLayout activeMenu="prescriptions">
      <div className="bg-white rounded-lg p-6 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Danh Sách Đơn Thuốc
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Quản lý đơn thuốc của bệnh nhân
            </p>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
            size="large"
            className="bg-teal-600 hover:bg-teal-700 border-teal-600 hover:border-teal-700"
          >
            Thêm Đơn Thuốc
          </Button>
        </div>

        <div className="mb-6">
          <Input
            placeholder="Tìm kiếm theo mã đơn thuốc, tên bệnh nhân, địa chỉ..."
            prefix={<SearchOutlined className="text-gray-400" />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="large"
            className="rounded-lg"
          />
        </div>

        <PrescriptionTableComponent
          columns={columns}
          dataSource={prescriptions}
        />
      </div>
    </MainLayout>
  );
}
