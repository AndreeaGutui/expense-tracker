import { useState } from 'react'
import { List, ListItem, ListItemText, MenuItem, Stack, TextField, Typography } from '@mui/material'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const amountFormat = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'RON' })

export default function ExpenseList() {
  const [period, setPeriod] = useState('all')
  const [today] = useState(() => new Date())
  const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
  const expenses = [
    { name: 'Groceries', category: 'Food', date: today, amount: 120 },
    { name: 'Bus pass', category: 'Transport', date: lastMonth, amount: 80 },
  ]
  const visibleExpenses = expenses.filter(({ date }) =>
    period === 'all' ||
    (date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear())
  )

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1" component="h3">Expenses</Typography>
      <Typography variant="body2" color="text.secondary">Sample expenses</Typography>
      <TextField
        select
        label="Period"
        size="small"
        value={period}
        onChange={event => setPeriod(event.target.value)}
      >
        <MenuItem value="all">All expenses</MenuItem>
        <MenuItem value="month">This month</MenuItem>
      </TextField>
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
    </Stack>
  )
}
