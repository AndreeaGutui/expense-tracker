import { Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'

export default function ExpenseCard({ currency, onSave }) {
 
  const [today] = useState(() => new Date())
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  const [error, setError] = useState('')

    function handleSubmit(event){
     event.preventDefault()

    }



  

  return (
    <Card className="form-card expense-form-card" variant="outlined">
      <CardContent sx={{ display: 'flex', flex: 1 }}>
        <Stack spacing={2} useFlexGap sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" component="h2">
            Add expense
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Expense name" fullWidth />
            <TextField
              label="Date"
              type="date"
              defaultValue={`${year}-${month}-${day}`}
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
          </Stack>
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

          <Button
            variant="contained"
            disableElevation
            disabled
            sx={{
              bgcolor: '#945116',
              '&:hover': { bgcolor: '#754012' },
              '&.Mui-disabled': { bgcolor: '#fcf2e7', color: '#805125' },
              borderRadius: 2,
              py: 1.15,
              mt: 'auto',
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Save expense
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

