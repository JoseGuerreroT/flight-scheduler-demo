import { Assignment } from './types';

export const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

export const getPositionPercentage = (
    time: string,
    totalHours: number = 8,
): number => {
    const minutes = timeToMinutes(time);
    const totalMinutes = totalHours * 60;
    return (minutes / totalMinutes) * 100;
};

export const getWidthPercentage = (
    start: string,
    end: string,
    totalHours: number = 8,
): number => {
    const startMinutes = timeToMinutes(start);
    const endMinutes = timeToMinutes(end);
    const durationMinutes = endMinutes - startMinutes;
    const totalMinutes = totalHours * 60;
    return (durationMinutes / totalMinutes) * 100;
};

export const generateTimeSlots = (
    startHour: number = 0,
    endHour: number = 8,
): string[] => {
    const slots: string[] = [];
    for (let i = startHour; i <= endHour; i++) {
        slots.push(`${i.toString().padStart(2, '0')}:00`);
    }
    return slots;
};

export const formatHour = (hour: number): string => {
    return `${hour.toString().padStart(2, '0')}:00`;
};

/**
 * Detecta asignaciones que se solapan en el tiempo para un mismo operador.
 * Ignora bloques de tipo 'off_shift' y 'rest' ya que no son conflictos reales.
 */
export const detectOverlaps = (
    assignments: Assignment[],
): Map<string, boolean> => {
    const overlaps = new Map<string, boolean>();

    assignments.forEach((a, i) => {
        if (a.type === 'off_shift' || a.type === 'rest') {
            return;
        }

        const hasOverlap = assignments.some(
            (b, j) =>
                i !== j &&
                a.operator === b.operator &&
                b.type !== 'off_shift' &&
                b.type !== 'rest' &&
                timeToMinutes(a.start) < timeToMinutes(b.end) &&
                timeToMinutes(a.end) > timeToMinutes(b.start),
        );

        if (hasOverlap) {
            overlaps.set(a.id, true);
        }
    });

    return overlaps;
};

/**
 * Retorna la lista de asignaciones que tienen solapamientos.
 */
export const getOverlappingAssignments = (
    assignments: Assignment[],
): Assignment[] => {
    const overlaps = detectOverlaps(assignments);
    return assignments.filter(a => overlaps.has(a.id));
};

