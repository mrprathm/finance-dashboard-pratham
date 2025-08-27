# Personal Finance Dashboard — Pratham Rathod

A responsive, beginner-friendly React (Vite) project that tracks income & expenses, shows category breakdown, monthly trend charts, and stores data in your browser (localStorage).

## Personal Info (as requested)
- **Name:** Pratham Rathod
- **Degree:** B.E. Information Technology
- **College:** D Y Patil College of Engineering, Akurdi, Pune

## Features
- Add/Delete transactions (income or expense) with date, category, description, amount
- Summary KPIs: Balance, Total Income, Total Expenses
- Category breakdown (Pie chart) and Monthly trend (Line chart) with **recharts**
- Search + type filter
- LocalStorage persistence (your data stays after refresh)
- Fully responsive layout

## How to run (Visual Studio Code)
1. **Download** the ZIP and extract it.
2. Open the folder in **Visual Studio Code**.
3. Make sure Node.js 18+ is installed. In VS Code terminal:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown (usually `http://localhost:5173`).

## Build for production
```bash
npm run build
npm run preview
```

## Notes
- If you prefer Tailwind + shadcn/ui, the structure is compatible; you can add Tailwind later.
