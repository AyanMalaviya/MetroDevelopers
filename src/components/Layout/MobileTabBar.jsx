// src/components/Layout/MobileTabBar.jsx
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, MapPin, ExternalLink, ChevronUp } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { PARK_DIRECTIONS } from '../../data/parkDirections';

const MobileTabBar = () => {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const isDark = theme === 'dark';
  const [openAtPath, setOpenAtPath] = useState(null);
  const locationsOpen = openAtPath === pathname;
  const containerRef = useRef(null);

  useEffect(() => {
    const onMouseDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenAtPath(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenAtPath(null);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const bgBar     = isDark ? 'bg-[#0B0B0D]/95' : 'bg-[#F5F3EE]/95';
  const bgSurface = isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]';
  const bgHeader  = isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]';
  const bgHover   = isDark ? 'active:bg-[#17171B]' : 'active:bg-[#E7E4DC]';
  const hoverItem = isDark ? 'hover:bg-[#18181C]' : 'hover:bg-gray-50';
  const border    = isDark ? 'border-white/[0.12]' : 'border-black/[0.12]';
  const divide    = isDark ? 'divide-white/[0.1]' : 'divide-black/[0.1]';
  const textMain  = isDark ? 'text-[#F5F4F0]' : 'text-[#121214]';
  const textMuted = isDark ? 'text-[#8E8E98]' : 'text-[#5C5B56]';

  const sideTabClass = ({ isActive }) =>
    `relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 transition-colors select-none ${bgHover} ${
      isActive ? textMain : textMuted
    }`;

  return (
    <div ref={containerRef} className="fixed bottom-0 left-0 right-0 w-full z-[1000] lg:hidden">
      {locationsOpen && (
        <div
          role="menu"
          aria-label="Park Locations on Google Maps"
          className={`mx-2 mb-2 ml-auto max-w-xs border ${border} ${bgSurface} shadow-2xl overflow-hidden`}
        >
          <div className={`px-3.5 py-2 border-b ${border} ${bgHeader} font-mono text-[10px] uppercase tracking-[0.16em] ${textMuted}`}>
            Park Locations
          </div>
          <div className={`divide-y ${divide} max-h-72 overflow-y-auto`}>
            {PARK_DIRECTIONS.map((park) => (
              <a
                key={park.id}
                href={park.href}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setOpenAtPath(null)}
                className={`flex items-center justify-between gap-3 px-3.5 py-3 transition-colors ${hoverItem} group`}
              >
                <div className="min-w-0">
                  <p className={`text-xs font-bold leading-tight ${textMain} group-hover:text-brand-red transition-colors`}>
                    <span className="font-mono text-[10px] text-brand-red mr-1.5">{park.code}</span>
                    {park.fullName || park.name}
                  </p>
                  <p className={`font-mono text-[10px] mt-0.5 ${textMuted} truncate`}>
                    {park.location}
                  </p>
                </div>
                <ExternalLink size={12} className={`${textMuted} group-hover:text-brand-red shrink-0`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile quick navigation"
        className={`w-full border-t ${border} ${bgBar} backdrop-blur-md pb-[env(safe-area-inset-bottom)]`}
      >
        <div className={`grid grid-cols-3 divide-x ${divide}`}>
          {/* 1. LEFT — Home */}
          <NavLink to="/" end className={sideTabClass}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[2px] bg-brand-red" />
                )}
                <Home
                  size={16}
                  className={isActive ? 'text-brand-red' : 'opacity-85'}
                  aria-hidden="true"
                />
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] leading-none whitespace-nowrap">
                  Home
                </span>
              </>
            )}
          </NavLink>

          {/* 2. CENTER — Availability (Solid Signal Red) */}
          <NavLink
            to="/site-map"
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 px-1.5 text-white transition-colors select-none ${
                isActive ? 'bg-red-700' : 'bg-brand-red active:bg-red-700'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[2px] bg-white" />
                )}
                <LayoutGrid size={16} className="text-white" aria-hidden="true" />
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] leading-none whitespace-nowrap">
                  Availability
                </span>
              </>
            )}
          </NavLink>

          {/* 3. RIGHT — Locations */}
          <button
            type="button"
            onClick={() => setOpenAtPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={locationsOpen}
            aria-haspopup="menu"
            aria-label="Open park locations"
            className={`relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 transition-colors select-none ${bgHover} ${
              locationsOpen ? 'text-brand-red' : textMuted
            }`}
          >
            {locationsOpen && (
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[2px] bg-brand-red" />
            )}
            <span className="inline-flex items-center gap-1">
              <MapPin
                size={16}
                className={locationsOpen ? 'text-brand-red' : 'opacity-85'}
                aria-hidden="true"
              />
              <ChevronUp
                size={11}
                className={`transition-transform duration-200 ${locationsOpen ? 'rotate-180 text-brand-red' : ''}`}
                aria-hidden="true"
              />
            </span>
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] leading-none whitespace-nowrap">
              Locations
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MobileTabBar;
