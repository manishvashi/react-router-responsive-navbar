const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const orders = [
  {
    id: '#ORD-001',
    customer: 'Alice Johnson',
    product: 'Wireless Headphones',
    date: 'Jul 4, 2026',
    amount: '$89.99',
    status: 'Delivered',
  },
  {
    id: '#ORD-002',
    customer: 'Bob Martinez',
    product: 'Mechanical Keyboard',
    date: 'Jul 3, 2026',
    amount: '$129.00',
    status: 'Shipped',
  },
  {
    id: '#ORD-003',
    customer: 'Clara Lee',
    product: 'USB-C Hub',
    date: 'Jul 3, 2026',
    amount: '$45.50',
    status: 'Processing',
  },
  {
    id: '#ORD-004',
    customer: 'David Kim',
    product: 'Webcam 4K',
    date: 'Jul 2, 2026',
    amount: '$199.99',
    status: 'Delivered',
  },
  {
    id: '#ORD-005',
    customer: 'Eva Patel',
    product: 'Desk Lamp',
    date: 'Jul 1, 2026',
    amount: '$32.00',
    status: 'Cancelled',
  },
];

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function RecentOrders() {
  return (
    <section>
      <h2 className='text-lg font-semibold text-gray-700 mb-4'>
        Recent Orders
      </h2>
      <div className='overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm'>
        <table className='min-w-full text-sm'>
          <thead className='bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide'>
            <tr>
              <th className='px-4 py-3'>Order</th>
              <th className='px-4 py-3'>Customer</th>
              <th className='px-4 py-3'>Product</th>
              <th className='px-4 py-3'>Date</th>
              <th className='px-4 py-3'>Amount</th>
              <th className='px-4 py-3'>Status</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-100'>
            {orders.map(order => (
              <tr key={order.id} className='hover:bg-gray-50 transition-colors'>
                <td className='px-4 py-3 font-medium text-gray-900'>
                  {order.id}
                </td>
                <td className='px-4 py-3 text-gray-600'>{order.customer}</td>
                <td className='px-4 py-3 text-gray-600'>{order.product}</td>
                <td className='px-4 py-3 text-gray-500'>{order.date}</td>
                <td className='px-4 py-3 font-medium text-gray-900'>
                  {order.amount}
                </td>
                <td className='px-4 py-3'>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      statusColors[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
