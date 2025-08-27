import React, { useEffect, useMemo, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'

const CATEGORIES = ['Salary','Freelance','Food','Transport','Bills','Shopping','Entertainment','Health','Rent','Investments']

const seed = [
  { id: 1, date: '2025-08-01', type: 'income', category: 'Salary', description: 'August Salary', amount: 75000 },
  { id: 2, date: '2025-08-03', type: 'expense', category: 'Food', description: 'Groceries', amount: 3200 },
  { id: 3, date: '2025-08-05', type: 'expense', category: 'Transport', description: 'Fuel', amount: 2100 },
  { id: 4, date: '2025-08-08', type: 'expense', category: 'Entertainment', description: 'Movie', amount: 450 },
  { id: 5, date: '2025-08-11', type: 'income', category: 'Freelance', description: 'Website fix', amount: 12000 },
  { id: 6, date: '2025-08-15', type: 'expense', category: 'Bills', description: 'Electricity', amount: 1900 },
  { id: 7, date: '2025-08-20', type: 'expense', category: 'Food', description: 'Dinner out', amount: 850 },
]

export default function App(){
  const [txns, setTxns] = useState(()=>{
    try { return JSON.parse(localStorage.getItem('txns-v1')) || seed } catch { return seed }
  })
  const [q, setQ] = useState('')
  const [type, setType] = useState('all')

  useEffect(()=>{ localStorage.setItem('txns-v1', JSON.stringify(txns)) }, [txns])

  const totals = useMemo(()=>{
    const income = txns.filter(t=>t.type==='income').reduce((a,b)=>a+b.amount,0)
    const expense = txns.filter(t=>t.type==='expense').reduce((a,b)=>a+b.amount,0)
    return { income, expense, balance: income-expense }
  }, [txns])

  const filtered = txns.filter(t => (type==='all'||t.type===type) && (q.trim()==='' || t.description.toLowerCase().includes(q.toLowerCase()) || t.category.toLowerCase().includes(q.toLowerCase())))

  const catTotals = useMemo(()=>{
    const m = {}; txns.filter(t=>t.type==='expense').forEach(t=>{ m[t.category]=(m[t.category]||0)+t.amount })
    return Object.entries(m).map(([name,value])=>({name, value}))
  }, [txns])

  const trend = useMemo(()=>{
    const m = {}; txns.forEach(t=>{ const d=new Date(t.date); const k=`${d.getMonth()+1}/${d.getDate()}`; m[k]=m[k]||{day:k, Income:0, Expense:0}; t.type==='income'?m[k].Income+=t.amount:m[k].Expense+=t.amount })
    return Object.values(m)
  }, [txns])

  function add(e){
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const n = {
      id: Date.now(),
      type: f.get('type'),
      category: f.get('category'),
      description: f.get('description'),
      date: f.get('date'),
      amount: Number(f.get('amount'))
    }
    if(!n.amount || !n.date || !n.description) return
    setTxns(p=>[n, ...p]); e.currentTarget.reset()
  }

  function del(id){ setTxns(p=>p.filter(t=>t.id!==id)) }

  return (
    <>
      <header>
        <div className="inner">
          <div>
            <h1>Personal Finance Dashboard</h1>
            <div style={{color:'var(--muted)', fontSize:12}}>Pratham Rathod — B.E. Information Technology, D Y Patil College of Engineering, Akurdi, Pune</div>
          </div>
        </div>
      </header>
      <div className="container">
        <section className="kpis">
          <div className="card">
            <div className="kpi-title">Balance</div>
            <div className={`kpi-value ${totals.balance>=0?'positive':'negative'}`}>₹{totals.balance.toLocaleString()}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Income</div>
            <div className="kpi-value positive">₹{totals.income.toLocaleString()}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Expenses</div>
            <div className="kpi-value negative">₹{totals.expense.toLocaleString()}</div>
          </div>
        </section>

        <section className="card" style={{marginBottom:16}}>
          <h3 style={{marginTop:0}}>Add Transaction</h3>
          <form className="add" onSubmit={add}>
            <select name="type" defaultValue="expense"><option value="income">Income</option><option value="expense">Expense</option></select>
            <select name="category" defaultValue="Food">{CATEGORIES.map(c=> <option key={c} value={c}>{c}</option>)}</select>
            <input name="description" placeholder="Description" />
            <input name="date" type="date" defaultValue={new Date().toISOString().slice(0,10)} />
            <input name="amount" type="number" step="0.01" placeholder="Amount" />
            <button>Add</button>
          </form>
        </section>

        <section className="card" style={{display:'grid', gridTemplateColumns:'1fr', gap:16, marginBottom:16}}>
          <div style={{height:260}}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={catTotals} dataKey="value" outerRadius={100} label>
                  {catTotals.map((_, i)=> <Cell key={i} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{height:260}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Income" strokeWidth={2} />
                <Line type="monotone" dataKey="Expense" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="filters">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search description or category" />
          <select value={type} onChange={e=>setType(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </section>

        <section className="card">
          <div style={{overflowX:'auto'}}>
            <table>
              <thead>
                <tr>
                  <th>Date</th><th>Type</th><th>Category</th><th>Description</th><th style={{textAlign:'right'}}>Amount (₹)</th><th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(t=> (
                  <tr key={t.id}>
                    <td>{t.date}</td>
                    <td><span className={`pill ${t.type}`}>{t.type}</span></td>
                    <td>{t.category}</td>
                    <td>{t.description}</td>
                    <td className="amount">{t.amount.toLocaleString()}</td>
                    <td className="actions"><button onClick={()=>del(t.id)}>Delete</button></td>
                  </tr>
                ))}
                {filtered.length===0 && (
                  <tr><td colSpan="6" style={{textAlign:'center', color:'var(--muted)'}}>No transactions</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>Built with ❤️ for Pratham Rathod · Pune · {new Date().getFullYear()}</footer>
      </div>
    </>
  )
}
