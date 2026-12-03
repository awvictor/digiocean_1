const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();

app.use(express.json()); 

// Serve all static files (like index.html) out of the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Configure the MySQL database connection
const pool = mysql.createPool({
    host: '0.0.0.0',
    user: 'root',          // Replace with your MySQL username
    password: 'password',  // Replace with your MySQL password
    database: 'test_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// POST endpoint to add a name
app.post('/add-name', (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const sql = 'INSERT INTO users (name) VALUES (?)';
    
    pool.query(sql, [name], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database insertion failed' });
        }
        res.status(201).json({ 
            message: 'Name added successfully!', 
            id: results.insertId 
        });
    });
});

// Start the server
const PORT = 8080;
app.listen(PORT,"0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
