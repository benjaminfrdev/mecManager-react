import React from 'react';
import { notification } from 'antd';
import {
    CheckCircleOutlined,
    CloseCircleOutlined,
    ExclamationCircleOutlined,
    InfoCircleOutlined
} from '@ant-design/icons';

/**
 * Notification utility for displaying toast messages
 * @param {string} type - Type of notification: 'success', 'error', 'warning', 'info'
 * @param {string} message - Main message title
 * @param {string} description - Detailed description (optional)
 * @param {number} duration - Duration in seconds (default: 4.5)
 */
export const showNotification = ({
    type = 'info',
    message,
    description = '',
    duration = 4.5,
    placement = 'topRight'
}) => {
    const config = {
        message,
        description,
        duration,
        placement,
        style: {
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        }
    };

    // Add appropriate icon based on type
    switch (type) {
        case 'success':
            notification.success({
                ...config,
                icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
            });
            break;
        case 'error':
            notification.error({
                ...config,
                icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
            });
            break;
        case 'warning':
            notification.warning({
                ...config,
                icon: <ExclamationCircleOutlined style={{ color: '#faad14' }} />,
            });
            break;
        case 'info':
        default:
            notification.info({
                ...config,
                icon: <InfoCircleOutlined style={{ color: '#1890ff' }} />,
            });
            break;
    }
};

// Convenience methods for common notification types
export const notifySuccess = (message, description = '') => {
    showNotification({ type: 'success', message, description });
};

export const notifyError = (message, description = '') => {
    showNotification({ type: 'error', message, description });
};

export const notifyWarning = (message, description = '') => {
    showNotification({ type: 'warning', message, description });
};

export const notifyInfo = (message, description = '') => {
    showNotification({ type: 'info', message, description });
};
