import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function AddSpend() {
const [amount, setAmount] = useState('')
const [reason, setReason] = useState('')
const navigate = useNavigate()


function handleSubmit(e) {
e.preventDefault()
const num = Number(amount)
if (!num || num <= 0) return alert('enter valid amount')


const total = Number(JSON.parse(localStorage.getItem('ds_total')) || 0)
const newTotal = total - num
localStorage.setItem('ds_total', JSON.stringify(newTotal))


const tx = JSON.parse(localStorage.getItem('ds_transactions')) || []
tx.unshift({ type: 'spend', amount: num, reason, date: new Date().toISOString() })
localStorage.setItem('ds_transactions', JSON.stringify(tx))


alert('spent added')
navigate('/')
}


return (
<div className="max-w-md mx-auto bg-cyan-300 p-6 rounded-lg shadow">
<h2 className="text-2xl font-bold mb-4">Add Spended Amount</h2>
<form onSubmit={handleSubmit} className="space-y-3">
<input value={amount} onChange={e => setAmount(e.target.value)} placeholder="amount (₹)" type="number" step="0.01" className="w-full p-2 border rounded" />
<input value={reason} onChange={e => setReason(e.target.value)} placeholder="reason" className="w-full p-2 border rounded" />
<div className="flex gap-2">
<button className="flex-1 bg-red-600 text-white py-2 rounded">Add spend</button>
<button type="button" onClick={() => navigate('/')} className="flex-1 py-2 border rounded">Cancel</button>
</div>
</form>
</div>
)
}