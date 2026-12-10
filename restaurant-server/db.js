// opens or creates the database file and makes sure the table exists. 
const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'data', 'app.db');
fs.mkdirSync(path.dirname(file), { recursive: true });

const db = new Database(file);

// one row per catering order. CHECK only allows the four valid statuses. 
db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
        id  INTEGER PRIMARY KEY AUTOINCREMENT, 
        school TEXT NOT NULL,
        contact TEXT NOT NULL,
        phone   TEXT NOT NULL,
        headcount   INTEGER NOT NULL,
        date    TEXT NOT NULL,
        time    TEXT NOT NULL,
        items   TEXT NOT NULL,
        notes   TEXT NOT NULL DEFAULT '',
        status  TEXT NOT NULL DEFAULT 'new'
                CHECK (status IN ('new', 'preparing', 'ready', 'delivered')),
        assignee    TEXT NOT NULL DEFAULT '',
        createdAt INTEGER NOT NULL
    )
`);

// sample rows so the board isn't empty the first time. Delete this block when you are done testing. 
const count = db.prepare('SELECT COUNT(*) AS n FROM orders').get().n;
if (count === 0) {
    const add = db.prepare(
        'INSERT INTO orders (school, contact, phone, headcount, date, time, items, notes, status, assignee, createdAt) ' +
        'VALUES (@school, @contact, @phone, @headcount, @date, @time, @items, @notes, @status, @assignee, @createdAt)'
    );
    const samples = [
        { school: 'Lincoln Elementary', contact: 'Ms. Rivera', phone: '555-0101', headcount: 45, date: '2026-12-08', time: '11:30', items: '45 chicken tender meals', notes: 'Two nut allergies', status: 'new', assignee: '' },
        { school: 'Desert View High', contact: 'Mr. Chen', phone: '555-0102', headcount: 120, date: '2026-12-08', time: '10:45', items: '60 burritos, 60 rice bowls', notes: '', status: 'preparing', assignee: 'Sam' },
        { school: 'Palm Grove Academy', contact: 'Mr. Ortiz', phone: '555-0104', headcount: 80, date: '2026-12-03', time: '11:00', items: '80 taco plates', notes: '', status: 'delivered', assignee: 'Jordan' }
    ];
    samples.forEach(function (s) {
        s.createdAt = Date.now();
        add.run(s);
    });
}

module.exports = db;