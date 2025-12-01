import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Input, Button, Space, Tag, Tooltip, Card, Row, Col, Popconfirm } from "antd";
import {
    SearchOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined,
    CheckCircleOutlined,
    InfoCircleOutlined
} from "@ant-design/icons";
import MainLayout from "../../layouts/MainLayout";
import { fetchDoctors, deleteDoctor, clearSuccess, clearError } from "../../store/doctorSlice";
import { notifySuccess, notifyError } from "../../utils/notification";

const DoctorsPage = () => {
    const dispatch = useDispatch();
    const { doctors, loading, successMessage, error } = useSelector((state) => state.doctor);
    const [searchText, setSearchText] = useState("");
    const [searchedColumn, setSearchedColumn] = useState("");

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

    // Filter doctors based on search inputs
    const filteredDoctors = doctors.length > 0 ? doctors?.filter((doctor) => {
        const matchPracticeCert = doctor.practiceCertificateNo
            ?.toLowerCase()
            .includes(practiceCertSearch.toLowerCase());
        const matchLicense = doctor.licenseNo
            ?.toLowerCase()
            .includes(licenseSearch.toLowerCase());

        // If search inputs are empty, return true (match all)
        const practiceCertCondition = practiceCertSearch ? matchPracticeCert : true;
        const licenseCondition = licenseSearch ? matchLicense : true;

        return practiceCertCondition && licenseCondition;
    }) : [];

    const columns = [
        {
            title: "Full Name",
            dataIndex: "fullName",
            key: "fullName",
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Practice Cert No.",
            dataIndex: "practiceCertificateNo",
            key: "practiceCertificateNo",
        },
        {
            title: "License No.",
            dataIndex: "licenseNo",
            key: "licenseNo",
        },
        {
            title: "Status",
            key: "status",
            dataIndex: "status", // Assuming API returns a status field, otherwise we might need to derive it
            render: (status) => {
                let color = "geekblue";
                let text = "Unknown";

                // Example status logic - adjust based on actual API data
                if (status === "APPROVED") {
                    color = "green";
                    text = "Approved";
                } else if (status === "PENDING") {
                    color = "orange";
                    text = "Pending";
                } else if (status === "REJECTED") {
                    color = "red";
                    text = "Rejected";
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
            title: "Actions",
            key: "action",
            render: (_, record) => (
                <Space size="small">
                    <Tooltip title="View Details">
                        <Button icon={<EyeOutlined />} size="small" />
                    </Tooltip>
                    <Tooltip title="Approve">
                        <Button
                            type="primary"
                            ghost
                            icon={<CheckCircleOutlined />}
                            size="small"
                            className="text-green-600 border-green-600 hover:bg-green-50"
                        />
                    </Tooltip>
                    <Tooltip title="Update">
                        <Button type="default" icon={<EditOutlined />} size="small" />
                    </Tooltip>
                    <Tooltip title="Require More Info">
                        <Button icon={<InfoCircleOutlined />} size="small" />
                    </Tooltip>
                    <Popconfirm
                        title="Delete Doctor"
                        description="Are you sure you want to delete this doctor?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Yes"
                        cancelText="No"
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
                            Doctor Management
                        </h2>
                        <p className="text-gray-600 text-sm mt-1">
                            Manage doctor profiles and approvals
                        </p>
                    </div>
                    <Button
                        type="primary"
                        icon={<CheckCircleOutlined />}
                        size="large"
                        className="bg-teal-600 hover:bg-teal-700 border-teal-600 hover:border-teal-700"
                    >
                        Approve All
                    </Button>
                </div>

                {/* Search Section */}
                <div className="mb-6">
                    <Row gutter={[16, 16]}>
                        <Col xs={24} sm={12} md={8}>
                            <Input
                                placeholder="Search by Practice Certificate No."
                                prefix={<SearchOutlined className="text-gray-400" />}
                                value={practiceCertSearch}
                                onChange={(e) => setPracticeCertSearch(e.target.value)}
                                allowClear
                            />
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Input
                                placeholder="Search by License No."
                                prefix={<SearchOutlined className="text-gray-400" />}
                                value={licenseSearch}
                                onChange={(e) => setLicenseSearch(e.target.value)}
                                allowClear
                            />
                        </Col>
                        <Col xs={24} sm={12} md={8} className="flex items-center">
                            <Button type="primary" icon={<SearchOutlined />}>
                                Search
                            </Button>
                        </Col>
                    </Row>
                </div>

                {/* Table Section */}
                <Table
                    columns={columns}
                    dataSource={filteredDoctors}
                    rowKey="id" // Assuming 'id' is the unique key
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                    scroll={{ x: true }}
                />
            </div>
        </MainLayout>
    );
};

export default DoctorsPage;
