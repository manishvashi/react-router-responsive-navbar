export default function SettingsPage() {
  return (
    <div>
      <h1 className='text-2xl font-bold text-gray-900 mb-6'>Settings</h1>
      <div className='space-y-6 max-w-lg'>
        <div className='border border-gray-200 rounded-lg p-5'>
          <h2 className='text-base font-semibold text-gray-800 mb-4'>Profile</h2>
          <div className='space-y-3'>
            <div>
              <label className='block text-sm text-gray-600 mb-1'>Name</label>
              <input
                type='text'
                defaultValue='Admin User'
                className='w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400'
              />
            </div>
            <div>
              <label className='block text-sm text-gray-600 mb-1'>Email</label>
              <input
                type='email'
                defaultValue='admin@example.com'
                className='w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400'
              />
            </div>
          </div>
        </div>
        <div className='border border-gray-200 rounded-lg p-5'>
          <h2 className='text-base font-semibold text-gray-800 mb-4'>Notifications</h2>
          <div className='space-y-3'>
            {['Email alerts', 'Invoice reminders', 'Weekly summary'].map((item) => (
              <label key={item} className='flex items-center gap-3 text-sm text-gray-700 cursor-pointer'>
                <input type='checkbox' defaultChecked className='rounded' />
                {item}
              </label>
            ))}
          </div>
        </div>
        <button className='px-4 py-2 bg-gray-900 text-white text-sm rounded-md hover:bg-gray-700 transition-colors'>
          Save changes
        </button>
      </div>
    </div>
  );
}
