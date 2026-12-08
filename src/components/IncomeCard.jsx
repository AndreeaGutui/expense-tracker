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
        <Card className="form-card" variant="outlined">
      <CardContent sx={{ display: 'flex', flex: 1 }}>
        <Stack component="form" spacing={2} useFlexGap sx={{ flex: 1, minWidth: 0 }} onSubmit={handleSubmit}>
          <Typography variant="h6" component="h2">
            Add income
          </Typography>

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

          <Typography variant="body2" color="text.secondary">
            Enter the amount you received and choose the currency.
          </Typography>

          <Button
            type="submit"
            variant="contained"
            disableElevation
            sx={{
              bgcolor: '#18745d',
              '&:hover': { bgcolor: '#125b49' },
              borderRadius: 2,
              py: 1.15,
              mt: 'auto',
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Save income
          </Button>
        </Stack>
      </CardContent>
    </Card>

    )







}
