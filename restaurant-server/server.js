const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;
const STATUSES = ['new', 'preparing', 'ready', 'delivered'];

// lets us read json sent by the browser. 
app.use(express.json());
// Serves static files from public folder
app.use(express.static(path.join(__dirname, '..', 'public')));

function clean(value, max) {
    return String(value || '').trim().slice(0, max);
}

app.get('/api/hello', function (req, res) {
    res.json({ message: 'hello' });
});

// CREATE: save a new catering order
app.post('/api/order', function(req, res) {
    // console.log(req.body);
    const b = req.body || {};
    const order = {
        school: clean(b.school, 200),
        contact: clean(b.contact, 100),
        phone: clean(b.phone, 30),
        headcount: parseInt(b.headcount, 10),
        date: clean(b.date, 10),
        time: clean(b.time, 5),
        items: clean(b.items, 1000),
        notes: clean(b.notes, 1000),
        createdAt: Date.now()
    };

    // SERVER VALIDATION
    const formProblems = [];
    if (!order.school) formProblems.push('school');
    if (!order.contact) formProblems.push('contact');
    if (!order.phone) formProblems.push('phone');
    if (!order.items) formProblems.push('items');
    if (!(order.headcount >= 1 && order.headcount <= 2000)) formProblems.push('headcount');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(order.date)) formProblems.push('date');
    if (!/^\d{2}:\d{2}$/.test(order.time)) formProblems.push('time');

    if (formProblems.length) {
        return res.status(400).json({error: 'Please check: ' + formProblems.join(', ')});
    }

    const info = db.prepare(
        'INSERT INTO orders (school, contact, phone, headcount, date, time, items, notes, createdAt) ' +
        'VALUES (@school, @contact, @phone, @headcount, @date, @time, @items, @notes, @createdAt)'
    ).run(order);

    res.json({ok: true, id: info.lastInsertRowid});
});

app.get('/api/orders', function(req, res) {
    const rows = db.prepare('SELECT * FROM orders ORDER BY createdAt DESC LIMIT 300').all();
    res.json({orders:rows});
});

// UPDATE: change an order's status or who is picking it up
app.patch('/api/orders', function(req, res) {
    const b = req.body || {};
    const id = parseInt(b.id, 10);
    const sets = [];
    const params = {id: id};

    if (b.status !== undefined) {
        if (STATUSES.indexOf(b.status) < 0) return res.status(400).json({error: 'Invalid status.'});
        sets.push('status = @status');
        params.status = b.status;
    }
    if (b.assignee !== undefined) {
        sets.push('assignee = @assignee');
        params.assignee = clean(b.assignee, 100);
    }
    if (!id || !sets.length) return res.status(400).json({error: 'Nothing to update.'});

    // the column names above are fixed text, never user input, so this is safe. 
    const info = db.prepare('UPDATE orders SET ' + sets.join(', ') + ' WHERE id = @id').run(params);
    if (info.changes === 0) return res.status(404).json({error: 'Order not found.'});
    res.json({ok: true});
});


app.listen(PORT, function () {
    console.log('Running on http://localhost:' + PORT);
});

// ON THE COMMAND LINE, RUN NPM START
// MODIFIED THE PACKAGE.JSON FILE TO ADD A "START": "NODE SERVER.JS"