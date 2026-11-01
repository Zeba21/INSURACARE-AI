import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useSettingsStore } from '../../store/settingsStore';
import { SupportedLanguage } from '../../types';
import {
  Shield,
  Globe,
  LogOut,
  User,
  Sparkles,
  Home,
  FileText,
  Clock,
  Settings as SettingsIcon,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { customer, isAuthenticated, role, logout } = useAuthStore();
  const { language, setLanguage } = useSettingsStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinks = [
    { label: 'Dashboard', path: '/home', icon: Home },
    { label: 'Policies', path: '/policies', icon: FileText },
    { label: 'Call Customer Care', path: '/assistant/health', icon: Sparkles },
    { label: 'Claims', path: '/claims', icon: Clock },
    { label: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border-subtle shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link to={isAuthenticated ? '/home' : '/'} className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-navy-gradient text-white flex items-center justify-center shadow-card group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <span className="text-xl font-bold font-serif text-navy-dark tracking-tight leading-none block">
                InsuraCare<span className="text-teal-primary font-sans font-extrabold text-sm ml-1 px-1.5 py-0.5 rounded-full bg-teal-light text-teal-dark">AI</span>
              </span>
              <span className="text-[10px] text-text-muted tracking-wider uppercase font-semibold block mt-0.5">
                Modern Voice Insurtech
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-1 bg-surface-subtle/80 p-1 rounded-xl border border-border-subtle/80">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.path ||
                  (link.path.startsWith('/assistant') && location.pathname.startsWith('/assistant'));
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      isActive
                        ? 'bg-surface text-navy-dark shadow-xs font-bold'
                        : 'text-text-secondary hover:text-navy-dark hover:bg-surface/50'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-teal-primary' : 'text-text-muted'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Controls: Language & Profile */}
          <div className="hidden md:flex items-center gap-3">
            {/* Minimal Language Toggle Pill */}
            <div className="flex items-center bg-surface-subtle p-0.5 rounded-lg border border-border-subtle text-xs">
              <Globe className="w-3.5 h-3.5 text-text-muted ml-2 mr-1" />
              {(
                [
                  { code: 'en', label: 'EN' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'kn', label: 'ಕನ್ನಡ' },
                ] as const
              ).map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code as SupportedLanguage)}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                    language === l.code
                      ? 'bg-surface text-navy-dark font-bold shadow-xs'
                      : 'text-text-secondary hover:text-navy-dark'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Profile or Login */}
            {isAuthenticated && customer ? (
              <div className="flex items-center gap-2 pl-2 border-l border-border-subtle">
                <Link
                  to="/settings"
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-surface-subtle transition-colors group"
                >
                  <div className="w-7 h-7 rounded-full bg-navy-surface text-teal-300 font-bold text-xs flex items-center justify-center font-serif">
                    {customer.name.charAt(0)}
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-bold text-navy-dark leading-tight group-hover:text-teal-primary transition-colors">
                      {customer.name}
                    </p>
                    <span className="text-[10px] text-text-muted font-medium">
                      Verified Member
                    </span>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  aria-label="Sign Out"
                  className="p-2 text-text-muted hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-xs font-semibold bg-navy-gradient text-white rounded-lg hover:opacity-95 transition-opacity shadow-card"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="text-xs bg-surface-subtle border border-border-subtle rounded-lg py-1 px-1.5 text-navy-dark font-medium"
              aria-label="Select language"
            >
              <option value="en">EN</option>
              <option value="hi">हिन्दी</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-navy-dark rounded-lg hover:bg-surface-subtle"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border-subtle bg-surface px-4 py-4 space-y-2 shadow-lg animate-in slide-in-from-top-2">
            {isAuthenticated && customer && (
              <div className="pb-3 mb-2 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-navy-surface text-teal-300 font-bold text-xs flex items-center justify-center font-serif">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-dark">{customer.name}</p>
                    <p className="text-xs text-text-muted">{customer.email}</p>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold bg-teal-light text-teal-dark px-2 py-0.5 rounded-full border border-teal-border">
                  {role}
                </span>
              </div>
            )}

            {isAuthenticated ? (
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-lg text-text-secondary hover:bg-surface-subtle hover:text-navy-dark"
                    >
                      <Icon className="w-4 h-4 text-text-muted" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-semibold text-rose-600 rounded-lg hover:bg-rose-50 flex items-center gap-2.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login');
                }}
                className="w-full py-2.5 text-xs font-semibold bg-navy-gradient text-white rounded-lg"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar (Thumb Friendly) */}
      {isAuthenticated && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border-subtle py-2 px-3 flex items-center justify-around shadow-lg">
          <Link
            to="/home"
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${
              location.pathname === '/home' ? 'text-teal-primary' : 'text-text-muted'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            to="/policies"
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${
              location.pathname === '/policies' ? 'text-teal-primary' : 'text-text-muted'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Policies</span>
          </Link>

          {/* Floating Center Voice Button */}
          <Link
            to="/assistant/health"
            className="flex flex-col items-center -mt-5"
          >
            <div className="w-12 h-12 rounded-full bg-navy-gradient text-white flex items-center justify-center shadow-card-hover border-2 border-surface">
              <Sparkles className="w-5 h-5 text-teal-300 animate-pulse" />
            </div>
            <span className="text-[10px] font-bold text-navy-dark mt-0.5">AI Voice</span>
          </Link>

          <Link
            to="/claims"
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${
              location.pathname.startsWith('/claims') ? 'text-teal-primary' : 'text-text-muted'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Claims</span>
          </Link>
          <Link
            to="/settings"
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${
              location.pathname === '/settings' ? 'text-teal-primary' : 'text-text-muted'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </Link>
        </nav>
      )}
    </>
  );
};
