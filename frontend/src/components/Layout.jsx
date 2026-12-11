import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, LogOut, LayoutDashboard, Boxes, PackageOpen, ArrowLeftRight, Sparkles, Settings, ShieldCheck, ChevronRight } from 'lucide-react';
import useAuthStore from '../context/authStore';
import BrandMark from './BrandMark';

const getNavItems = (role) => {
  const items = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Boxes, label: 'Products', href: '/products' },
    { icon: PackageOpen, label: 'Inventory', href: '/inventory' },
    { icon: ArrowLeftRight, label: 'Transactions', href: '/transactions' },
    { icon: Sparkles, label: 'AI Assistant', href: '/ai-assistant' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  if (role === 'admin') {
    items.splice(5, 0, { icon: ShieldCheck, label: 'Admin Panel', href: '/admin' });
  }

  return items;
};

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = getNavItems(user?.role);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6E3DB] bg-[#FBFAF7]/95 backdrop-blur-xl">
      <div className="mx-3 flex min-h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2DED4] bg-[#FBFAF7] text-[#51574F] transition hover:bg-[#EFEEE8] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/" className="flex min-w-0 items-center gap-2 overflow-hidden">
            <BrandMark className="h-9 w-9" />
            <span className="font-headline text-base font-semibold tracking-tight text-[#252824] sm:text-xl">
              Inventra <span className="text-[#8D7446]">AI</span>
            </span>
          </Link>
        </div>

        {user && (
          <div className="hidden items-center gap-4 md:flex">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-[#E2DED4] bg-[#FBFAF7] px-3 py-2 text-sm font-medium text-[#51574F] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {mobileMenuOpen && user && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-[#E6E3DB] bg-[#FBFAF7]/95 px-4 py-4 shadow-xl md:hidden"
          >
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#EAE7DC] text-[#292F2A] shadow-sm'
                        : 'text-[#62675F] hover:bg-[#F1F0EA] hover:text-[#252824]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`rounded-xl p-2 ${isActive ? 'bg-[#DCD6C5] text-[#806A3F]' : 'bg-[#F1F0EA]'}`}>
                        <Icon size={18} />
                      </div>
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight size={16} className={`${isActive ? 'opacity-100' : 'opacity-60'}`} />
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 border-t border-[#E6E3DB] pt-3">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-2xl px-3 py-3 text-left text-sm font-medium text-red-700 transition hover:bg-red-50"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Sidebar = ({ activeNav }) => {
  const { user } = useAuthStore();
  const navItems = getNavItems(user?.role);

  return (
    <aside className="fixed left-0 top-14 z-40 hidden h-[calc(100vh-3.5rem)] w-72 overflow-y-auto border-r border-[#E6E3DB] bg-[#F6F4EF]/95 backdrop-blur-xl md:block">
      <div className="p-6">
      

        <div className="mb-3 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#969990]">
          Main Menu
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.href;

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`group flex items-center justify-between rounded-2xl px-3 py-3 transition-all ${
                  isActive
                    ? 'border-l-2 border-[#A88B52] bg-[#EAE7DC] text-[#292F2A]'
                    : 'border-l-2 border-transparent text-[#62675F] hover:bg-[#F1F0EA] hover:text-[#252824]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2 ${isActive ? 'bg-[#DCD6C5] text-[#806A3F]' : 'bg-[#F1F0EA]'}`}>
                    <Icon size={18} />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight size={16} className={`${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`} />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
