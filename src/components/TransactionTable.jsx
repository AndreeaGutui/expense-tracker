import { useState } from 'react'
import {
  Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle,
  Menu, MenuItem, Stack, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TextField, Typography,
} from '@mui/material'

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' })
const categories = ['Salary', 'Food', 'Transport', 'Bills', 'Other']
const emptyFilters = { month: '', category: '', type: '', search: '' }

export default function TransactionTable({ transactions, months, formatAmount, onEdit, onDelete }) {
  const [filters, setFilters] = useState(emptyFilters)
  const [menu, setMenu] = useState(null)
  const [dialog, setDialog] = useState(null)
  const query = filters.search.trim().toLowerCase()
  const visibleTransactions = transactions.filter(transaction =>
    (!filters.month || transaction.month === filters.month) &&
    (!filters.category || transaction.category === filters.category) &&
    (!filters.type || transaction.type === filters.type) &&
    transaction.name.toLowerCase().includes(query)
  )

  function updateFilter(event) {
    const { name, value } = event.target
    setFilters(previous => ({ ...previous, [name]: value }))
  }

  function openDialog(mode) {
    setDialog({ mode, transaction: menu.transaction })
    setMenu(null)
  }

  function editField(event) {
    const { name, value } = event.target
    setDialog(previous => ({ ...previous, transaction: { ...previous.transaction, [name]: value } }))
  }

  const selected = dialog?.transaction
  const amount = String(selected?.amount ?? '').trim().replace(',', '.')
  const validEdit = Boolean(selected?.name.trim()) && /^\d+(\.\d{1,2})?$/.test(amount) &&
    Number.isFinite(Number(amount)) && Number(amount) > 0

  function saveEdit(event) {
    event.preventDefault()
    if (!validEdit) return
    onEdit({ ...selected, name: selected.name.trim(), amount: Number(amount) })
    setDialog(null)
  }

  return (
    <Card component="section" id="transactions" aria-labelledby="transactions-heading" variant="outlined">
      <CardContent>
        <Stack spacing={2}>
          <div>
            <Typography id="transactions-heading" component="h2" variant="h6">Transactions</Typography>
            <Typography variant="body2" color="text.secondary">Sample transactions</Typography>
          </div>
          <TextField name="search" label="Search transactions" size="small" value={filters.search} onChange={updateFilter} />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }, gap: 1 }}>
            <TextField select name="month" label="Period" size="small" value={filters.month} onChange={updateFilter} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
              <MenuItem value="">All dates</MenuItem>
              {months.map(({ value, label }) => <MenuItem key={value} value={value}>{label}</MenuItem>)}
            </TextField>
            <TextField select name="category" label="Category" size="small" value={filters.category} onChange={updateFilter} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
              <MenuItem value="">All categories</MenuItem>
              {categories.map(category => <MenuItem key={category} value={category}>{category}</MenuItem>)}
            </TextField>
            <TextField select name="type" label="Type" size="small" value={filters.type} onChange={updateFilter} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
              <MenuItem value="">All types</MenuItem>
              <MenuItem value="Income">Income</MenuItem>
              <MenuItem value="Expense">Expense</MenuItem>
            </TextField>
          </Box>

          {visibleTransactions.length ? (
            <TableContainer>
              <Table size="small" aria-label="Transactions">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell><Box component="span" sx={{ fontSize: '0.75rem' }}>Actions</Box></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleTransactions.map(transaction => (
                    <TableRow key={transaction.id}>
                      <TableCell component="th" scope="row">{transaction.name}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{dateFormat.format(transaction.date)}</TableCell>
                      <TableCell>{transaction.category}</TableCell>
                      <TableCell>{transaction.type}</TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>{formatAmount(transaction.amount)}</TableCell>
                      <TableCell>
                        <Button size="small" aria-label={`Actions for ${transaction.name}`} aria-haspopup="menu" aria-expanded={menu?.transaction.id === transaction.id} sx={{ minWidth: 32 }}
                          onClick={event => setMenu({ anchor: event.currentTarget, transaction })}>⋯</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <div>
              <Typography variant="body2" color="text.secondary" role="status">
                {transactions.length ? 'No transactions match these filters.' : 'No sample transactions left.'}
              </Typography>
              {transactions.length > 0 && <Button size="small" onClick={() => setFilters(emptyFilters)}>Clear filters</Button>}
            </div>
          )}
        </Stack>
      </CardContent>

      <Menu anchorEl={menu?.anchor} open={Boolean(menu)} onClose={() => setMenu(null)}>
        <MenuItem onClick={() => openDialog('details')}>View details</MenuItem>
        <MenuItem onClick={() => openDialog('edit')}>Edit</MenuItem>
        <MenuItem onClick={() => openDialog('delete')}>Delete</MenuItem>
      </Menu>

      <Dialog open={Boolean(dialog)} onClose={() => setDialog(null)} fullWidth maxWidth="xs" aria-labelledby="transaction-dialog-title">
        {selected && (
          <Box component="form" onSubmit={saveEdit}>
            <DialogTitle id="transaction-dialog-title">
              {{ details: selected.name, edit: 'Edit transaction', delete: 'Delete transaction?' }[dialog.mode]}
            </DialogTitle>
            <DialogContent>
              {dialog.mode === 'details' && (
                <Stack spacing={1}>
                  <Typography>{selected.type} · {selected.category}</Typography>
                  <Typography>{dateFormat.format(selected.date)}</Typography>
                  <Typography>{formatAmount(selected.amount)}</Typography>
                </Stack>
              )}
              {dialog.mode === 'edit' && (
                <Stack spacing={2} sx={{ pt: 1 }}>
                  <TextField label="Name" name="name" value={selected.name} onChange={editField} required />
                  <TextField label="Amount (RON)" name="amount" value={selected.amount} onChange={editField} required
                    slotProps={{ htmlInput: { inputMode: 'decimal' } }} />
                  <TextField select label="Category" name="category" value={selected.category} onChange={editField}>
                    {categories.map(category => <MenuItem key={category} value={category}>{category}</MenuItem>)}
                  </TextField>
                </Stack>
              )}
              {dialog.mode === 'delete' && <Typography>Remove {selected.name} from the sample transactions?</Typography>}
            </DialogContent>
            <DialogActions>
              <Button type="button" onClick={() => setDialog(null)}>{dialog.mode === 'details' ? 'Close' : 'Cancel'}</Button>
              {dialog.mode === 'edit' && <Button type="submit" disabled={!validEdit}>Save changes</Button>}
              {dialog.mode === 'delete' && (
                <Button type="button" color="error" onClick={() => {
                  onDelete(selected.id)
                  setDialog(null)
                }}>Delete</Button>
              )}
            </DialogActions>
          </Box>
        )}
      </Dialog>
    </Card>
  )
}
