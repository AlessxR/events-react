import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './router/root-layout';
import RootRedirect from './router/root-redirect';
import { GuestRoute } from './router/guest-route';
import { ProtectedRoute } from './router/protected-route';

export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <RootRedirect />,
            },
            {
                element: <GuestRoute />,
                children: [],
            },
            {
                element: <ProtectedRoute />
            }
        ],
    },
]);
