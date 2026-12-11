import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Modal = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202622]/45 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] shadow-[0_24px_70px_rgba(32,38,34,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-[#E6E3DB] p-6">
              <h2 className="font-headline text-xl font-semibold text-[#252824]">{title}</h2>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#777D73] transition hover:bg-[#EFEEE8] hover:text-[#252824]"
                aria-label="Close dialog"
              >
                &times;
              </button>
            </div>
            <div className="p-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Toast = ({ message, type = 'success', onClose }) => {
  const types = {
    success: 'bg-[#71816F]',
    error: 'bg-red-500',
    warning: 'bg-[#A88B52]',
    info: 'bg-[#8D7446]'
  };

  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${types[type]} text-white px-6 py-3 rounded-lg shadow-lg`}
    >
      {message}
    </motion.div>
  );
};

export const Skeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse rounded-lg bg-[#EAE7DF] ${className}`}></div>
  );
};

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      {Icon && <Icon className="mb-4 h-14 w-14 text-[#A88B52]" />}
      <h3 className="mb-2 font-headline text-xl font-semibold text-[#30352F]">{title}</h3>
      <p className="mb-4 text-sm text-[#73786F]">{description}</p>
      {action}
    </div>
  );
};
