function renderEventCard(ev){
  const div = document.createElement('div');
  div.className = 'event-card';
  div.innerHTML = `
    <h3>${ev.title}</h3>
    ${ev.eventBanner ? `<img class="event-banner" src="${ev.eventBanner}"/>` : ''}
    <p>${ev.description || ''}</p>
    <p><strong>${ev.date || ''} ${ev.time || ''}</strong></p>
    <p>${ev.location || ''}</p>
    <a href="event.html?id=${ev._id}">View</a>
  `;
  return div;
}

async function loadEvents(){
  const list = document.getElementById('eventsList');
  list.innerText = 'Loading...';
  const res = await listEvents();
  if (!Array.isArray(res)) return list.innerText = res.message || 'Failed';
  list.innerHTML = '';
  res.forEach(ev=> list.appendChild(renderEventCard(ev)));
}

async function loadEvent(id){
  const el = document.getElementById('event');
  el.innerText = 'Loading...';
  const res = await getEvent(id);
  if (!res || !res._id) return el.innerText = res.message || 'Not found';
  el.innerHTML = `
    <h2>${res.title}</h2>
    ${res.eventBanner ? `<img class="event-banner" src="${res.eventBanner}"/>` : ''}
    <p>${res.description}</p>
    <p><strong>${res.date} ${res.time}</strong></p>
    <p>${res.location}</p>
    <p>Organizer: ${res.organizerName}</p>
  `;
  // if current user is owner, show edit/delete
  // simple check using returned owner id (depends on backend)
  if (res.creatorId === undefined) return; // backend may not return
  // Add edit/delete buttons if allowed
  if (res.canEdit) {
    const btns = document.createElement('div');
    btns.innerHTML = `<a href="edit.html?id=${id}">Edit</a> <button id="delBtn">Delete</button>`;
    el.appendChild(btns);
    document.getElementById('delBtn').addEventListener('click', async ()=>{
      if (!confirm('Delete this event?')) return;
      const d = await deleteEvent(id);
      if (d.message) { alert(d.message); window.location='/events.html'; }
    });
  }
}

async function populateEditForm(id){
  const ev = await getEvent(id);
  if (!ev || !ev._id) return showMsg(ev.message || 'Not found');
  const form = document.getElementById('editForm');
  form.innerHTML = `
    <label>Title<input name="title" value="${ev.title || ''}" required></label>
    <label>Description<textarea name="description">${ev.description || ''}</textarea></label>
    <label>Date<input type="date" name="date" value="${ev.date || ''}" required></label>
    <label>Time<input type="time" name="time" value="${ev.time || ''}" required></label>
    <label>Location<input name="location" value="${ev.location || ''}" required></label>
    <label>Organizer Name<input name="organizerName" value="${ev.organizerName || ''}" required></label>
    <label>Banner (URL)<input name="eventBanner" value="${ev.eventBanner || ''}"></label>
    <button type="submit">Save</button>
  `;
}
