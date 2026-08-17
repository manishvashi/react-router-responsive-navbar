import { NavLink } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
const sidebarItems = [
  { label: 'Customers', url: '/dashboard/customers' },
  { label: 'Invoices', url: '/dashboard/invoices' },
  { label: 'Settings', url: '/dashboard/settings' },
];

export default function DashboardLayout() {
  return (
    <div className='flex min-h-screen'>
      <aside className='w-56 bg-gray-100 border-r border-gray-200'>
        <div className='p-4 border-b border-gray-200'>
          <h2 className='text-sm font-semibold text-gray-500 uppercase tracking-wider'>
            Dashboard
          </h2>
        </div>
        <nav className='p-2'>
          <ul className='space-y-1'>
            {sidebarItems.map(({ label, url }) => (
              <li key={url}>
                <NavLink
                  to={url}
                  className='block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-colors'
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className='flex-1 p-8'>
        <Outlet />
      </main>
    </div>
  );
}
