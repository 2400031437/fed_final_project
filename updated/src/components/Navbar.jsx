import React from 'react'
import { currentUser, logout } from '../store'

export default function Navbar({ onNav }){
  const u = currentUser()
  return (
    <nav>
      <h2>Portfolio Tracker</h2>
      {u && (
        <div className="flex">
          <span className="small">Hi, {u.name} ({u.role})</span>
          <button
            className="btn light"
            onClick={()=>onNav(u.role==='admin'?'admin-dashboard':'student-dashboard')}
          >
            Dashboard
          </button>
          <button
            className="btn light"
            onClick={()=>{logout(); onNav('landing')}}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
