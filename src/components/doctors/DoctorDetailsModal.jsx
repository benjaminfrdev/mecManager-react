import React from 'react';
import { Modal, Descriptions, Tag, Spin, Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const DoctorDetailsModal = ({ visible, onClose, doctor, loading }) => {
    if (!doctor && !loading) {
        return null;
    }

    const getStatusTag = (status) => {
        let color = 'blue';
        let text = 'Không Xác Định';

        if (status === 'APPROVED') {
            color = 'green';
            text = 'Đã Duyệt';
        } else if (status === 'PENDING') {
            color = 'orange';
            text = 'Chờ Duyệt';
        } else if (status === 'REJECTED') {
            color = 'red';
            text = 'Đã Từ Chối';
        } else {
            text = status || 'N/A';
        }

        return <Tag color={color}>{text.toUpperCase()}</Tag>;
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return dayjs(dateString).format('DD/MM/YYYY');
        } catch {
            return dateString;
        }
    };

    return (
        <Modal
            title={<span className="text-lg font-bold">Chi Tiết Bác Sĩ</span>}
            open={visible}
            onCancel={onClose}
            footer={null}
            width={800}
            centered
        >
            {loading ? (
                <div className="flex justify-center items-center py-12">
                    <Spin size="large" />
                </div>
            ) : doctor ? (
                <div className="space-y-6">
                    {/* Personal Information */}
                    <div>
                        <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                            Thông Tin Cá Nhân
                        </h3>
                        <Descriptions bordered column={2} size="small">
                            <Descriptions.Item label="Họ và Tên" span={2}>
                                <span className="font-medium">{doctor.fullName || 'N/A'}</span>
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày Sinh">
                                {formatDate(doctor.dob)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Số Điện Thoại">
                                {doctor.phone || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email" span={2}>
                                {doctor.email || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Địa Chỉ Hiện Tại" span={2}>
                                {doctor.currentAddress || 'N/A'}
                            </Descriptions.Item>
                        </Descriptions>
                    </div>

                    {/* Identification */}
                    <div>
                        <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                            Thông Tin CCCD
                        </h3>
                        <Descriptions bordered column={2} size="small">
                            <Descriptions.Item label="Số CCCD">
                                {doctor.cccd || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày Cấp">
                                {formatDate(doctor.cccdIssueDate)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nơi Cấp" span={2}>
                                {doctor.cccdIssuePlace || 'N/A'}
                            </Descriptions.Item>
                        </Descriptions>
                    </div>

                    {/* Professional Information */}
                    <div>
                        <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                            Thông Tin Chuyên Môn
                        </h3>
                        <Descriptions bordered column={2} size="small">
                            <Descriptions.Item label="Số Chứng Chỉ Hành Nghề">
                                {doctor.practiceCertificateNo || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày Cấp CCHN">
                                {formatDate(doctor.practiceCertificateIssueDate)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nơi Cấp CCHN" span={2}>
                                {doctor.practiceCertificateIssuePlace || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Số Giấy Phép Hành Nghề">
                                {doctor.licenseNo || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày Cấp GPHN">
                                {formatDate(doctor.licenseIssueDate)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nơi Cấp GPHN" span={2}>
                                {doctor.licenseIssuePlace || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Chứng Chỉ Hành Nghề" span={2}>
                                {doctor.practiceCertificateUrl ? (
                                    <Button
                                        type="link"
                                        icon={<DownloadOutlined />}
                                        href={doctor.practiceCertificateUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Tải Xuống CCHN
                                    </Button>
                                ) : 'Chưa có tài liệu'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Giấy Phép Hành Nghề" span={2}>
                                {doctor.licenseUrl ? (
                                    <Button
                                        type="link"
                                        icon={<DownloadOutlined />}
                                        href={doctor.licenseUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Tải Xuống GPHN
                                    </Button>
                                ) : 'Chưa có tài liệu'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Cơ Sở Làm Việc" span={2}>
                                {doctor.workplace || 'N/A'}
                            </Descriptions.Item>
                        </Descriptions>
                    </div>

                    {/* Status */}
                    <div>
                        <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                            Trạng Thái
                        </h3>
                        <Descriptions bordered column={1} size="small">
                            <Descriptions.Item label="Trạng Thái Phê Duyệt">
                                {getStatusTag(doctor.status)}
                            </Descriptions.Item>
                        </Descriptions>
                    </div>
                </div>
            ) : (
                <div className="text-center py-8 text-gray-500">
                    Không tìm thấy thông tin bác sĩ
                </div>
            )}
        </Modal>
    );
};

export default DoctorDetailsModal;
