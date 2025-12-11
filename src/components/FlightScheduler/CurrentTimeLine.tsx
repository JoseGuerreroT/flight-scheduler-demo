'use client';

import React from 'react';
import { CurrentTimeLineProps } from './types';
import { getPositionPercentage } from './utils';

export const CurrentTimeLine: React.FC<CurrentTimeLineProps> = ({
    totalHours,
    currentTime,
}) => {
    const position = getPositionPercentage(currentTime, totalHours);

    if (position < 0 || position > 100) {
        return null;
    }

    return (
        <div
            className="absolute top-0 bottom-0 w-[3px] z-20 pointer-events-none"
            style={{ left: `${position}%` }}
        >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#E91E63]" />
            <div className="absolute top-3 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#E91E63]" />
        </div>
    );
};

