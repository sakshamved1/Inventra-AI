import React from 'react';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F6F4EF]';
  
  const variants = {
    primary: 'bg-[#202622] text-[#F6F4EF] shadow-[0_4px_12px_rgba(32,38,34,0.1)] hover:bg-[#343D36] hover:shadow-[0_9px_22px_rgba(32,38,34,0.16)] focus:ring-[#A88B52]',
    secondary: 'bg-[#EAE7DC] text-[#41463F] hover:bg-[#E1DDCF] focus:ring-[#A88B52]',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    outline: 'border border-[#B79A62] text-[#806A3F] hover:bg-[#F3EFE5] focus:ring-[#A88B52]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-6 shadow-[0_8px_24px_rgba(37,40,36,0.045)] ${className}`}>
      {children}
    </div>
  );
};

export const Input = ({ label, error, labelClassName = '', className = '', ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={props.id || props.name}
          className={`mb-2 block text-sm font-medium text-[#51574F] ${labelClassName}`}
        >
          {label}
        </label>
      )}
      <input
        id={props.id || props.name}
        className={`w-full rounded-lg border bg-[#FBFAF7] px-4 py-2.5 text-[#252824] transition-all placeholder:text-[#969990] focus:outline-none focus:ring-2 focus:ring-[#A88B52] ${
          error ? 'border-red-500' : 'border-[#D9D6CC]'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export const Select = ({ label, options, error, labelClassName = '', className = '', ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={props.id || props.name}
          className={`mb-2 block text-sm font-medium text-[#51574F] ${labelClassName}`}
        >
          {label}
        </label>
      )}
      <select
        id={props.id || props.name}
        className={`w-full rounded-lg border bg-[#FBFAF7] px-4 py-2.5 text-[#252824] transition-all focus:outline-none focus:ring-2 focus:ring-[#A88B52] ${
          error ? 'border-red-500' : 'border-[#D9D6CC]'
        } ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F4EF]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#E2DED4] border-b-[#A88B52]"></div>
    </div>
  );
};

export const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-[#EFEEE8] text-[#62675F]',
    success: 'bg-[#E8EEE6] text-[#52664F]',
    warning: 'bg-[#F3EDE1] text-[#8D7446]',
    danger: 'bg-red-50 text-red-700',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
};
