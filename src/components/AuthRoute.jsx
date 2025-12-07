import React from 'react'
import { Navigate } from 'react-router-dom'


export default function AuthRoute({ children }) {
const user = JSON.parse(localStorage.getItem('ds_user'))
if (!user) return <Navigate to="/login" replace />
return children
}