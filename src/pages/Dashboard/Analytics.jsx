const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const stats = [
  { label: 'Total Revenue', value: '$48,295', change: '+12.5%', up: true },
  { label: 'Total Orders', value: '1,284', change: '+8.2%', up: true },
  { label: 'New Customers', value: '342', change: '+5.1%', up: true },
  { label: 'Avg. Order Value', value: '$37.61', change: '-2.3%', up: false },
];

export default function Analytics() {
  return (
    <section className='mb-8'>
      <h2 className='text-lg font-semibold text-gray-700 mb-4'>
        Analytics Overview
      </h2>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
        {stats.map(stat => (
          <div
            key={stat.label}
            className='rounded-xl bg-white p-5 shadow-sm border border-gray-100'
          >
            <p className='text-sm text-gray-500'>{stat.label}</p>
            <p className='mt-1 text-2xl font-bold text-gray-900'>
              {stat.value}
            </p>
            <p
              className={`mt-1 text-xs font-medium ${
                stat.up ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {stat.change} vs last month
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
