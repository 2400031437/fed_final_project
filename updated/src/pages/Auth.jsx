import React, { useState } from 'react'
import { login, register } from '../store'

export default function Auth({ modeInitial='login', adminOnly=false, onSuccess, onBack }){
  const [mode,setMode]=useState(modeInitial)
  const [form,setForm]=useState({name:'',email:'',password:'',role: adminOnly?'admin':'student'})
  const change=e=>setForm({...form,[e.target.name]:e.target.value})

  const submit=e=>{
    e.preventDefault()
    try{
      if(mode==='login') login(form)
      else register(form)
      onSuccess()
    }catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="app-shell">
      <div className="card" style={{maxWidth:480,margin:'40px auto'}}>
        <h2>Portfolio Tracker</h2>
        <p className="small">
          {adminOnly ? 'Admin login' : 'Login or sign up as student/admin.'}
        </p>
        <div className="flex" style={{margin:'12px 0'}}>
          <button className="btn light" onClick={()=>setMode('login')} style={{flex:1,opacity:mode==='login'?1:0.6}}>Login</button>
          {!adminOnly && (
            <button className="btn light" onClick={()=>setMode('signup')} style={{flex:1,opacity:mode==='signup'?1:0.6}}>Sign Up</button>
          )}
        </div>
        <form onSubmit={submit}>
          {mode==='signup' && !adminOnly && (
            <div>
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={change} required />
            </div>
          )}
          <div>
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={change} required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={change} required />
          </div>
          {mode==='signup' && !adminOnly && (
            <div>
              <label>Account Type</label>
              <select name="role" value={form.role} onChange={change}>
                <option value="student">Student</option>
                <option value="admin">Admin / Teacher</option>
              </select>
            </div>
          )}
          {adminOnly && (
            <p className="small">Demo admin: <b>admin@example.com</b> / <b>admin123</b></p>
          )}
          {!adminOnly && mode==='login' && (
            <p className="small">Demo student: <b>student@example.com</b> / <b>student123</b></p>
          )}
          <button className="btn block" style={{marginTop:12}}>{mode==='login'?'Login':'Create Account'}</button>
          {onBack && (
            <button type="button" className="btn light block" style={{marginTop:8}} onClick={onBack}>Back</button>
          )}
        </form>
      </div>
    </div>
  )
}
