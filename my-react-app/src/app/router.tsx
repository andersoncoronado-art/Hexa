import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PageWrapper } from '@/ui/components/layout'
import { PrivateRoute } from '@/shared/components/PrivateRoute'

import { LoginPage }    from '@/modules/auth/ui/pages/LoginPage'
import { RegisterPage } from '@/modules/auth/ui/pages/RegisterPage'

import { ExamplePage }  from '@/modules/module-x/ui/pages/ExamplePage'
import { RealtimePage } from '@/modules/realtime/ui/pages/RealtimePage'

export const router = createBrowserRouter([
  { path: '/login',    element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    element: <PrivateRoute />,
    children: [
      {
        path: '/',
        element: <PageWrapper />,
        children: [
          { index: true,      element: <Navigate to="/example" replace /> },
          { path: 'example',  element: <ExamplePage /> },
          { path: 'realtime', element: <RealtimePage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])
