import { useAuthBootstrap } from '@/hooks/use-auth-butstrap';
import { Navigate } from 'react-router-dom';

const RootRedirect = () => {
    const user = useAuthBootstrap();

    return <Navigate to={user ? '/events' : '/login'} replace />;
};

export default RootRedirect;
