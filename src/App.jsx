import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import AddSpend from './pages/AddSpend'
import AddAmount from './pages/AddAmount'
import AuthRoute from './components/AuthRoute'


export default function App() {
return (
<div className="min-h-screen flex flex-col">
<header className="bg-white shadow p-4">
<div className="container mx-auto flex justify-between items-center">
<Link to="/" className="font-bold text-xl">Daily Spends</Link>
<nav>
<Link to="/" className="mr-4">Home</Link>
<Link to="/login" className="mr-2">Login</Link>
</nav>
</div>
</header>


<main className="flex-1 container mx-auto p-4">
<Routes>
<Route path="/" element={<AuthRoute><Home /></AuthRoute>} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/add-spend" element={<AuthRoute><AddSpend /></AuthRoute>} />
<Route path="/add-amount" element={<AuthRoute><AddAmount /></AuthRoute>} />
</Routes>
</main>


<footer className="bg-white p-4 text-center">Made with ❤️ — Daily Spends</footer>
</div>
)
}