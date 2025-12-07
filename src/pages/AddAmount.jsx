import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function AddAmount() {
const [amount, setAmount] = useState('')
const [note, setNote] = useState('')
const navigate = useNavigate()


function handleSubmit(e) {
e.preventDefault()
const num = Number(amount)
if (!num || num <= 0) return alert('enter valid amount')


const total = Number(JSON.parse(localStorage.getItem('ds_total')) || 0)
const newTotal = total + num
localStorage.setItem('ds_total', JSON.stringify(newTotal))


const tx = JSON.parse(localStorage.getItem('ds_transactions')) || []
tx.unshift({ type: 'add', amount: num, note, date: new Date().toISOString() })
localStorage.setItem('ds_transactions', JSON.stringify(tx))


alert('amount added')
navigate('/')
}


return (
<div className="max-w-md mx-auto bg-cyan-300 p-6 rounded-lg shadow">
<h2 className="text-2xl font-bold mb-4  ">Add New Amount</h2>
<form onSubmit={handleSubmit} className="space-y-3">
<input value={amount} onChange={e => setAmount(e.target.value)} placeholder="amount (₹)" type="number" step="0.01" className="w-full p-2 border rounded" />
<input value={note} onChange={e => setNote(e.target.value)} placeholder="note (optional)" className="w-full p-2 border rounded" />
<div className="flex gap-2">
<button className="flex-1 bg-green-900 text-white py-2 rounded">Add amount</button>
<button type="button" onClick={() => navigate('/')} className="flex-1 py-2 border rounded">Cancel</button>
</div>
</form>
</div>
)
}