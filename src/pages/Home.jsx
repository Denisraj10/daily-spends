import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Home() {
const [total, setTotal] = useState(0)
const [transactions, setTransactions] = useState([])
const navigate = useNavigate()


useEffect(() => {
const t = JSON.parse(localStorage.getItem('ds_total'))
const tx = JSON.parse(localStorage.getItem('ds_transactions')) || []
setTotal(Number(t) || 0)
setTransactions(tx)
}, [])


function logout() {
// for demo we remove user
localStorage.removeItem('ds_user')
navigate('/login')
}


return (
<div className="max-w-2xl mx-auto bg-cyan-100 p-6 rounded-lg shadow space-y-6">
<div className="flex justify-between items-center">
<div>
<h3 className="text-sm text-gray-500">Total amount</h3>
<p className="text-3xl font-bold">₹{total.toFixed(2)}</p>
</div>
<div className="flex flex-col gap-2">
<button onClick={() => navigate('/add-spend')} className="px-4 py-2 border rounded bg-red-500 text-white">Add spended amount</button>
<button onClick={() => navigate('/add-amount')} className="px-4 py-2 bg-green-700 text-white rounded">Add new amount</button>
<button onClick={logout} className="px-4 py-2 text-sm text-red-600">Logout</button>
</div>
</div>


<div>
<h4 className="font-semibold mb-2">Transactions</h4>
{transactions.length === 0 && <p className="text-sm text-gray-500">No transactions yet.</p>}
<ul className="space-y-2">
{transactions.map((tx, idx) => (
<li key={idx} className="flex justify-between p-3 border rounded">
<div>
<div className="text-sm text-gray-600">{tx.type === 'spend' ? 'Spent' : 'Added'} • {tx.reason || tx.note}</div>
<div className="text-xs text-gray-400">{new Date(tx.date).toLocaleString()}</div>
</div>
<div className={`font-medium ${tx.type === 'spend' ? 'text-red-600' : 'text-green-600'}`}>
{tx.type === 'spend' ? '-' : '+'}₹{Number(tx.amount).toFixed(2)}
</div>
</li>
))}
</ul>
</div>
</div>
)
}