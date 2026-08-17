const invoices = [
  { id: 'INV-001', customer: 'Alice Johnson', amount: '$240.00', date: '2026-06-15', status: 'Paid' },
  { id: 'INV-002', customer: 'Bob Smith', amount: '$180.00', date: '2026-06-22', status: 'Pending' },
  { id: 'INV-003', customer: 'Carol White', amount: '$95.00', date: '2026-07-01', status: 'Overdue' },
];

const statusStyles = {
  Paid: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Overdue: 'bg-red-100 text-red-700',
};

export default function InvoicesPage() {
  return (
    <div>
      <h1 className='text-2xl font-bold text-gray-900 mb-6'>Invoices</h1>
      <div className='border border-gray-200 rounded-lg overflow-hidden'>
        <table className='w-full text-sm'>
          <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
            <tr>
              <th className='px-4 py-3 text-left'>Invoice</th>
              <th className='px-4 py-3 text-left'>Customer</th>
              <th className='px-4 py-3 text-left'>Amount</th>
              <th className='px-4 py-3 text-left'>Date</th>
              <th className='px-4 py-3 text-left'>Status</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-200'>
            {invoices.map((inv) => (
              <tr key={inv.id} className='bg-white hover:bg-gray-50'>
                <td className='px-4 py-3 text-gray-900 font-medium'>{inv.id}</td>
                <td className='px-4 py-3 text-gray-600'>{inv.customer}</td>
                <td className='px-4 py-3 text-gray-900'>{inv.amount}</td>
                <td className='px-4 py-3 text-gray-600'>{inv.date}</td>
                <td className='px-4 py-3'>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[inv.status]}`}>
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
