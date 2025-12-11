'use client';

import React from 'react';
import { TimelineBlockProps } from './types';
import { ArrowUpIcon, ArrowDownIcon, AlertIcon } from './icons';

const DEFAULT_LABELS = {
    restLabel: 'Descanso',
    offShiftLabel: 'Fora de turno',
};

export const TimelineBlock: React.FC<TimelineBlockProps> = ({
    assignment,
    labels = DEFAULT_LABELS,
    isOverlapping = false,
}) => {
    const getBlockStyles = () => {
        switch (assignment.type) {
            case 'rest':
                return 'bg-[#F3F2F6]';
            case 'off_shift':
                return 'bg-[#F3F2F6] border-2 border-dashed border-[#B8B8B8] opacity-40';
            case 'loading':
                return 'bg-white/80 border border-[#D236BB]';
            case 'unloading':
                return 'bg-white/80 border border-[#4CA2C2]';
            default:
                return 'bg-white border border-gray-300';
        }
    };

    if (assignment.type === 'off_shift') {
        return (
            <div
                className={`h-[70px] flex items-center justify-center px-4 py-1 rounded-lg ${getBlockStyles()}`}
            >
                <span className="text-[#5C5C5C] font-bold text-lg whitespace-nowrap">
                    {labels.offShiftLabel}
                </span>
            </div>
        );
    }

    if (assignment.type === 'rest') {
        return (
            <div
                className={`h-[70px] flex items-center justify-center px-4 py-1 rounded-lg ${getBlockStyles()}`}
            >
                <span className="text-[#303030] font-bold text-lg whitespace-nowrap">
                    {labels.restLabel}
                </span>
            </div>
        );
    }

    const isLoading = assignment.type === 'loading';

    return (
        <div
            className={`h-[70px] flex flex-col items-center justify-center px-2 rounded-lg ${getBlockStyles()}`}
        >
            <div className="flex flex-col items-center text-center leading-tight">
                <span className="font-bold text-lg text-[#303030]">
                    {assignment.flight}
                </span>
                <span className="text-base text-[#303030]">
                    {assignment.code}
                </span>
            </div>
            <div className="flex items-center gap-0">
                {isLoading ? <ArrowUpIcon /> : <ArrowDownIcon />}
                {isOverlapping && <AlertIcon />}
            </div>
        </div>
    );
};

