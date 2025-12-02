import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Input, Button, Space, Tooltip, Popconfirm } from "antd";
import {
    SearchOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined,
    PlusOutlined
} from "@ant-design/icons";
import MainLayout from "../../layouts/MainLayout";
import { fetchMedicines, searchMedicines, deleteMedicine, clearSuccess, clearError, setSelectedMedicine } from "../../store/medicineSlice";
import { notifySuccess, notifyError } from "../../utils/notification";
import MedicineFormModal from "../../components/medicines/MedicineFormModal";
import MedicineDetailsModal from "../../components/medicines/MedicineDetailsModal";

const MedicinesPage = () => {
    const dispatch = useDispatch();
    const { medicines, loading, successMessage, error } = useSelector((state) => state.medicine);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [formModalVisible, setFormModalVisible] = useState(false);
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        dispatch(fetchMedicines());
    }, [dispatch]);

    useEffect(() => {
        if (successMessage) {
            notifySuccess('Thành công!', successMessage);
            dispatch(clearSuccess());
        }
        if (error) {
            notifyError('Lỗi!', error);
            dispatch(clearError());
        }
    }, [successMessage, error, dispatch]);

    const handleDelete = (id) => {
        dispatch(deleteMedicine(id));
    };

    const handleSearch = () => {
        setCurrentPage(1);
        dispatch(searchMedicines({
            searchTerm,
            page: 0,
            pageSize
        }));
    };

    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
        setPageSize(pagination.pageSize);

        if (searchTerm) {
            dispatch(searchMedicines({
                searchTerm,
                page: pagination.current - 1,
                pageSize: pagination.pageSize
            }));
        } else {
            dispatch(fetchMedicines());
        }
    };

    const handleAddMedicine = () => {
        setEditMode(false);
        dispatch(setSelectedMedicine(null));
        setFormModalVisible(true);
    };

    const handleEditMedicine = (medicine) => {
        setEditMode(true);
        dispatch(setSelectedMedicine(medicine));
        setFormModalVisible(true);
    };

    const handleViewDetails = (medicine) => {
        dispatch(setSelectedMedicine(medicine));
        setDetailsModalVisible(true);
    };

    const handleCloseFormModal = () => {
        setFormModalVisible(false);
        dispatch(setSelectedMedicine(null));
        dispatch(fetchMedicines());
    };

    const handleCloseDetailsModal = () => {
        setDetailsModalVisible(false);
        dispatch(setSelectedMedicine(null));
    };

    const columns = [
        {
            title: "Mã Thuốc",
            dataIndex: "medicineCode",
            key: "medicineCode",
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: "Tên Thuốc",
            dataIndex: "medicineName",
            key: "medicineName",
        },
        {
            title: "Thành Phần",
            dataIndex: "ingredient",
            key: "ingredient",
        },
        {
            title: "Số Lượng",
            dataIndex: "quantity",
            key: "quantity",
            render: (quantity) => <span className="font-semibold">{quantity}</span>,
        },
        {
            title: "Hướng Dẫn Sử Dụng",
            dataIndex: "usageInstructions",
            key: "usageInstructions",
            ellipsis: true,
        },
        {
            title: "Hành Động",
            key: "action",
            render: (_, record) => (
                <Space size="small">
                    <Tooltip title="Xem Chi Tiết">
                        <Button
                            icon={<EyeOutlined />}
                            size="small"
                            onClick={() => handleViewDetails(record)}
                        />
                    </Tooltip>
                    <Tooltip title="Chỉnh Sửa">
                        <Button
                            type="default"
                            icon={<EditOutlined />}
                            size="small"
                            onClick={() => handleEditMedicine(record)}
                        />
                    </Tooltip>
                    <Popconfirm
                        title="Xóa Thuốc"
                        description="Bạn có chắc chắn muốn xóa thuốc này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button danger icon={<DeleteOutlined />} size="small" />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <MainLayout activeMenu="medicines">
            <div className="bg-white rounded-lg p-6 shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Quản Lý Thuốc
                        </h2>
                        <p className="text-gray-600 text-sm mt-1">
                            Quản lý kho thuốc
                        </p>
                    </div>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        size="large"
                        onClick={handleAddMedicine}
                        className="bg-green-600 hover:bg-green-700 border-green-600 hover:border-green-700"
                    >
                        Thêm Thuốc
                    </Button>
                </div>

                {/* Search Section */}
                <div className="mb-6 flex gap-4">
                    <Input
                        placeholder="Tìm kiếm thuốc..."
                        prefix={<SearchOutlined className="text-gray-400" />}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onPressEnter={handleSearch}
                        allowClear
                        className="max-w-md"
                    />
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={handleSearch}
                    >
                        Tìm Kiếm
                    </Button>
                </div>

                {/* Table Section */}
                <Table
                    columns={columns}
                    dataSource={medicines || []}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: medicines?.length || 0,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} thuốc`
                    }}
                    onChange={handleTableChange}
                    scroll={{ x: true }}
                />
            </div>

            {/* Medicine Form Modal */}
            <MedicineFormModal
                visible={formModalVisible}
                onClose={handleCloseFormModal}
                editMode={editMode}
            />

            {/* Medicine Details Modal */}
            <MedicineDetailsModal
                visible={detailsModalVisible}
                onClose={handleCloseDetailsModal}
                medicine={useSelector((state) => state.medicine.selectedMedicine)}
            />
        </MainLayout>
    );
};

export default MedicinesPage;
