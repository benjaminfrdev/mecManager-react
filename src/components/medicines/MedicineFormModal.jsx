import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Button } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { createMedicine, updateMedicine } from '../../store/medicineSlice';

const { TextArea } = Input;

const MedicineFormModal = ({ visible, onClose, editMode }) => {
    const dispatch = useDispatch();
    const { selectedMedicine, loading } = useSelector((state) => state.medicine);
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible) {
            if (editMode && selectedMedicine) {
                form.setFieldsValue(selectedMedicine);
            } else {
                form.resetFields();
            }
        }
    }, [visible, editMode, selectedMedicine, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            if (editMode && selectedMedicine) {
                await dispatch(updateMedicine({
                    id: selectedMedicine.id,
                    medicineData: values
                })).unwrap();
            } else {
                await dispatch(createMedicine(values)).unwrap();
            }

            form.resetFields();
            onClose();
        } catch (error) {
            console.error('Form validation failed:', error);
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            title={editMode ? "Chỉnh Sửa Thuốc" : "Thêm Thuốc Mới"}
            open={visible}
            onCancel={handleCancel}
            footer={[
                <Button key="cancel" onClick={handleCancel}>
                    Hủy
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={loading}
                    onClick={handleSubmit}
                >
                    {editMode ? "Cập Nhật" : "Tạo Mới"}
                </Button>
            ]}
            width={600}
        >
            <Form
                form={form}
                layout="vertical"
                className="mt-4"
            >
                <Form.Item
                    name="medicineCode"
                    label="Mã Thuốc"
                    rules={[{ required: true, message: 'Vui lòng nhập mã thuốc' }]}
                >
                    <Input placeholder="Nhập mã thuốc" />
                </Form.Item>

                <Form.Item
                    name="medicineName"
                    label="Tên Thuốc"
                    rules={[{ required: true, message: 'Vui lòng nhập tên thuốc' }]}
                >
                    <Input placeholder="Nhập tên thuốc" />
                </Form.Item>

                <Form.Item
                    name="ingredient"
                    label="Thành Phần"
                    rules={[{ required: true, message: 'Vui lòng nhập thành phần' }]}
                >
                    <Input placeholder="Nhập thành phần hoạt chất" />
                </Form.Item>

                <Form.Item
                    name="quantity"
                    label="Số Lượng"
                    rules={[
                        { required: true, message: 'Vui lòng nhập số lượng' },
                        { type: 'number', min: 0, message: 'Số lượng phải là số dương' }
                    ]}
                >
                    <InputNumber
                        placeholder="Nhập số lượng"
                        className="w-full"
                        min={0}
                    />
                </Form.Item>

                <Form.Item
                    name="usageInstructions"
                    label="Hướng Dẫn Sử Dụng"
                    rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn sử dụng' }]}
                >
                    <TextArea
                        rows={4}
                        placeholder="Nhập hướng dẫn sử dụng"
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default MedicineFormModal;
