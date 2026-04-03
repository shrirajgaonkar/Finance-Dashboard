# 💰 Finance Dashboard (React + Vite)

## 🚀 Overview
This project is a modern, frontend-only finance dashboard built using React and Vite. It provides a clean and responsive SaaS-style interface for tracking financial activity, exploring transactions, and understanding spending patterns.

The application is designed with scalability in mind, allowing easy integration of backend APIs in the future.

---

## ✨ Features

### 📊 Dashboard
- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses
- 📈 Line chart (Balance Trend)
- 🥧 Pie chart (Spending Breakdown)

### 💳 Transactions
- Transactions table with:
  - Date, Amount, Category, Type
- 🔍 Search by category
- 📅 Month-based filtering
- 💾 Data persistence using `localStorage`
- 👤 Role-based UI:
  - Admin → Can access "Add Transaction"
  - Viewer → Read-only access

### 💡 Insights
- Highest spending category
- Total income vs expenses
- Monthly comparison insights

### 🌙 Dark Mode
- Toggle between light and dark themes
- Fully styled using Tailwind `dark:` utilities

---

## 🛠 Tech Stack
- **React** (Functional Components + Hooks)
- **Vite** (Fast build tool)
- **Tailwind CSS** (Utility-first styling + responsive design)
- **Recharts** (Data visualization)

---

## ⚙️ Setup Instructions

1. Clone the repository:
   ```bash
   git clone <your-repo-link>
   cd finance-dashboard
