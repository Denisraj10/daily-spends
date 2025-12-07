import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'


export default function Login() {
const [name, setName] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


function handleSubmit(e) {
e.preventDefault()
const user = JSON.parse(localStorage.getItem('ds_user'))
if (!user) return alert('no account found — please sign up')
if (user.name === name && user.password === password) {
alert('logged in')
navigate('/')
} else {
alert('wrong credentials')
}
}


return (
<div className="max-w-md mx-auto bg-cyan-300 p-6 rounded-lg shadow">
<h2 className="text-2xl font-bold mb-4">Login</h2>
<form onSubmit={handleSubmit} className="space-y-3">
<input value={name} onChange={e => setName(e.target.value)} placeholder="name" className="w-full p-2 border rounded" />
<input value={password} onChange={e => setPassword(e.target.value)} placeholder="password" type="password" className="w-full p-2 border rounded" />
<div className="flex gap-2">
<button className="flex-1 bg-green-600 text-white py-2 rounded">Login</button>
<Link to="/signup" className="flex-1 text-center py-2 border rounded">Sign up</Link>
</div>
</form>
</div>
)
}