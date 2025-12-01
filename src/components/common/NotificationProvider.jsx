import React from 'react';
import { ConfigProvider } from 'antd';

/**
 * NotificationProvider component to configure global notification settings
 * Wrap your app with this component to ensure consistent notification styling
 */
const NotificationProvider = ({ children }) => {
    return (
        <ConfigProvider
            theme={{
                components: {
                    Notification: {
                        width: 384,
                    },
                },
            }}
        >
            {children}
        </ConfigProvider>
    );
};

export default NotificationProvider;
