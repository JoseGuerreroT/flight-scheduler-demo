import React from 'react';

export const ArrowUpIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 20,
    color = '#D236BB',
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 4L12 20M12 4L6 10M12 4L18 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const ArrowDownIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 20,
    color = '#4CA2C2',
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 20L12 4M12 20L6 14M12 20L18 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const AlertIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 20,
    color = '#D87706',
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="12" cy="12" r="10" fill={color} />
        <path
            d="M12 7V13M12 16V17"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </svg>
);

