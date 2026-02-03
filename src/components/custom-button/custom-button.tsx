import React, { type KeyboardEvent, type ReactNode } from 'react';

import styles from './styles.module.css';

interface ICustomButtonProps {
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

export const CustomButton: React.FC<ICustomButtonProps> = ({
    children,
    onClick,
    disabled = false,
    className = '',
}) => {

    // Эмуляция Enter и Space для div-кнопки
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (disabled) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick?.();
        }
    };

    return (
        <div
            className={`
                ${styles.customButton} 
                ${disabled ? styles.disabled : ''} 
                ${className}
            `}
            role="button"
            tabIndex={disabled ? -1 : 0} // Позволяет фокусироваться через Tab
            onClick={disabled ? undefined : onClick}
            onKeyDown={handleKeyDown}
            aria-disabled={disabled}
        >
            {children}
        </div>
    );
};
