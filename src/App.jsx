import { useState } from 'react'
import { Card, CardContent, Stack, Typography } from '@mui/material'
import './App.css'

import IncomeCard from './components/IncomeCard'
import ExpenseCard from './components/ExpenseCard'
import ExpenseList from './components/ExpenseList'

function App() {
  const [income, setIncome] = useState(null)

  return (
    <main>
      <header className="page-intro">
        <Typography component="h1" variant="h3">
          Expense Tracker
        </Typography>
        <Typography variant="body1">
          Track your money in one place. Start by adding your income below.
        </Typography>
      </header>

      <section className="income-section">
        <Stack spacing={2} sx={{ minWidth: 0 }}>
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
          <ExpenseCard currency={income?.currency ?? 'RON'} />
        </Stack>
        <Card variant="outlined" sx={{ width: '100%', maxWidth: 420 }}>
          <CardContent>
            <Stack spacing={2}>
              <div>
                <Typography variant="h6" component="h2">Remaining balance</Typography>
                <Typography variant="body2" color="text.secondary">—</Typography>
              </div>
              <ExpenseList />
            </Stack>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

export default App
