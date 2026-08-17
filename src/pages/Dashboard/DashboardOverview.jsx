// DashboardOverview.jsx

import Analytics from './Analytics';
import RecentOrders from './RecentOrders';

export default function DashboardOverview() {
  return (
    <div className='overview-grid'>
      <Analytics />
      <RecentOrders />
    </div>
  );
}
