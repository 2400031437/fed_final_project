const KEYS = {
  users: 'pf_users',
  projects: 'pf_projects',
  uploads: 'pf_project_uploads',
  current: 'pf_current_user'
}

function read(key, fallback){
  try{ return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)) }
  catch(e){ return fallback }
}
function write(key, val){ localStorage.setItem(key, JSON.stringify(val)) }
function uid(){ return Math.random().toString(36).slice(2,10) }

export function ensureSeed(){
  let users = read(KEYS.users, [])
  let changed = false

  function ensureUser(email,password,role,name){
    if(!users.find(u=>u.email===email)){
      users.push({ id: uid(), name, email, password, role })
      changed = true
    }
  }

  ensureUser('admin@example.com','admin123','admin','Admin')
  ensureUser('student@example.com','student123','student','Demo Student')

  if(changed) write(KEYS.users, users)

  if(!localStorage.getItem(KEYS.projects)) write(KEYS.projects, JSON.stringify([]))
  if(!localStorage.getItem(KEYS.uploads)) write(KEYS.uploads, JSON.stringify({}))
}

ensureSeed()

export function currentUser(){ return read(KEYS.current, null) }
export function setCurrentUser(u){ localStorage.setItem(KEYS.current, JSON.stringify(u)) }
export function logout(){ localStorage.removeItem(KEYS.current) }

export function login({email,password}){
  const users = read(KEYS.users, [])
  const u = users.find(x=>x.email.toLowerCase()===String(email).toLowerCase() && x.password===password)
  if(!u) throw new Error('Invalid email or password')
  setCurrentUser({id:u.id,name:u.name,email:u.email,role:u.role})
  return u
}

export function register({name,email,password,role}){
  const users = read(KEYS.users, [])
  if(users.find(u=>u.email.toLowerCase()===email.toLowerCase())) throw new Error('Email already registered')
  const user = { id: uid(), name, email: email.toLowerCase(), password, role: role==='admin'?'admin':'student' }
  users.push(user)
  write(KEYS.users, users)
  setCurrentUser({id:user.id,name:user.name,email:user.email,role:user.role})
  return user
}

export function listProjects(){
  const u=currentUser()
  const all=read(KEYS.projects, [])
  return u?.role==='admin'? all : all.filter(p=>p.studentId===u?.id)
}

export function getProject(id){
  const all=read(KEYS.projects, [])
  return all.find(p=>p.id===id)
}

export function addProject({title,description,category,tags}){
  const u=currentUser()
  if(!u) throw new Error('Not logged in')
  const all=read(KEYS.projects, [])
  const proj={
    id: uid(),
    title,
    description,
    category,
    tags,
    status:'Pending Review',
    studentId:u.id,
    studentName:u.name,
    createdAt:Date.now()
  }
  all.push(proj)
  write(KEYS.projects, all)
  return proj
}

export function setProjectStatus(id,status){
  const all=read(KEYS.projects, [])
  const p=all.find(x=>x.id===id)
  if(p){
    p.status=status
    write(KEYS.projects, all)
  }
}

export function listUploadsForProject(projectId){
  const all=read(KEYS.uploads, {})
  return all[projectId] || []
}
export function addUploadForProject(projectId,fileMeta){
  const all=read(KEYS.uploads, {})
  const arr=all[projectId] || []
  arr.push(fileMeta)
  all[projectId]=arr
  write(KEYS.uploads, all)
}
export function removeUpload(projectId,id){
  const all=read(KEYS.uploads, {})
  const arr=(all[projectId] || []).filter(f=>f.id!==id)
  all[projectId]=arr
  write(KEYS.uploads, all)
}
