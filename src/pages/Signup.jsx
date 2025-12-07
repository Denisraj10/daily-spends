import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'


export default function Signup() {
const [name, setName] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


function handleSubmit(e) {
e.preventDefault()
if (!name || !password) return alert('enter name and password')


const user = { name, password }
localStorage.setItem('ds_user', JSON.stringify(user))
// initialize totals
localStorage.setItem('ds_total', JSON.stringify(0))
localStorage.setItem('ds_transactions', JSON.stringify([]))
alert('account created — logged in')
navigate('/')
}


return (
<div className="max-w-md mx-auto bg-cyan-300 p-6 rounded-lg shadow">
<h2 className="text-2xl font-bold mb-4">Sign up</h2>
<form onSubmit={handleSubmit} className="space-y-3">
<input value={name} onChange={e => setName(e.target.value)} placeholder="name" className="w-full p-2 border rounded" />
<input value={password} onChange={e => setPassword(e.target.value)} placeholder="password" type="password" className="w-full p-2 border rounded" />
<button className="w-full bg-green-600 text-white py-2 rounded">Create account</button>
</form>
<p className="mt-4 text-sm">Already have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
</div>
)
}