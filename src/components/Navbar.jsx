import { useState } from 'react';
import { useAuth } from '../Contexts/AuthContext';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

import Logo from '../../public/acme.svg';

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setisOpen] = useState(false);
  const { user, logout } = useAuth();

  const onLogoutClick = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className='border-b border-gray-300 py-2'>
      <div className='flex justify-between items-center max-w-full px-[3%] flex-wrap'>
        <NavLink to='/'>
          <img
            src={Logo}
            alt='logo'
            width={120}
            height={35}
            className='cursor-pointer'
          />
        </NavLink>
        <button
          onClick={() => setisOpen(!isOpen)}
          className='lg:hidden flex items-center px-3 py-2'
        >
          {isOpen ? (
            <XMarkIcon className='h-6 w-6' aria-hidden='true' />
          ) : (
            <Bars3Icon className='h-6 w-6' aria-hidden='true' />
          )}
        </button>
        <nav
          className={`${
            isOpen ? 'block' : 'hidden'
          } lg:flex lg:items-center lg:w-auto w-full`}
        >
          <ul className='text-base text-gray-600 lg:flex lg:justify-between'>
            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/about' onClick={() => setisOpen(false)}>About</NavLink>
            </li>
            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/blog' onClick={() => setisOpen(false)}>Blog</NavLink>
            </li>

            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/products' onClick={() => setisOpen(false)}>Products</NavLink>
            </li>

            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/contact' onClick={() => setisOpen(false)}>Contact Us</NavLink>
            </li>
            {!user && (
              <>
                <li className='bg-blue-700 text-white rounded-xl font-semibold'>
                  <NavLink to='/login' onClick={() => setisOpen(false)} className='block py-2 px-4 lg:px-6 lg:py-2'>Login</NavLink>
                </li>
              </>
            )}

            {user && (
              <>
                <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
                  <NavLink to='/dashboard' onClick={() => setisOpen(false)}>Dashboard</NavLink>
                </li>

                <li className='py-2 px-4 lg:px-6 lg:py-2 bg-blue-700 text-white rounded-xl font-semibold'>
                  <button
                    onClick={() => {
                      onLogoutClick();
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
