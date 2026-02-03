import React from 'react';
import styles from './styles.module.css';

interface CustomMessageProps {
    children: React.ReactNode;
    className?: string; //
}

export const CustomMessage: React.FC<CustomMessageProps> = ({ children, className }) => {
    const combinedClassName = className
        ? `${styles.message} ${className}`
        : styles.message;

    return (
        <div className={combinedClassName}>
            {children}
        </div>
    );
}
