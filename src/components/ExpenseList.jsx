import { useState } from 'react'
import { Button, List, ListItem, ListItemText, MenuItem, Stack, TextField, Typography } from '@mui/material'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const amountFormat = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'RON' })

export default function ExpenseList() {
  const [period, setPeriod] = useState('all')
  const [category, setCategory] = useState('all')
  const [today] = useState(() => new Date())
  const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
  const expenses = [
    { name: 'Groceries', category: 'Food', date: today, amount: 120 },
    { name: 'Bus pass', category: 'Transport', date: lastMonth, amount: 80 },
  ]
  const selectedMonth = period === 'last-month' ? lastMonth : today
  const visibleExpenses = expenses.filter(expense => {
    const matchesPeriod = period === 'all' ||
      (expense.date.getMonth() === selectedMonth.getMonth() &&
        expense.date.getFullYear() === selectedMonth.getFullYear())
    return matchesPeriod && (category === 'all' || expense.category === category)
  })

  function clearFilters() {
    setPeriod('all')
    setCategory('all')
  }

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1" component="h3">Expenses</Typography>
      <Typography variant="body2" color="text.secondary">Sample expenses</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField
          select
          fullWidth
          label="Period"
          size="small"
          value={period}
          onChange={event => setPeriod(event.target.value)}
        >
          <MenuItem value="all">All dates</MenuItem>
          <MenuItem value="month">This month</MenuItem>
          <MenuItem value="last-month">Last month</MenuItem>
        </TextField>
        <TextField
          select
          fullWidth
          label="Category"
          size="small"
          value={category}
          onChange={event => setCategory(event.target.value)}
        >
          <MenuItem value="all">All categories</MenuItem>
          <MenuItem value="Food">Food</MenuItem>
          <MenuItem value="Transport">Transport</MenuItem>
          <MenuItem value="Bills">Bills</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>
      </Stack>
      {visibleExpenses.length === 0 ? (
        <div>
          <Typography variant="body2" color="text.secondary" role="status">
            No expenses match these filters.
          </Typography>
          <Button size="small" onClick={clearFilters}>Clear filters</Button>
        </div>
      ) : (
        <List disablePadding>
          {visibleExpenses.map(({ name, category, date, amount }, index) => (
            <ListItem key={name} disableGutters divider={index < visibleExpenses.length - 1} sx={{ gap: 2 }}>
              <ListItemText primary={name} secondary={`${category} · ${dateFormat.format(date)}`} />
              <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
                {amountFormat.format(amount)}
              </Typography>
            </ListItem>
          ))}
        </List>
      )}
    </Stack>
  )
}
