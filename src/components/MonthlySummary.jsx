import { Box, Card, CardContent, LinearProgress, MenuItem, Stack, TextField, Typography } from '@mui/material'

export default function MonthlySummary({ transactions, months, month, onMonthChange, formatAmount }) {
  const expenses = transactions.filter(transaction => transaction.type === 'Expense')
  const spending = expenses.reduce((total, transaction) => total + transaction.amount, 0)
  const income = transactions
    .filter(transaction => transaction.type === 'Income')
    .reduce((total, transaction) => total + transaction.amount, 0)
  const categoryTotals = expenses.reduce((totals, { category, amount }) => {
    totals[category] = (totals[category] ?? 0) + amount
    return totals
  }, {})
  const totals = [
    { label: 'Total income', amount: income, accent: '#18745d', background: '#edf7f3' },
    { label: 'Total spending', amount: spending, accent: '#945116', background: '#fcf2e7' },
    { label: 'Remaining balance', amount: income - spending, accent: '#285e9a', background: '#edf4fc' },
  ]

  return (
    <Stack component="section" id="summary" className="monthly-summary" spacing={2} aria-labelledby="summary-heading">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between">
        <div>
          <Typography id="summary-heading" component="h2" variant="h5">Monthly summary</Typography>
          <Typography variant="body2" color="text.secondary">Sample data</Typography>
        </div>
        <TextField select label="Summary month" size="small" value={month} onChange={event => onMonthChange(event.target.value)} sx={{ minWidth: 170 }}>
          {months.map(({ value, label }) => <MenuItem key={value} value={value}>{label}</MenuItem>)}
        </TextField>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
        {totals.map(({ label, amount, accent, background }) => (
          <Card variant="outlined" key={label} sx={{ bgcolor: background, borderTop: `3px solid ${accent}` }}>
            <CardContent>
              <Typography variant="body2" color="text.secondary">{label}</Typography>
              <Typography variant="h5" sx={{ color: accent }}>{formatAmount(amount)}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card variant="outlined">
        <CardContent>
          <Stack spacing={2}>
            <Typography component="h3" variant="h6">Spending by category</Typography>
            {spending === 0 && <Typography variant="body2" color="text.secondary">No spending this month.</Typography>}
            {Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]).map(([category, amount]) => (
              <div key={category}>
                <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ mb: 0.75 }}>
                  <Typography variant="body2">{category}</Typography>
                  <Typography variant="body2">{formatAmount(amount)}</Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={amount / spending * 100}
                  aria-label={`${category} share of spending`}
                  sx={{ borderRadius: 2, bgcolor: '#dceee9', '& .MuiLinearProgress-bar': { bgcolor: '#18745d' } }}
                />
              </div>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
