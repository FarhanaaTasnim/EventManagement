const API_BASE = window.API_BASE || '';

async function apiFetch(path, opts = {}){
  const url = API_BASE + path;
  const options = Object.assign({
    headers: opts.headers || { 'Content-Type': 'application/json' },
    credentials: 'include'
  }, opts);
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(()=>null);
    if (!res.ok) return data || { message: 'Network error' };
    return data;
  } catch (err){
    return { message: err.message };
  }
}

// auth
async function register(body){
  return apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(body) });
}
async function login(body){
  return apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(body) });
}
async function logout(){
  return apiFetch('/api/auth/logout', { method: 'POST' });
}

// profile
async function getProfile(){ return apiFetch('/api/users/me'); }
async function updateProfile(body){ return apiFetch('/api/users/me', { method: 'PUT', body: JSON.stringify(body) }); }

// events
async function listEvents(){ return apiFetch('/api/events'); }
async function getEvent(id){ return apiFetch(`/api/events/${id}`); }
async function createEvent(body){ return apiFetch('/api/events', { method: 'POST', body: JSON.stringify(body) }); }
async function updateEvent(id, body){ return apiFetch(`/api/events/${id}`, { method: 'PUT', body: JSON.stringify(body) }); }
async function deleteEvent(id){ return apiFetch(`/api/events/${id}`, { method: 'DELETE' }); }
