import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout, PageNotFound, ErrorPage, LoginPage } from '../pages';
import ProtectedRoute from './ProtectedRoutes';

import LoadingSpinner from '../components/LoadingSpinner';

const LandingPage = lazy(() => import('../pages/LandingPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const BlogPage = lazy(() => import('../pages/BlogPage'));
const ProductPage = lazy(() => import('../pages/ProductPage'));
const ContactUsPage = lazy(() => import('../pages/ContactUsPage'));

const DashboardLayout = lazy(() =>
  import('../pages/Dashboard/DashboardLayout')
);
const Customers = lazy(() => import('../pages/Dashboard/customers/page'));
const DashboardOverview = lazy(() =>
  import('../pages/Dashboard/DashboardOverview')
);
const Settings = lazy(() => import('../pages/Dashboard/settings/page'));
const Invoices = lazy(() => import('../pages/Dashboard/invoices/page'));

const fallback = <LoadingSpinner />;

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={fallback}>
            <LandingPage />
          </Suspense>
        ),
      },
      {
        path: 'about',
        element: (
          <Suspense fallback={fallback}>
            <AboutPage />
          </Suspense>
        ),
      },
      {
        path: 'blog',
        element: (
          <Suspense fallback={fallback}>
            <BlogPage />
          </Suspense>
        ),
      },

      {
        path: 'products',
        element: (
          <Suspense fallback={fallback}>
            <ProductPage />
          </Suspense>
        ),
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'dashboard',
            element: (
              <Suspense fallback={fallback}>
                <DashboardLayout />
              </Suspense>
            ),
            children: [
              {
                index: true,
                element: (
                  <Suspense fallback={fallback}>
                    <DashboardOverview />
                  </Suspense>
                ),
              },

              {
                path: 'customers',
                element: (
                  <Suspense fallback={fallback}>
                    <Customers />
                  </Suspense>
                ),
              },
              {
                path: 'settings',
                element: (
                  <Suspense fallback={fallback}>
                    <Settings />
                  </Suspense>
                ),
              },
              {
                path: 'invoices',
                element: (
                  <Suspense fallback={fallback}>
                    <Invoices />
                  </Suspense>
                ),
              },
            ],
          },
        ],
      },

      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'contact',
        element: (
          <Suspense fallback={fallback}>
            <ContactUsPage />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: <PageNotFound />,
      },
    ],
  },
]);

export default function AllRoutes() {
  return <RouterProvider router={router} />;
}
