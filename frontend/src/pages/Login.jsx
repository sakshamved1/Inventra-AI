import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthInput, AuthLayout, AuthSubmitButton } from '../components/AuthLayout';
import useAuthStore from '../context/authStore';

export const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await login(formData.email, formData.password);
      if (response.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setErrors({ submit: 'Login failed. Please check your credentials.' });
    }
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Sign in"
      description="Access your Inventra workspace."
      footer={
        <p className="text-sm text-[#686D64]">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-[#806A3F] hover:text-[#5D4C2B]">
            Sign Up
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="your@email.com"
        />

        <AuthInput
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="••••••••"
        />

        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <AuthSubmitButton type="submit" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Sign In'}
        </AuthSubmitButton>
      </form>
    </AuthLayout>
  );
};
