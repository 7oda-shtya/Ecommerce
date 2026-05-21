import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../redux/reducers/AuthSlice';
import { toggleMessage } from '../redux/reducers/MessagesSlice';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.auth.users);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const exists = users.find((user) => user.email === formData.email);
    if (exists) {
      dispatch(toggleMessage('Email already registered.'));
      return;
    }

    dispatch(registerUser(formData));
    dispatch(toggleMessage('Registered successfully, please login.'));
    navigate('/login');
  };

  return (
    <div className='min-h-[70vh] flex items-center justify-center p-4'>
      <form onSubmit={handleSubmit} className='w-full max-w-md bg-white border border-gray-200 rounded-lg p-6 shadow-md'>
        <h1 className='text-3xl font-bold mb-5 text-center'>Register</h1>
        <div className='mb-3'>
          <label className='block mb-1 font-semibold'>Name</label>
          <input
            name='name'
            type='text'
            value={formData.name}
            onChange={handleChange}
            required
            className='w-full border border-gray-300 rounded-md p-2 outline-none focus:border-red-400'
          />
        </div>
        <div className='mb-3'>
          <label className='block mb-1 font-semibold'>Email</label>
          <input
            name='email'
            type='email'
            value={formData.email}
            onChange={handleChange}
            required
            className='w-full border border-gray-300 rounded-md p-2 outline-none focus:border-red-400'
          />
        </div>
        <div className='mb-5'>
          <label className='block mb-1 font-semibold'>Password</label>
          <input
            name='password'
            type='password'
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            className='w-full border border-gray-300 rounded-md p-2 outline-none focus:border-red-400'
          />
        </div>
        <button className='w-full bg-red-500 hover:bg-red-600 text-white rounded-md py-2 font-semibold'>
          Register
        </button>
        <p className='text-center mt-4'>
          Already have an account? <Link to='/login' className='text-red-500 font-semibold'>Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
