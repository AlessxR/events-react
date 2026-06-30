import { ensureAuthBootstraped } from '@/app/auth-bootstrap';
import { use } from 'react';

export function useAuthBootstrap() {
    use(ensureAuthBootstraped());

    return useAuthBootstrap((state) => state.user);
}
