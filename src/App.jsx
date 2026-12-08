import { Link, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import './App.css'

import ExpenseCard from './components/ExpenseCard'
import IncomeCard from './components/IncomeCard'
import MonthlySummary from './components/MonthlySummary'
import TransactionTable from './components/TransactionTable'

const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' })
const amountFormat = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'RON' })

function createSampleData() {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const earlierThisMonth = new Date(year, month, 1)
  const lastMonth = new Date(year, month, 0)

  return {
    months: [
      { value: 'current', label: monthFormat.format(today) },
      { value: 'previous', label: monthFormat.format(lastMonth) },
    ],
    transactions: [
      { id: 1, name: 'Groceries', category: 'Food', type: 'Expense', amount: 120, date: today, month: 'current' },
      { id: 2, name: 'Bus pass', category: 'Transport', type: 'Expense', amount: 80, date: today, month: 'current' },
      { id: 3, name: 'Electricity', category: 'Bills', type: 'Expense', amount: 160, date: earlierThisMonth, month: 'current' },
      { id: 4, name: 'Salary', category: 'Salary', type: 'Income', amount: 2500, date: earlierThisMonth, month: 'current' },
      { id: 5, name: 'Groceries', category: 'Food', type: 'Expense', amount: 95, date: lastMonth, month: 'previous' },
      { id: 6, name: 'Salary', category: 'Salary', type: 'Income', amount: 2500, date: lastMonth, month: 'previous' },
    ],
  }
}

function App() {
  const [income, setIncome] = useState(() => {
    const savedIncome = localStorage.getItem('expenseTrackerIncome')
    if (savedIncome){
      return JSON.parse(savedIncome)
      
    }

    function saveIncome(newIncome){
      setIncome(newIncome)
      localStorage.setItem('expenseTrackerIncome', JSON.stringify(newIncome))
    }
    return null
  }

  )

  const [expense, setExpense] = useState(null)
  
  function saveExpense(expense){
    setExpense(expense)
  }

 
 
  const [sampleData] = useState(createSampleData)
  const [transactions, setTransactions] = useState(sampleData.transactions)
  const [summaryMonth, setSummaryMonth] = useState('current')

  return (
    <>
      <Stack component="nav" id="top" className="page-nav" direction="row" aria-label="Main navigation">
        <Link href="#top" color="inherit" underline="hover" sx={{ fontWeight: 600 }}>
          Expense Tracker
        </Link>
        <Stack direction="row" spacing={{ xs: 1.5, sm: 3 }}>
          <Link href="#summary" variant="body2" color="inherit" underline="hover">Summary</Link>
          <Link href="#transactions" variant="body2" color="inherit" underline="hover">Transactions</Link>
        </Stack>
      </Stack>
      <main>
        <header className="page-intro">
          <Typography component="h1" variant="h3">
            Expense Tracker
          </Typography>
          <Typography variant="body1">
            Track your money in one place. Start by adding your income below.
          </Typography>
        </header>

        <MonthlySummary
          transactions={transactions.filter(transaction => transaction.month === summaryMonth)}
          months={sampleData.months}
          month={summaryMonth}
          onMonthChange={setSummaryMonth}
          formatAmount={amountFormat.format}
        />

        <section className="income-section">
          <div className="transaction-forms">
            <IncomeCard onSave={setIncome} />
            {income && (
              <Typography variant="body2">
                Saved income{' '}
                {new Intl.NumberFormat('ro-RO', {
                  style: 'currency',
                  currency: income.currency
                }).format(income.amount)}
              </Typography>
            )}
            <ExpenseCard currency={income?.currency ?? 'RON'} onSave = {saveExpense}/>
          </div>
          <TransactionTable
            transactions={transactions}
            months={sampleData.months}
            formatAmount={amountFormat.format}
            onEdit={updated => setTransactions(previous => previous.map(transaction =>
              transaction.id === updated.id ? updated : transaction
            ))}
            onDelete={id => setTransactions(previous => previous.filter(transaction => transaction.id !== id))}
          />
        </section>
      </main>
    </>
  )
}

export default App
