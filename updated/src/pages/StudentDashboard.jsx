import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { currentUser, listProjects, addProject } from '../store'
import UploadModal from '../components/UploadModal'

export default function StudentDashboard({ onNav }){
  const u=currentUser()
  const [projects,setProjects]=useState([])
  const [showProjectModal,setShowProjectModal]=useState(false)
  const [uploadForProject,setUploadForProject]=useState(null)
  const [form,setForm]=useState({title:'',description:'',category:'',tags:''})

  const load=()=>setProjects(listProjects())
  useEffect(load,[])

  const change=e=>setForm({...form,[e.target.name]:e.target.value})
  const submit=e=>{
    e.preventDefault()
    addProject(form)
    setForm({title:'',description:'',category:'',tags:''})
    setShowProjectModal(false)
    load()
  }

  const countByStatus=status=>projects.filter(p=>p.status===status).length

  return (
    <div className="app-shell">
      <Navbar onNav={onNav} />
      <div className="card">
        <div className="flex" style={{justifyContent:'space-between'}}>
          <div>
            <h2>Student Dashboard</h2>
            <p className="small">Welcome back, {u?.name}</p>
          </div>
          <button className="btn" onClick={()=>setShowProjectModal(true)}>+ New Project</button>
        </div>
        <div className="kpi-grid">
          <div className="card kpi-card"><div className="small">Total Projects</div><h3>{projects.length}</h3></div>
          <div className="card kpi-card"><div className="small">Pending Review</div><h3>{countByStatus('Pending Review')}</h3></div>
          <div className="card kpi-card"><div className="small">Approved</div><h3 style={{color:'#16a34a'}}>{countByStatus('Approved')}</h3></div>
          <div className="card kpi-card"><div className="small">Needs Revision</div><h3 style={{color:'#d97706'}}>{countByStatus('Needs Revision')}</h3></div>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title">My Projects</h3>
        {projects.length===0 && <p className="small">No projects yet. Create your first project.</p>}
        {projects.map(p=>(
          <div key={p.id} className="project-row">
            <div className="project-main">
              <div className="project-title">{p.title}</div>
              <div className="small">{p.category}</div>
            </div>
            <div className="project-actions">
              <button className="link-btn" onClick={()=>setUploadForProject(p.id)}>Upload / View Files</button>
            </div>
            <div className="status-text">{p.status}</div>
          </div>
        ))}
      </div>

      {showProjectModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Create New Project</h3>
              <button className="close-btn" onClick={()=>setShowProjectModal(false)}>✕</button>
            </div>
            <form onSubmit={submit}>
              <div>
                <label className="small">Project Title</label>
                <input name="title" value={form.title} onChange={change} required />
              </div>
              <div>
                <label className="small">Description</label>
                <textarea name="description" rows="4" value={form.description} onChange={change} />
              </div>
              <div>
                <label className="small">Category</label>
                <input name="category" value={form.category} onChange={change} placeholder="e.g., Web, ML, Design" />
              </div>
              <div>
                <label className="small">Tags (comma separated)</label>
                <input name="tags" value={form.tags} onChange={change} />
              </div>
              <button className="btn block" style={{marginTop:12}}>Create Project</button>
            </form>
          </div>
        </div>
      )}

      {uploadForProject && (
        <UploadModal projectId={uploadForProject} onClose={()=>setUploadForProject(null)} />
      )}
    </div>
  )
}
