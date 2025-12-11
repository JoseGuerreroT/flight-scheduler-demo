export type AssignmentType = 'loading' | 'unloading' | 'rest' | 'off_shift';

export type Assignment = {
    id: string;
    operator: string;
    flight: string | null;
    code: string | null;
    start: string;
    end: string;
    type: AssignmentType;
};

export type UnassignedFlight = {
    id: string;
    flight: string;
    code: string;
    schedule: string;
    type: 'loading' | 'unloading';
};

export type FlightSchedulerData = {
    users: string[];
    assignments: Assignment[];
    unassignedFlights: UnassignedFlight[];
};

export type SchedulerProps = {
    data: FlightSchedulerData;
    startHour?: number;
    endHour?: number;
    currentTime?: string;
    labels?: SchedulerLabels;
};

export type SchedulerLabels = {
    teamsTitle?: string;
    restLabel?: string;
    offShiftLabel?: string;
};

export type TimelineRowProps = {
    user: string;
    assignments: Assignment[];
    totalHours: number;
    labels?: SchedulerLabels;
};

export type TimelineBlockProps = {
    assignment: Assignment;
    labels?: SchedulerLabels;
    isOverlapping?: boolean;
};

export type TeamsSidebarProps = {
    users: string[];
    userHasOverlap: (user: string) => boolean;
    title?: string;
};

export type TimelineGridProps = {
    users: string[];
    startHour: number;
    endHour: number;
    totalHours: number;
    currentTime: string;
    getAssignmentsForUser: (user: string) => Assignment[];
    labels?: SchedulerLabels;
};

export type TimelineHeaderProps = {
    startHour: number;
    endHour: number;
};

export type CurrentTimeLineProps = {
    totalHours: number;
    currentTime: string;
};

