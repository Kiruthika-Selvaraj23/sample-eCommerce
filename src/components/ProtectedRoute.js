import React from 'react'
import { Navigate} from 'react-router-dom'

export default function ProtectedRoute(props) {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
  return isLoggedIn ? props.children: <Navigate to='/' replace/>
}
