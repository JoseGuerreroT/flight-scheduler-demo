'use client';

import React from 'react';
import { TimelineRowProps } from './types';
import { TimelineBlock } from './TimelineBlock';
import { timeToMinutes, detectOverlaps } from './utils';

export const TimelineRow: React.FC<TimelineRowProps> = ({
    assignments,
    totalHours,
    labels,
}) => {
    const overlaps = detectOverlaps(assignments);

    return (
        <div className="h-[92px] relative border-b border-[#E1E1E1] bg-white/50">
            {assignments.map(assignment => {
                const isOverlapping = overlaps.has(assignment.id);
                return (
                    <div
                        key={assignment.id}
                        className="absolute top-1/2 -translate-y-1/2"
                        style={{
                            left: `${(timeToMinutes(assignment.start) / (totalHours * 60)) * 100}%`,
                            width: `${((timeToMinutes(assignment.end) - timeToMinutes(assignment.start)) / (totalHours * 60)) * 100}%`,
                        }}
                    >
                        <TimelineBlock
                            assignment={assignment}
                            labels={labels}
                            isOverlapping={isOverlapping}
                        />
                    </div>
                );
            })}
        </div>
    );
};

