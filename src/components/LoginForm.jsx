import React, { useState } from 'react';

export default function LoginForm({ onSubmit, error, success }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form noValidate className='mt-8 space-y-6' onSubmit={handleSubmit}>
      {error && (
        <div className='rounded-md bg-red-50 p-3 text-sm text-red-500 border border-red-200'>
          {error}
        </div>
      )}

      {success && (
        <div className='rounded-md bg-green-50 p-3 text-sm text-green-500 border border-green-200'>
          Registration successful!
        </div>
      )}

      <div className='space-y-4 rounded-md shadow-sm'>
        <div>
          <label
            htmlFor='username'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Username
          </label>
          <input
            id='username'
            name='username'
            type='text'
            required
            value={formData.username}
            onChange={handleChange}
            className='relative block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm'
            placeholder='johndoe'
          />
        </div>

        <div>
          <label
            htmlFor='password'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Password
          </label>
          <input
            id='password'
            name='password'
            type='password'
            required
            value={formData.password}
            onChange={handleChange}
            className='relative block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm'
            placeholder='••••••••'
          />
        </div>
      </div>

      <div>
        <button
          type='submit'
          className='group relative flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors duration-200'
        >
          Login
        </button>
      </div>
    </form>
  );
}
