import { NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from './navItems';
import { softTick } from './softTick';

/**
 * Bottom bar for phone portrait only (hidden at md+, where the rail takes over).
 *
 * It floats: a rounded capsule clear of every screen edge, with the page
 * scrolling on underneath. Positioned absolutely inside the app shell rather
 * than position:fixed, so it still can't drift during iOS momentum scrolling.
 *
 * One highlight slides between the tabs. All tabs are the same width, so it is
 * one tab wide plus 4px either side, the proportions Audible uses, and moves a
 * tab at a time with nothing to measure.
 */
export function BottomNav() {
  const { pathname } = useLocation();
  const activeIndex = NAV_ITEMS.findIndex(
    ({ to }) => pathname === to || pathname.startsWith(`${to}/`)
  );
  // Quick Mark is the one action in the bar, so its highlight is solid sage.
  const accentActive = Boolean(NAV_ITEMS[activeIndex]?.accent);

  return (
    <nav
      aria-label="Primary"
      className="floating-nav pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 md:hidden"
    >
      <div className="pointer-events-auto mx-auto h-[var(--nav-h)] max-w-md rounded-full border border-parchment-300/80 bg-parchment-50/90 px-2 py-1 shadow-[0_12px_32px_-8px_rgba(35,25,15,0.30),0_2px_8px_rgba(35,25,15,0.08)] backdrop-blur-xl" onClick={softTick}>
        <div className="relative flex h-full">
          {activeIndex >= 0 && (
            <span
              aria-hidden
              className={`absolute inset-y-0 -left-1 rounded-full transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
                accentActive
                  ? 'bg-sage-500 shadow-sm'
                  : 'bg-sage-100 shadow-[inset_0_1px_3px_rgba(45,74,46,0.18)]'
              }`}
              style={{
                width: `calc(${100 / NAV_ITEMS.length}% + 8px)`,
                transform: `translateX(calc(${activeIndex} * (100% - 8px)))`,
              }}
            />
          )}
          {NAV_ITEMS.map(({ to, label, icon: Icon, accent }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full tab-soft ${
                  isActive
                    ? accent
                      ? 'text-white'
                      : 'text-sage-600'
                    : 'text-ink-500 active:bg-parchment-200/60'
                }`
              }
            >
              <Icon size={21} strokeWidth={2} />
              <span className="text-[10px] font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
