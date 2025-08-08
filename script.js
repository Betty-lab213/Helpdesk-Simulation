
const API_BASE = '/tickets'; // Relative path when serving via Flask; for file:// demo the form will POST via fetch to localhost

function buildTicketCard(t) {
    const div = document.createElement('div');
    div.className = 'ticket priority-' + t.priority;
    div.innerHTML = `<h3>${t.title}</h3>
                     <div class="meta">Priority: ${t.priority} • Status: ${t.status}</div>
                     <p>${t.description}</p>
                     <div class="actions">
                       ${t.status === 'Open' ? `<button onclick="closeTicket(${t.id})">Close</button>` : ''}
                     </div>`;
    return div;
}

async function fetchTickets() {
    try {
        const res = await fetch(API_BASE);
        const data = await res.json();
        return data.map(d => ({id: d[0], title: d[1], description: d[2], priority: d[3], status: d[4]}));
    } catch (e) {
        console.error('Could not fetch tickets (is backend running?)', e);
        return [];
    }
}

async function refreshList() {
    const list = document.getElementById('ticketList');
    list.innerHTML = '<p>Loading...</p>';
    const tickets = await fetchTickets();
    const pFilter = document.getElementById('filterPriority').value;
    const sFilter = document.getElementById('filterStatus').value;
    list.innerHTML = '';
    tickets.filter(t => (pFilter ? t.priority === pFilter : true))
           .filter(t => (sFilter ? t.status === sFilter : true))
           .reverse()
           .forEach(t => list.appendChild(buildTicketCard(t)));
}

async function closeTicket(id) {
    await fetch(API_BASE + '/close/' + id, { method: 'POST' });
    refreshList();
}

document.getElementById('ticketForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData();
    formData.append('title', document.getElementById('title').value);
    formData.append('description', document.getElementById('description').value);
    formData.append('priority', document.getElementById('priority').value);
    // Attachment handling is demo-only; file upload to S3 would go here.
    try {
        await fetch(API_BASE, { method: 'POST', body: formData });
        form.reset();
        refreshList();
    } catch (err) {
        alert('Could not submit ticket (is backend running?). See console.');
        console.error(err);
    }
});

document.getElementById('clearBtn').addEventListener('click', () => document.getElementById('ticketForm').reset());
document.getElementById('filterPriority').addEventListener('change', refreshList);
document.getElementById('filterStatus').addEventListener('change', refreshList);

// Auto-refresh every 4 seconds
setInterval(refreshList, 4000);
window.addEventListener('load', refreshList);
