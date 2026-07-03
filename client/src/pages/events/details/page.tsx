import { useAuthStore } from '@/stores/auth-store';
import { useEventsStore } from '@/stores/events-store';
import { useParams } from 'react-router-dom';

export function EventDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const user = useAuthStore((s) => s.user);
    const joinedEvents = useEventsStore((s) => s.joinedEvents);
    const joinEvent = useEventsStore((s) => s.joinEvent);
    const leaveEvent = useEventsStore((s) => s.leaveEvent);
    const mutationLoading = useEventsStore((s) => s.mutationLoading);
}
