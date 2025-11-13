import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/properties', label: 'Properties' },
    { path: '/calculator', label: 'Calculator' },
    { path: '/virtual-tour', label: 'Tours' },
    { path: '/agents', label: 'Agents' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="relative">
              {/* Accent square behind */}
              <div className="absolute -left-2 -top-2 w-8 h-8 bg-editorial-yellow transition-all duration-300 group-hover:bg-editorial-pink"></div>
              <h1 className="relative text-2xl font-light text-editorial-charcoal tracking-[0.15em]">
                ESTATE
              </h1>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-light tracking-[0.15em] uppercase transition-colors duration-300 relative ${
                  isActive(item.path)
                    ? 'text-editorial-charcoal'
                    : 'text-editorial-gray-mid hover:text-editorial-charcoal'
                }`}
              >
                {item.label}
                {/* Active indicator - small color block */}
                {isActive(item.path) && (
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-editorial-yellow"></div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
