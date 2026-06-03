import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authService } from '../services/api';
import { setToken, setUser } from '../store/authSlice';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo.admin@local.test');
  const [password, setPassword] = useState('demo12345');
  const [message, setMessage] = useState('');

  const applySession = (data) => {
    dispatch(setToken(data.token));
    dispatch(setUser(data.user));
    navigate(data.user?.role === 'agent' ? '/app/agent-workspace' : '/app');
  };

  const login = async (event) => {
    event.preventDefault();
    try {
      const response = await authService.login(email, password);
      applySession(response.data);
    } catch (error) {
      setMessage('Login failed. Use demo login or create an account.');
    }
  };

  const demoLogin = async (role) => {
    const response = await authService.demo(role);
    applySession(response.data);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-md rounded-lg bg-white p-6 text-slate-950">
        <h1 className="text-2xl font-bold">Login</h1>
        <form onSubmit={login} className="mt-6 space-y-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded border px-4 py-3" placeholder="Email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded border px-4 py-3" type="password" placeholder="Password" />
          <button className="w-full rounded bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700">Login</button>
        </form>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {['admin', 'manager', 'agent', 'user'].map((role) => (
            <button key={role} onClick={() => demoLogin(role)} className="rounded border px-3 py-2 text-sm hover:bg-slate-50">
              Demo {role}
            </button>
          ))}
        </div>
        {message && <p className="mt-4 text-sm text-red-600">{message}</p>}
        <p className="mt-5 text-sm text-slate-600">
          No account? <Link to="/signup" className="font-semibold text-blue-700">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
