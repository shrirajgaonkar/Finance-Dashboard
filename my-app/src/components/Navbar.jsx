export function Navbar({
  pageTitle,
  role,
  darkMode,
  onRoleChange,
  onMenuClick,
  onDarkModeToggle,
}) {
  const roleLabel = role === "admin" ? "Admin" : "Viewer";
  const roleBadgeClassName =
    role === "admin"
      ? "inline-flex items-center rounded-full border border-green-300 bg-green-100 px-3 py-0.5 text-xs font-semibold text-green-700 dark:border-green-800 dark:bg-green-900/40 dark:text-green-300"
      : "inline-flex items-center rounded-full border border-gray-300 bg-gray-200 px-3 py-0.5 text-xs font-semibold text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white";

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-gray-200/80 bg-white/70 px-5 shadow-sm backdrop-blur-md transition-all duration-300 dark:border-gray-700 dark:bg-gray-900/70 md:px-6 md:pl-5">
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900 dark:text-white dark:hover:bg-gray-800 md:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.75}
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>

      <h1 className="min-w-0 flex-1 truncate text-lg font-semibold text-gray-900 dark:text-white">
        {pageTitle}
      </h1>

      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor="role-switcher">
          Role
        </label>
        <select
          id="role-switcher"
          value={role}
          onChange={(e) => onRoleChange(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white/90 py-2 pl-3 pr-8 text-sm font-medium text-gray-800 shadow-sm outline-none transition-all duration-300 hover:border-gray-300 focus:border-gray-300 focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:border-gray-600"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <span
          className={roleBadgeClassName}
          aria-label={`Current role: ${roleLabel}`}
        >
          {roleLabel}
        </span>

        <button
          type="button"
          onClick={onDarkModeToggle}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white/60 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          aria-label="Toggle dark mode"
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? (
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx={12} cy={12} r={5} />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
