import { NAV_ITEMS } from "../constants/navigation";

const NAV_ICONS = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M3 13h8V3H3v10zM13 21h8v-6h-8v6zM13 3v8h8V3h-8zM3 21h8v-6H3v6z" />
    </svg>
  ),
  transactions: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M7 7h10M7 12h10M7 17h6" strokeLinecap="round" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </svg>
  ),
  insights: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M4 19V9M10 19V5M16 19v-8M22 19v-4" strokeLinecap="round" />
    </svg>
  ),
};

export function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
}) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-gray-900/40 backdrop-blur-[2px] transition-opacity md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-64 flex-col border-r border-gray-200/80 bg-white/70 shadow-lg backdrop-blur-md transition-all duration-300 ease-out dark:border-gray-700 dark:bg-gray-950/85 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Main navigation"
      >
        <div className="border-b border-gray-200/80 px-5 py-6 dark:border-gray-800">
          <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
            Finance Dashboard
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-3 p-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-950 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg ring-1 ring-indigo-500/50"
                    : "text-gray-700 hover:bg-gray-200 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="opacity-90">{NAV_ICONS[item.id]}</span>
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
