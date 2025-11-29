
import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { login, signup, currentUser } from '../store.js';

export default function Auth(){
  const [params]=useSearchParams();
  const nav=useNavigate();
  const defTab=params.get('tab')||'login';
  const defRole=params.get('role')||'student';
  const [tab,setTab]=useState(defTab);
  const [role,setRole]=useState(defRole);
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  useEffect(()=>{
    const u=currentUser();
    if(u) nav(u.role==='admin'?'/admin':'/student');
  },[]);

  const submit=()=>{
    try{
      if(tab==='login'){
        const u = login(email,password);
        nav(u.role==='admin'?'/admin':'/student');
      }else{
        const u = signup({name,email,password,role});
        nav(u.role==='admin'?'/admin':'/student');
      }
    }catch(e){ alert(e.message); }
  };

  return (
    <div className="center" style={{minHeight:'100vh'}}>
      <div className="card" style={{width:560, padding:28}}>
        <div className="center" style={{marginBottom:16}}><div className="badge">🎓 Portfolio Tracker</div></div>
        <div className="row" style={{gap:8, marginBottom:12}}>
          <button className={"button " + (tab==='login'?'ghost':'')} onClick={()=>setTab('login')}>Login</button>
          <button className={"button " + (tab==='signup'?'ghost':'')} onClick={()=>setTab('signup')}>Sign Up</button>
        </div>

        {tab==='signup' && (
          <div className="col">
            <label>Full Name</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="John Doe"/>
          </div>
        )}

        <div className="col" style={{marginTop:8}}>
          <label>Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
        </div>
        <div className="col">
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/>
        </div>

        {tab==='signup' && (
          <div className="col">
            <label>Account Type</label>
            <select className="select" value={role} onChange={e=>setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="admin">Admin/Teacher</option>
            </select>
          </div>
        )}

        <button className="button primary" style={{marginTop:16}} onClick={submit}>
          {tab==='login'?'Login':'Create Account'}
        </button>
      </div>
    </div>
  );
}
