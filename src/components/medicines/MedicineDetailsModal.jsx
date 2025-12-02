import React from 'react';
import { Modal, Descriptions } from 'antd';

const MedicineDetailsModal = ({ visible, onClose, medicine }) => {
    if (!medicine) {
        return null;
    }

    return (
        <Modal
            title={<span className="text-lg font-bold">Chi Tiết Thuốc</span>}
            open={visible}
            onCancel={onClose}
            footer={null}
            width={700}
            centered
        >
            <div className="space-y-6 mt-4">
                {/* Basic Information */}
                <div>
                    <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                        Thông Tin Cơ Bản
                    </h3>
                    <Descriptions bordered column={2} size="small">
                        <Descriptions.Item label="Mã Thuốc" span={1}>
                            <span className="font-medium">{medicine.medicineCode || 'N/A'}</span>
                        </Descriptions.Item>
                        <Descriptions.Item label="Tên Thuốc" span={1}>
                            <span className="font-medium">{medicine.medicineName || 'N/A'}</span>
                        </Descriptions.Item>
                        <Descriptions.Item label="Thành Phần" span={2}>
                            {medicine.ingredient || 'N/A'}
                        </Descriptions.Item>
                        <Descriptions.Item label="Số Lượng" span={2}>
                            <span className="font-semibold text-blue-600">
                                {medicine.quantity !== undefined ? medicine.quantity : 'N/A'}
                            </span>
                        </Descriptions.Item>
                    </Descriptions>
                </div>

                {/* Usage Instructions */}
                <div>
                    <h3 className="text-base font-semibold mb-3 text-gray-700 border-b pb-2">
                        Hướng Dẫn Sử Dụng
                    </h3>
                    <Descriptions bordered column={1} size="small">
                        <Descriptions.Item label="Hướng Dẫn">
                            <div className="whitespace-pre-wrap">
                                {medicine.usageInstructions || 'N/A'}
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                </div>
            </div>
        </Modal>
    );
};

export default MedicineDetailsModal;
