
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test API route
app.get('/', (req, res) => {
  res.json({
    message: 'Sibinandhan Rajkumar Portfolio API is running!',
    status: 'success'
  });
});

// Test database connection
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');

    res.json({
      message: 'Database connected successfully!',
      databaseTime: result.rows[0].now
    });
  } catch (error) {
    console.error('Database connection error:', error.message);

    res.status(500).json({
      message: 'Database connection failed.'
    });
  }
});


// Get all projects from PostgreSQL
app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM projects ORDER BY id ASC'
    );

    res.json({
      status: 'success',
      count: result.rows.length,
      projects: result.rows
    });
  } catch (error) {
    console.error('Error fetching projects:', error.message);

    res.status(500).json({
      status: 'error',
      message: 'Unable to fetch projects.'
    });
  }
});


// Save contact form messages to PostgreSQL
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Please fill in all fields.'
      });
    }

    // Insert message into database
    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, message, created_at`,
      [name.trim(), email.trim(), message.trim()]
    );

    res.status(201).json({
      status: 'success',
      message: 'Your message has been received!',
      contact: result.rows[0]
    });

  } catch (error) {
    console.error('Contact form error:', error.message);

    res.status(500).json({
      status: 'error',
      message: 'Unable to save your message.'
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
