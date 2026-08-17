const customers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', status: 'Inactive' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', status: 'Active' },
];

export default function CustomersPage() {
  return (
    <div>
      <h1 className='text-2xl font-bold text-gray-900 mb-6'>Customers</h1>
      <div className='border border-gray-200 rounded-lg overflow-hidden'>
        <table className='w-full text-sm'>
          <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
            <tr>
              <th className='px-4 py-3 text-left'>Name</th>
              <th className='px-4 py-3 text-left'>Email</th>
              <th className='px-4 py-3 text-left'>Status</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-200'>
            {customers.map((c) => (
              <tr key={c.id} className='bg-white hover:bg-gray-50'>
                <td className='px-4 py-3 text-gray-900 font-medium'>{c.name}</td>
                <td className='px-4 py-3 text-gray-600'>{c.email}</td>
                <td className='px-4 py-3'>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      c.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {c.status}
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
