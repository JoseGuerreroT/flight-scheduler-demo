import FlightScheduler from '@/components/FlightScheduler';
import { mockData } from '@/components/FlightScheduler/mockData';

export default function Home() {
    return <FlightScheduler data={mockData} startHour={0} endHour={8} />;
}
