import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Input, Button, Space, Tag, Tooltip, Card, Row, Col, Popconfirm } from "antd";
import {
    SearchOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    InfoCircleOutlined,
    PlusOutlined
} from "@ant-design/icons";
import MainLayout from "../../layouts/MainLayout";
import { fetchDoctors, getDoctorById, deleteDoctor, updateDoctorStatus, clearSuccess, clearError, clearSelectedDoctor } from "../../store/doctorSlice";
import { notifySuccess, notifyError } from "../../utils/notification";
import DoctorDetailsModal from "../../components/doctors/DoctorDetailsModal";
import DoctorForm from "../../components/user/DoctorForm";

const DoctorsPage = () => {
    const dispatch = useDispatch();
    const { doctors, selectedDoctor, loading, detailsLoading, successMessage, error } = useSelector((state) => state.doctor);
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);
    const [addDoctorModalVisible, setAddDoctorModalVisible] = useState(false);
    const [editDoctorModalVisible, setEditDoctorModalVisible] = useState(false);
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // Search states
    const [practiceCertSearch, setPracticeCertSearch] = useState("");
    const [licenseSearch, setLicenseSearch] = useState("");

    useEffect(() => {
        dispatch(fetchDoctors());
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
        dispatch(deleteDoctor(id));
    };

    const handleUpdateStatus = (doctor, status) => {
        dispatch(updateDoctorStatus({ doctor, status }));
    };

    const handleViewDetail = (id) => {
        dispatch(getDoctorById(id));
        setDetailsModalVisible(true);
    };

    const handleCloseDetailsModal = () => {
        setDetailsModalVisible(false);
        dispatch(clearSelectedDoctor());
    };

    const handleAddDoctor = () => {
        setAddDoctorModalVisible(true);
    };

    const handleCloseDoctorForm = () => {
        setAddDoctorModalVisible(false);
        setEditDoctorModalVisible(false);
        setEditingDoctor(null);
        // Refresh the doctors list after adding/updating a doctor
        dispatch(fetchDoctors());
    };

    const handleEdit = (doctor) => {
        setEditingDoctor(doctor);
        setEditDoctorModalVisible(true);
    };

    const handleSearch = () => {
        // Reset to page 1 when searching
        setCurrentPage(1);

        dispatch(fetchDoctors({
            practiceCertificateNo: practiceCertSearch,
            licenseNo: licenseSearch,
            page: 0, // API uses 0-based indexing
            pageSize: pageSize
        }));
    };

    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
        setPageSize(pagination.pageSize);

        // Dispatch fetchDoctors with current search params and new pagination
        dispatch(fetchDoctors({
            practiceCertificateNo: practiceCertSearch,
            licenseNo: licenseSearch,
            page: pagination.current - 1, // API uses 0-based indexing
            pageSize: pagination.pageSize
        }));
    };



    const columns = [
        {
            title: "Họ và Tên",
            dataIndex: "fullName",
            key: "fullName",
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: "Số Điện Thoại",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Số CCHN",
            dataIndex: "practiceCertificateNo",
            key: "practiceCertificateNo",
        },
        {
            title: "Số GPHN",
            dataIndex: "licenseNo",
            key: "licenseNo",
        },
        {
            title: "Trạng Thái",
            key: "status",
            dataIndex: "status", // Assuming API returns a status field, otherwise we might need to derive it
            render: (status) => {
                let color = "geekblue";
                let text = "Unknown";

                // Example status logic - adjust based on actual API data
                if (status === "APPROVED") {
                    color = "green";
                    text = "Đã Duyệt";
                } else if (status === "PENDING") {
                    color = "orange";
                    text = "Chờ Duyệt";
                } else if (status === "REJECTED") {
                    color = "red";
                    text = "Đã Từ Chối";
                } else {
                    color = "blue";
                    text = status || "N/A";
                }

                return (
                    <Tag color={color} key={status}>
                        {text.toUpperCase()}
                    </Tag>
                );
            },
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
                            onClick={() => handleViewDetail(record.id)}
                        />
                    </Tooltip>
                    <Tooltip title="Phê Duyệt">
                        <Button
                            type="primary"
                            ghost
                            icon={<CheckCircleOutlined />}
                            size="small"
                            className="text-green-600 border-green-600 hover:bg-green-50"
                            onClick={() => handleUpdateStatus(record, 'APPROVED')}
                            disabled={record.status === "APPROVED"}
                        />
                    </Tooltip>
                    <Tooltip title="Từ Chối">
                        <Button
                            type="primary"
                            ghost
                            icon={<CloseCircleOutlined />}
                            size="small"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                            onClick={() => handleUpdateStatus(record, 'REJECTED')}
                            disabled={record.status === "REJECTED"}
                        />
                    </Tooltip>
                    <Tooltip title="Cập Nhật">
                        <Button
                            type="default"
                            icon={<EditOutlined />}
                            size="small"
                            onClick={() => handleEdit(record)}
                        />
                    </Tooltip>
                    <Tooltip title="Yêu Cầu Thêm Thông Tin">
                        <Button icon={<InfoCircleOutlined />} size="small" />
                    </Tooltip>
                    <Popconfirm
                        title="Xóa Bác Sĩ"
                        description="Bạn có chắc chắn muốn xóa bác sĩ này?"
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
        <MainLayout activeMenu="doctors">
            <div className="bg-white rounded-lg p-6 shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Quản Lý Bác Sĩ
                        </h2>
                        <p className="text-gray-600 text-sm mt-1">
                            Quản lý hồ sơ và phê duyệt bác sĩ
                        </p>
                    </div>
                    <Space>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            size="large"
                            onClick={handleAddDoctor}
                            className="bg-green-600 hover:bg-green-700 border-green-600 hover:border-green-700"
                        >
                            Thêm Bác Sĩ
                        </Button>
                        <Button
                            type="primary"
                            icon={<CheckCircleOutlined />}
                            size="large"
                            className="bg-teal-600 hover:bg-teal-700 border-teal-600 hover:border-teal-700"
                        >
                            Phê Duyệt Tất Cả
                        </Button>
                    </Space>
                </div>

                {/* Search Section */}
                <div className="mb-6">
                    <Row gutter={[16, 16]}>
                        <Col xs={24} sm={12} md={8}>
                            <Input
                                placeholder="Tìm theo số CCHN"
                                prefix={<SearchOutlined className="text-gray-400" />}
                                value={practiceCertSearch}
                                onChange={(e) => setPracticeCertSearch(e.target.value)}
                                allowClear
                            />
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Input
                                placeholder="Tìm theo số GPHN"
                                prefix={<SearchOutlined className="text-gray-400" />}
                                value={licenseSearch}
                                onChange={(e) => setLicenseSearch(e.target.value)}
                                allowClear
                            />
                        </Col>
                        <Col xs={24} sm={12} md={8} className="flex items-center">
                            <Button
                                type="primary"
                                icon={<SearchOutlined />}
                                onClick={handleSearch}
                            >
                                Tìm Kiếm
                            </Button>
                        </Col>
                    </Row>
                </div>

                {/* Table Section */}
                <Table
                    columns={columns}
                    dataSource={doctors || []}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: doctors?.length || 0,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} bác sĩ`
                    }}
                    onChange={handleTableChange}
                    scroll={{ x: true }}
                />
            </div>

            {/* Doctor Details Modal */}
            <DoctorDetailsModal
                visible={detailsModalVisible}
                onClose={handleCloseDetailsModal}
                doctor={selectedDoctor}
                loading={detailsLoading}
            />

            {/* Add Doctor Form Modal */}
            <DoctorForm
                visible={addDoctorModalVisible}
                onClose={handleCloseDoctorForm}
                mode="create"
            />

            {/* Edit Doctor Form Modal */}
            <DoctorForm
                visible={editDoctorModalVisible}
                onClose={handleCloseDoctorForm}
                doctor={editingDoctor}
                mode="update"
            />
        </MainLayout>
    );
};

export default DoctorsPage;
