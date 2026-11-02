
import React, { useState } from 'react';
import {
  Menu,
  Sun,
  Moon,
  LogOut,
  Shield,
  User,
  Info,
  Palette,
  Check,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { NAV_ITEMS } from './Sidebar';

const THEMES = [
  { id: 'navy', name: 'Navy Blue', color: '#173b67' },
  { id: 'royal', name: 'Royal Blue', color: '#2563eb' },
  { id: 'purple', name: 'Purple', color: '#7c3aed' },
  { id: 'emerald', name: 'Emerald Green', color: '#059669' },
  { id: 'teal', name: 'Teal', color: '#0d9488' },
  { id: 'burgundy', name: 'Burgundy', color: '#9f1239' },
];

export default function Navbar({ activeTab, onToggleSidebar }) {
  const {
    user,
    role,
    logout,
    darkMode,
    toggleDarkMode,
    accentColor,
    setAccentColor,
  } = useAuth();

  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab);

  const roleStyles = {
    admin:
      'bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 border-purple-200 dark:border-purple-800/60',
    placement_officer:
      'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border-blue-200 dark:border-blue-800/60',
    viewer:
      'bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border-slate-200 dark:border-slate-700',
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between">

      {/* Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            {currentNav?.label || 'PlacementIQ'}
          </h1>
        </div>
      </div>

      {/* Right Navbar Actions */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Fictional Demonstration Data Notice */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 shadow-2xs">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Fictional Demonstration Data</span>
        </div>

        {/* User Role Badge */}
        <div className="flex items-center gap-1.5">
          <span
            className={`text-xs font-semibold py-1 px-2.5 rounded-lg border flex items-center gap-1.5 ${
              roleStyles[role] || roleStyles.viewer
            }`}
          >
            {role === 'admin' ? (
              <>
                <Shield className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Admin</span>
              </>
            ) : role === 'placement_officer' ? (
              <>
                <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Placement Officer</span>
              </>
            ) : (
              <>
                <Shield className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Viewer (Read-Only)</span>
              </>
            )}
          </span>
        </div>

        {/* Theme Color Selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowThemeMenu((previous) => !previous)}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              showThemeMenu
                ? 'accent-soft accent-text'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Change theme color"
            aria-label="Change theme color"
            aria-expanded={showThemeMenu}
          >
            <Palette className="w-4 h-4" />
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 top-full mt-3 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-3 z-50">

              <div className="px-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Theme Color
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Personalize your workspace
                </p>
              </div>

              <div className="pt-2 space-y-1">
                {THEMES.map((theme) => {
                  const selected = accentColor === theme.id;

                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        setAccentColor(theme.id);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm transition-colors ${
                        selected
                          ? 'accent-soft accent-text font-semibold'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: theme.color }}
                      />

                      <span>{theme.name}</span>

                      {selected && (
                        <Check className="w-4 h-4 ml-auto" />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] text-slate-400 dark:text-slate-500 px-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                Your preference is saved automatically.
              </p>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle dark mode"
        >
          {darkMode ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* User Info & Logout */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {user?.full_name || 'User'}
            </span>

            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
              @{user?.username}
            </span>
          </div>

          <button
            type="button"
            onClick={logout}
            className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
