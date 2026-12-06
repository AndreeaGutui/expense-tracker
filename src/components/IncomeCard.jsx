import { useState } from 'react';

import {
    Button,
    Card,
    CardContent,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

export default function IncomeCard({ onSave }){
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState('RON');
    const [error, setError] = useState('');

    function handleSubmit(event) {

        event.preventDefault()

        const normalizedAmount = amount.trim().replace(',','.')
     
        const amountNumber = Number(normalizedAmount);

        console.log(normalizedAmount);

        if(/^\d+(\.\d{1,2})?$/.test(normalizedAmount)){

          if(amountNumber <= 0 || !Number.isFinite(amountNumber)){
            setError('Enter an amount above zero with up to two decimal places.')
            return;
          }
        }
        else {
            setError('Enter an amount which is a number above zero with up to two decimal places.')
            return;
        }
        setError('')
        onSave({amount: amountNumber, currency: currency})
    }

    return(
        <Card variant="outlined" sx={{ width: '100%', maxWidth: 420 }}>
      <CardContent>
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
          <div>
            <Typography variant="h6" component="h2">
              Add income
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter the amount you received and choose the currency.
            </Typography>
          </div>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Income amount"
              value={amount}
              onChange={event => {
                setAmount(event.target.value)
                setError('')
              }}
              error={Boolean(error)}
              helperText={error}
              slotProps={{ htmlInput: { inputMode: 'decimal' } }}
              fullWidth
            />

            <TextField
              select
              label="Currency"
              value={currency}
              onChange={event => setCurrency(event.target.value)}
              sx={{ minWidth: 110 }}
            >
              <MenuItem value="RON">RON</MenuItem>
              <MenuItem value="EUR">EUR</MenuItem>
              <MenuItem value="USD">USD</MenuItem>
            </TextField>
          </Stack>

          <Button type="submit" variant="contained">
            Save income
          </Button>
        </Stack>
      </CardContent>
    </Card>

    )







}
