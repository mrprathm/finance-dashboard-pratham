# 💰 Personal Finance Dashboard

A responsive, beginner-friendly **Personal Finance Tracker** built with 
**React (Vite)** — track your income & expenses, visualize spending with 
charts, filter transactions, and persist data in your browser with LocalStorage.

---

## ✨ Features

- ➕ Add / ❌ Delete transactions — income or expense with date, category, description & amount
- 📊 Summary KPIs — Live Balance, Total Income, Total Expenses
- 🥧 Category Breakdown — Pie chart showing spending by category
- 📈 Monthly Trend — Line chart showing income vs expense over time
- 🔍 Search + Type Filter — quickly find any transaction
- 💾 LocalStorage Persistence — data stays after page refresh
- 📱 Fully Responsive — works on mobile, tablet & desktop
- ⚡ Vite-powered — lightning fast dev & build

---

## 🛠️ Tech Stack

| Technology     | Usage                              |
|----------------|------------------------------------|
| React 18       | Frontend UI Framework              |
| Vite           | Build Tool & Dev Server            |
| Recharts       | Pie Chart & Line Chart             |
| JavaScript     | Core Logic & State Management      |
| CSS3           | Styling & Responsive Layout        |
| HTML5          | Page Structure                     |
| LocalStorage   | Client-side Data Persistence       |

---

## 📁 Project Structure
```
finance-dashboard/
├── src/
│   ├── components/         # Reusable React components
│   ├── pages/              # Dashboard page(s)
│   ├── utils/              # Helper functions
│   └── main.jsx            # App entry point
├── index.html              # Root HTML file
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies & scripts
└── README.md               # Project documentation
```

---

## 🚀 How to Run (VS Code)

1. **Clone or download** the repository:
```
git clone https://github.com/mrprathm/finance-dashboard.git
```
2. Open the folder in **Visual Studio Code**
3. Make sure **Node.js 18+** is installed, then run:
```
npm install
npm run dev
```
4. Open browser at **http://localhost:5173**

---

## 🏗️ Build for Production
```
npm run build
npm run preview
```

---

## 📸 Dashboard Sections

- **Top KPI Cards** — Balance, Income, Expenses at a glance
- **Transaction Form** — Add new income or expense entries
- **Charts Panel** — Pie chart (categories) + Line chart (monthly trend)
- **Transaction Table** — Searchable, filterable transaction history

---

## 💡 Notes

- Compatible with **Tailwind CSS + shadcn/ui** — can be added later
- No backend required — fully client-side
- Data stored in browser's LocalStorage — no login needed

---

## 👤 Author

**Pratham Rathod**  
🎓 B.E. Information Technology — D Y Patil College of Engineering, Akurdi, Pune  
📍 Pune, Maharashtra, India  
🔗 [github.com/mrprathm](https://github.com/mrprathm)

---

> Built with ❤️ using React + Vite | mrprathm @ GitHub
