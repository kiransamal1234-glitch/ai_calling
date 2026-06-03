import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authService } from '../services/api';
import { setToken, setUser } from '../store/authSlice';

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'admin',
  });
  const [message, setMessage] = useState('');

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const signup = async (event) => {
    event.preventDefault();
    try {
      const response = await authService.signup(form);
      dispatch(setToken(response.data.token));
      dispatch(setUser(response.data.user));
      navigate('/app');
    } catch (error) {
      setMessage('Could not create account. Try a unique email.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-lg rounded-lg bg-white p-6 text-slate-950">
        <h1 className="text-2xl font-bold">Create Tenant Admin</h1>
        <form onSubmit={signup} className="mt-6 grid gap-4 md:grid-cols-2">
          <input value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} required className="rounded border px-4 py-3" placeholder="First name" />
          <input value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} required className="rounded border px-4 py-3" placeholder="Last name" />
          <input value={form.email} onChange={(e) => updateField('email', e.target.value)} required type="email" className="md:col-span-2 rounded border px-4 py-3" placeholder="Email" />
          <input value={form.password} onChange={(e) => updateField('password', e.target.value)} required type="password" minLength="8" className="md:col-span-2 rounded border px-4 py-3" placeholder="Password" />
          <select value={form.role} onChange={(e) => updateField('role', e.target.value)} className="md:col-span-2 rounded border px-4 py-3">
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="agent">Agent</option>
          </select>
          <button className="md:col-span-2 rounded bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700">Create Account</button>
        </form>
        {message && <p className="mt-4 text-sm text-red-600">{message}</p>}
        <p className="mt-5 text-sm text-slate-600">
          Already have an account? <Link to="/login" className="font-semibold text-blue-700">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
