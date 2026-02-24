const API_BASE = (location.hostname === 'localhost' || location.hostname === '') ? 'http://localhost:3000/api' : '/api';

function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return document.querySelectorAll(sel); }

async function api(path, method='GET', body){
  const res = await fetch(API_BASE + path, {
    method,
    headers: body ? {'Content-Type':'application/json'} : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  return res.json();
}

async function loadTasks(){
  const tasks = await api('/tasks');
  const list = qs('#tasks');
  list.innerHTML = '';
  tasks.forEach(t=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${t.title}</strong> - ${t.description || ''} 
      <button data-id="${t._id}" class="edit">Edit</button>
      <button data-id="${t._id}" class="del">Delete</button>`;
    list.appendChild(li);
  });
  qsa('.del').forEach(b => b.onclick = async e => {
    const id = e.target.dataset.id;
    await api('/tasks/'+id, 'DELETE');
    loadTasks();
  });
  qsa('.edit').forEach(b => b.onclick = async e => {
    const id = e.target.dataset.id;
    const t = await api('/tasks/'+id);
    qs('#title').value = t.title;
    qs('#description').value = t.description || '';
    qs('#taskId').value = t._id;
  });
}

qs('#app')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const id = qs('#taskId').value;
  const payload = { title: qs('#title').value, description: qs('#description').value };
  if (id){
    await api('/tasks/'+id, 'PUT', payload);
    qs('#taskId').value = '';
  } else {
    await api('/tasks', 'POST', payload);
  }
  qs('#title').value = ''; qs('#description').value = '';
  loadTasks();
});

window.addEventListener('load', ()=>{
  // build UI
  const root = document.createElement('div');
  root.innerHTML = `
    <h1>MEAN Task App (lightweight frontend)</h1>
    <form id="app">
      <input type="hidden" id="taskId" />
      <div><input id="title" placeholder="title" required /></div>
      <div><input id="description" placeholder="description" /></div>
      <div><button>Create / Update</button></div>
    </form>
    <h2>Tasks</h2>
    <ul id="tasks"></ul>
  `;
  document.body.innerHTML = '';
  document.body.appendChild(root);
  loadTasks();
});
