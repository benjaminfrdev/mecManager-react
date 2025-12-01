import React, { useState } from 'react';
import { Button, Card, Space } from 'antd';
import { notifySuccess, notifyError, notifyWarning, notifyInfo } from '../../utils/notification';

/**
 * Example component demonstrating all notification types
 * This is a demo component - you can integrate these patterns into your actual components
 */
const NotificationDemo = () => {
    const [loading, setLoading] = useState(false);

    // Example: Simulating API call for "Gửi hồ sơ" button
    const handleSubmitApplication = async () => {
        try {
            setLoading(true);

            // Simulate API call
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    // Randomly succeed or fail for demo purposes
                    const shouldSucceed = Math.random() > 0.5;
                    if (shouldSucceed) {
                        resolve({ success: true });
                    } else {
                        reject({
                            response: {
                                status: 400,
                                data: { message: 'Thông tin không đầy đủ' }
                            }
                        });
                    }
                }, 1500);
            });

            // Success notification
            notifySuccess(
                'Gửi hồ sơ thành công!',
                'Hồ sơ của bạn đã được gửi và đang chờ xét duyệt.'
            );

        } catch (error) {
            // Error notification
            if (error.response) {
                const status = error.response.status;

                if (status === 400) {
                    notifyError(
                        'Thông tin không hợp lệ',
                        'Vui lòng kiểm tra lại thông tin trong hồ sơ.'
                    );
                } else if (status === 500) {
                    notifyError(
                        'Lỗi máy chủ',
                        'Đã xảy ra lỗi từ phía máy chủ. Vui lòng thử lại sau.'
                    );
                } else {
                    notifyError(
                        'Gửi hồ sơ thất bại',
                        error.response.data?.message || 'Đã xảy ra lỗi. Vui lòng thử lại sau.'
                    );
                }
            } else {
                notifyError(
                    'Lỗi kết nối',
                    'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card title="Notification Demo" style={{ maxWidth: 600, margin: '20px auto' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
                <div>
                    <h3>Basic Notifications</h3>
                    <Space wrap>
                        <Button
                            type="primary"
                            onClick={() => notifySuccess('Thành công!', 'Thao tác đã được thực hiện thành công.')}
                        >
                            Success
                        </Button>
                        <Button
                            danger
                            onClick={() => notifyError('Lỗi!', 'Đã xảy ra lỗi. Vui lòng thử lại sau.')}
                        >
                            Error
                        </Button>
                        <Button
                            onClick={() => notifyWarning('Cảnh báo!', 'Vui lòng kiểm tra lại thông tin.')}
                        >
                            Warning
                        </Button>
                        <Button
                            onClick={() => notifyInfo('Thông tin', 'Đây là thông báo thông tin.')}
                        >
                            Info
                        </Button>
                    </Space>
                </div>

                <div>
                    <h3>Simulated API Call</h3>
                    <Button
                        type="primary"
                        size="large"
                        onClick={handleSubmitApplication}
                        loading={loading}
                        style={{ backgroundColor: '#52c41a' }}
                    >
                        Gửi hồ sơ (Demo)
                    </Button>
                    <p style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
                        Click to simulate API call - randomly succeeds or fails
                    </p>
                </div>
            </Space>
        </Card>
    );
};

export default NotificationDemo;
