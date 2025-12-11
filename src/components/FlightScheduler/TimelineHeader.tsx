'use client';

import React from 'react';
import { TimelineHeaderProps } from './types';
import { formatHour } from './utils';

export const TimelineHeader: React.FC<TimelineHeaderProps> = ({
    startHour,
    endHour,
}) => {
    return (
        <div className="flex h-16 border-b border-[#E1E1E1] bg-white sticky top-0 z-10">
            {Array.from({ length: endHour - startHour + 1 }, (_, i) => (
                <div
                    key={i}
                    className="flex-1 flex items-center justify-center min-w-[120px]"
                >
                    <span className="text-base text-[#5C5C5C] tracking-wide">
                        {formatHour(startHour + i)}
                    </span>
                </div>
            ))}
        </div>
    );
};

