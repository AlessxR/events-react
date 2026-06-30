import { Suspense } from 'react';

import { RouterProvider } from 'react-router-dom';
import { appRouter } from './router';

export const AppRouterProvider = () => {
    return (
        <Suspense
            fallback={
                <div className="grid min-h-svh place-items-center text-sm text-muted-foreground">
                    Загрузка...
                </div>
            }
        >
            <RouterProvider router={appRouter}></RouterProvider>
        </Suspense>
    );
};

export default AppRouterProvider;
