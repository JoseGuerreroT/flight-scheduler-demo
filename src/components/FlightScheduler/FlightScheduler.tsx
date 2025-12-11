'use client';

import React from 'react';
import { SchedulerProps } from './types';
import { TeamsSidebar } from './TeamsSidebar';
import { TimelineGrid } from './TimelineGrid';
import { detectOverlaps } from './utils';

const DEFAULT_LABELS = {
    teamsTitle: 'Equipes',
    restLabel: 'Descanso',
    offShiftLabel: 'Fora de turno',
};

export const FlightScheduler: React.FC<SchedulerProps> = ({
    data,
    startHour = 0,
    endHour = 8,
    currentTime = '03:30',
    labels = DEFAULT_LABELS,
}) => {
    const totalHours = endHour - startHour;

    const getAssignmentsForUser = (user: string) => {
        return data.assignments.filter(a => a.operator === user);
    };

    const userHasOverlap = (user: string) => {
        const userAssignments = getAssignmentsForUser(user);
        const overlaps = detectOverlaps(userAssignments);
        return overlaps.size > 0;
    };

    return (
        <div className="w-full min-h-screen bg-[#FAFCFF]">
            <main className="p-8">
                <section className="flex gap-0">
                    <TeamsSidebar
                        users={data.users}
                        userHasOverlap={userHasOverlap}
                        title={labels.teamsTitle}
                    />
                    <TimelineGrid
                        users={data.users}
                        startHour={startHour}
                        endHour={endHour}
                        totalHours={totalHours}
                        currentTime={currentTime}
                        getAssignmentsForUser={getAssignmentsForUser}
                        labels={labels}
                    />
                </section>
            </main>
        </div>
    );
};

export default FlightScheduler;

