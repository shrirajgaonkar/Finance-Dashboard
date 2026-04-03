import { useEffect, useMemo, useState } from "react";
import { NAV_ITEMS } from "./constants/navigation";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { MainContent } from "./components/MainContent";

const TRANSACTIONS_STORAGE_KEY = "finance_dashboard_transactions";

const DEFAULT_TRANSACTIONS = [
  { id: 1, date: "2024-01-05", amount: -500, category: "Food", type: "expense" },
  { id: 2, date: "2024-01-15", amount: 3000, category: "Salary", type: "income" },
  { id: 3, date: "2024-02-10", amount: -800, category: "Shopping", type: "expense" },
  { id: 4, date: "2024-02-18", amount: 4000, category: "Salary", type: "income" },
  { id: 5, date: "2024-03-02", amount: -300, category: "Food", type: "expense" },
  { id: 6, date: "2024-03-22", amount: -1200, category: "Rent", type: "expense" },
  { id: 7, date: "2024-03-25", amount: 2500, category: "Freelance", type: "income" },
  { id: 8, date: "2024-04-01", amount: -500, category: "Food", type: "expense" },
  { id: 9, date: "2024-04-02", amount: 2000, category: "Salary", type: "income" },
  { id: 10, date: "2024-04-03", amount: -300, category: "Shopping", type: "expense" },
];

// ✅ FIXED MONTH FUNCTION
const getMonth = (date) =>
  new Date(date + "T00:00:00").toLocaleString("en-US", { month: "short" });

const formatMonthHeading = (isoDate) =>
  new Date(isoDate + "T00:00:00").toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

function TransactionsTable({ transactions, role }) {
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = t.category
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesMonth =
        selectedMonth === "All" || getMonth(t.date) === selectedMonth;

      return matchesSearch && matchesMonth;
    });
  }, [search, selectedMonth, transactions]);

  const groupedTransactions = useMemo(() => {
    return filteredTransactions.reduce((acc, tx) => {
      const key = tx.date.slice(0, 7);
      if (!acc[key]) acc[key] = [];
      acc[key].push(tx);
      return acc;
    }, {});
  }, [filteredTransactions]);

  const monthGroups = Object.entries(groupedTransactions).sort(([a], [b]) =>
    b.localeCompare(a)
  );

  return (
    <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
      <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
        Transactions
      </h2>

      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by category"
          className="rounded-xl border border-gray-300 bg-white/90 px-4 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
        />

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="rounded-xl border border-gray-300 bg-white/90 px-4 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          <option value="All">All</option>
          <option value="Jan">Jan</option>
          <option value="Feb">Feb</option>
          <option value="Mar">Mar</option>
          <option value="Apr">Apr</option>
        </select>
      </div>

      {monthGroups.length === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-300 py-8 text-center text-gray-500 dark:border-gray-600 dark:text-gray-400">
          No transactions found
        </p>
      ) : (
        monthGroups.map(([monthKey, list]) => (
          <div
            key={monthKey}
            className="mt-6 border-t border-gray-200 pt-4 first:mt-2 first:border-t-0 first:pt-0 dark:border-gray-700"
          >
            <h3 className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
              {formatMonthHeading(monthKey + "-01")}
            </h3>

            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm dark:border-gray-700">
              <table className="w-full text-sm">
              <thead className="bg-gray-100/90 dark:bg-gray-700/80">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-300">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-300">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-300">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-300">Type</th>
                </tr>
              </thead>

              <tbody>
                {list.map((t) => (
                  <tr key={t.id} className="border-t border-gray-200 transition-all duration-300 odd:bg-white even:bg-gray-50 hover:bg-indigo-50 dark:border-gray-700 dark:odd:bg-gray-900 dark:even:bg-gray-800 dark:hover:bg-gray-700/80">
                    <td className="px-4 py-2.5 text-gray-700 dark:text-gray-200">{t.date}</td>
                    <td
                      className={`px-4 py-2.5 font-medium ${
                        t.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {t.type === "income" ? "+" : "-"}₹
                      {Math.abs(t.amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-2.5 text-gray-700 dark:text-gray-200">{t.category}</td>
                    <td className={`px-4 py-2.5 capitalize font-semibold ${
                      t.type === "income"
                        ? "text-green-700 dark:text-green-300"
                        : "text-red-700 dark:text-red-300"
                    }`}>{t.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function Insights({ transactions }) {
  const expenseTotals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseTotals[t.category] =
        (expenseTotals[t.category] || 0) + Math.abs(t.amount);
    });

  let highestCategory = "-";
  let highestAmount = 0;

  Object.entries(expenseTotals).forEach(([cat, amt]) => {
    if (amt > highestAmount) {
      highestAmount = amt;
      highestCategory = cat;
    }
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Insights</h2>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
          <p className="text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Highest Spending</p>
          <h3 className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">{highestCategory}</h3>
          <p className="mt-1 text-3xl font-bold text-red-600 dark:text-red-400">₹{highestAmount.toLocaleString()}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
          <p className="text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Income</p>
          <h3 className="mt-2 bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-3xl font-bold text-transparent">₹{totalIncome.toLocaleString()}</h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
          <p className="text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Expenses</p>
          <h3 className="mt-2 bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-3xl font-bold text-transparent">₹{totalExpenses.toLocaleString()}</h3>
        </div>
      </div>
    </div>
  );
}

function EnhancedMainContent({ activePage, transactions, role, darkMode }) {
  if (activePage === "transactions") {
    return <TransactionsTable transactions={transactions} role={role} />;
  }
  if (activePage === "insights") {
    return <Insights transactions={transactions} />;
  }
  return <MainContent activePage={activePage} darkMode={darkMode} />;
}

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);
  const [transactions] = useState(DEFAULT_TRANSACTIONS);

  const pageTitle =
    NAV_ITEMS.find((i) => i.id === activePage)?.label ?? "";

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 antialiased transition-all duration-300 dark:from-gray-900 dark:to-gray-800 dark:text-white`}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="min-h-screen md:pl-64 transition-all duration-300">
        <Navbar
          pageTitle={pageTitle}
          role={role}
          darkMode={darkMode}
          onRoleChange={setRole}
          onDarkModeToggle={() => setDarkMode(!darkMode)}
        />

        <EnhancedMainContent
          activePage={activePage}
          transactions={transactions}
          role={role}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
}

export default App;