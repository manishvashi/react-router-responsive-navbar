import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Contexts/AuthContext';
import LoginForm from '../components/LoginForm';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

  // password must have a special character, capital letter and a number
  function validatePassword(password) {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
    return regex.test(password);
  }

  const handleSubmit = async ({ username, password }) => {
    setError('');
    setSuccess(false);

    if (!username || !password) {
      setError('All fields are required.');
      return;
    }
    // fake error message
    if (password === 'secret') {
      setError('Invalid email or password');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (!validatePassword(password)) {
      setError(
        'Password must have a special character, capital letter and a digit'
      );
      return;
    }
    try {
      // actual api call but there is no api yet

      login(username);
      setSuccess(true);
      navigate('/dashboard');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8'>
      <div className='w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-md'>
        <h2 className='mt-6 text-center text-3xl font-bold tracking-tight text-gray-900'>
          Sign In
        </h2>
        <LoginForm onSubmit={handleSubmit} error={error} success={success} />
      </div>
    </div>
  );
}
