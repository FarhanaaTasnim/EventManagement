async function handleLogin(event){
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.target).entries());
  const res = await login(body);
  if (res.token || res.message === 'Logged in') {
    // backend sets cookie; just redirect to events
    window.location = '/events.html';
  } else showMsg(res.message || 'Login failed');
}

async function handleRegister(event){
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.target).entries());
  const res = await register(body);
  if (res._id) window.location = '/login.html';
  else showMsg(res.message || 'Register failed');
}

async function authLogout(){
  await logout();
  return true;
}

// Attach handlers when forms present
if (document.getElementById('loginForm'))
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
if (document.getElementById('registerForm'))
  document.getElementById('registerForm').addEventListener('submit', handleRegister);

function showMsg(msg){ const el = document.getElementById('msg'); if (el) el.innerText = msg; else alert(msg); }
