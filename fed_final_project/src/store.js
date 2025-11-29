
/**
 * Super-light localStorage 'backend' for demo.
 */
const KEY='pinnacle_store_v1';

function load(){
  try { return JSON.parse(localStorage.getItem(KEY)) || { users:[], session:null, projects:[] }; }
  catch{ return { users:[], session:null, projects:[] }; }
}
function save(s){ localStorage.setItem(KEY, JSON.stringify(s)); }

export function currentUser(){
  return load().session;
}
export function logout(){
  const s=load(); s.session=null; save(s);
}
export function login(email,password){
  const s=load();
  const user = s.users.find(u=>u.email===email && u.password===password);
  if(!user) throw new Error('Invalid credentials');
  s.session = { email:user.email, name:user.name, role:user.role };
  save(s);
  return s.session;
}
export function signup({name,email,password,role}){
  const s=load();
  if(s.users.some(u=>u.email===email)) throw new Error('Email already registered');
  const user = { name,email,password,role };
  s.users.push(user);
  s.session = { email, name, role };
  save(s);
  return s.session;
}

let id=()=>Math.random().toString(36).slice(2,9);

export function addProject({title,description,category,tags,image}, ownerEmail){
  const s=load();
  s.projects.push({
    id:id(), title, description, category,
    tags: (tags||'').split(',').map(t=>t.trim()).filter(Boolean),
    image: image || 'https://picsum.photos/seed/'+id()+'/400/240',
    status: 'Pending Review',
    owner: ownerEmail,
    createdAt: Date.now()
  });
  save(s);
}

export function setProjectStatus(pid, status){
  const s=load();
  const p=s.projects.find(p=>p.id===pid);
  if(p){ p.status=status; save(s); }
}

export function listProjects(view='student', session){
  const s=load();
  if(view==='student'){
    return s.projects.filter(p=>p.owner===session.email);
  }else{
    return s.projects;
  }
}

export function countByStatus(projects){
  const totals = { total: projects.length, pending:0, approved:0, revision:0, drafts:0 };
  for(const p of projects){
    if(p.status==='Pending Review') totals.pending++;
    else if(p.status==='Approved') totals.approved++;
    else if(p.status==='Needs Revision') totals.revision++;
    else if(p.status==='Drafts') totals.drafts++;
  }
  return totals;
}
