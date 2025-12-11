'use client';

import React from 'react';
import { TimelineGridProps } from './types';
import { TimelineHeader } from './TimelineHeader';
import { TimelineRow } from './TimelineRow';
import { CurrentTimeLine } from './CurrentTimeLine';

export const TimelineGrid: React.FC<TimelineGridProps> = ({
    users,
    startHour,
    endHour,
    totalHours,
    currentTime,
    getAssignmentsForUser,
    labels,
}) => {
    return (
        <div className="flex-1 border border-[#E1E1E1] rounded-lg overflow-hidden ml-[-1px] overflow-x-auto">
            <div className="min-w-[900px] relative">
                <TimelineHeader startHour={startHour} endHour={endHour} />

                <div className="relative">
                    {/* Vertical grid lines */}
                    <div className="absolute inset-0 flex pointer-events-none">
                        {Array.from(
                            { length: endHour - startHour + 1 },
                            (_, i) => (
                                <div
                                    key={i}
                                    className="flex-1 border-l border-[#E1E1E1] min-w-[120px]"
                                />
                            ),
                        )}
                    </div>

                    <CurrentTimeLine
                        totalHours={totalHours}
                        currentTime={currentTime}
                    />

                    {users.map(user => (
                        <TimelineRow
                            key={user}
                            user={user}
                            assignments={getAssignmentsForUser(user)}
                            totalHours={totalHours}
                            labels={labels}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

