import React, { useEffect, useState } from 'react'
import Landing from './Landing'
import Auth from './Auth'
import StudentDashboard from './StudentDashboard'
import AdminDashboard from './AdminDashboard'
import { currentUser, ensureSeed } from '../store'

export default function App(){
  const [route,setRoute] = useState('landing')

  useEffect(()=>{ ensureSeed() }, [])

  const u = currentUser()
  const go = r => setRoute(r)

  if(route === 'landing') return <Landing onNav={go} />

  if(route === 'student-auth') {
    return <Auth 
      modeInitial="login" 
      onSuccess={()=>go('student-dashboard')}
      onBack={()=>go('landing')}
    />
  }

  if(route === 'admin-auth') {
    return <Auth 
      modeInitial="login" 
      adminOnly
      onSuccess={()=>go('admin-dashboard')}
      onBack={()=>go('landing')}
    />
  }

  if(route === 'student-dashboard') {
    if(!u || u.role !== 'student') return <Landing onNav={go}/>
    return <StudentDashboard onNav={go} />
  }

  if(route === 'admin-dashboard') {
    if(!u || u.role !== 'admin') return <Landing onNav={go}/>
    return <AdminDashboard onNav={go} />
  }

  return <Landing onNav={go} />
}
