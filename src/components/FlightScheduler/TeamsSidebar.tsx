'use client';

import React from 'react';
import { TeamsSidebarProps } from './types';
import { AlertIcon } from './icons';

const DEFAULT_TITLE = 'Equipes';

export const TeamsSidebar: React.FC<TeamsSidebarProps> = ({
    users,
    userHasOverlap,
    title = DEFAULT_TITLE,
}) => {
    return (
        <div className="w-[200px] min-w-[200px] bg-white border border-[#E1E1E1] rounded-lg overflow-hidden">
            <div className="h-16 flex items-center px-4 border-b border-[#E1E1E1]">
                <h3 className="text-2xl font-bold text-[#303030] tracking-wide">
                    {title}
                </h3>
            </div>
            <div className="flex flex-col">
                {users.map(user => {
                    const hasOverlap = userHasOverlap(user);
                    return (
                        <div
                            key={user}
                            className="h-[92px] flex items-center px-3 border-b border-[#E1E1E1]"
                        >
                            <div
                                className={`flex items-center w-full px-4 py-3 border rounded-lg h-[72px]
                                    ${
                                        hasOverlap
                                            ? 'bg-[#FFF9E6] border-[#D87706]'
                                            : 'bg-white border-[#E1E1E1]'
                                    }`}
                            >
                                <span className="font-bold text-base text-[#303030] flex-1">
                                    {user}
                                </span>
                                {hasOverlap && <AlertIcon size={24} />}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

