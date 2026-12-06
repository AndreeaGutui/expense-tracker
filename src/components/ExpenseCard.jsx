import { useState } from 'react'
import { Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material'

export default function ExpenseCard({ currency }) {
  const [today] = useState(() => new Date())
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return (
    <Card variant="outlined" sx={{ width: '100%', maxWidth: 420 }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6" component="h2">
            Add expense
          </Typography>

          <TextField label="Expense name" />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label={`Amount (${currency})`}
              slotProps={{ htmlInput: { inputMode: 'decimal' } }}
              fullWidth
            />
            <TextField select label="Category" defaultValue="" fullWidth>
              <MenuItem value="food">Food</MenuItem>
              <MenuItem value="transport">Transport</MenuItem>
              <MenuItem value="bills">Bills</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
          </Stack>

          <TextField
            label="Date"
            type="date"
            defaultValue={`${year}-${month}-${day}`}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <Button variant="contained" disabled>
            Save expense
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}
