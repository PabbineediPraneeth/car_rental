const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 8081;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5174', 'http://localhost:5173'],
  credentials: true
}));
app.use(bodyParser.json());

// Database setup
const db = new sqlite3.Database('./carrental.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Cars table
    db.run(`CREATE TABLE IF NOT EXISTS cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      model TEXT NOT NULL,
      brand TEXT NOT NULL,
      license_plate TEXT UNIQUE NOT NULL,
      daily_rate REAL NOT NULL,
      status TEXT DEFAULT 'available',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Bookings table
    db.run(`CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      car_id INTEGER,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      total_price REAL NOT NULL,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (car_id) REFERENCES cars (id)
    )`);

    // Insert sample data
    insertSampleData();
  });
}

function insertSampleData() {
  // Insert sample cars
  const cars = [
    ['Fortuner', 'Toyota', 'KL01AB1234', 2000, 'available'],
    ['Innova', 'Toyota', 'KL01AB1235', 1800, 'available'],
    ['Creta', 'Hyundai', 'KL01AB1236', 1500, 'booked'],
    ['XUV500', 'Mahindra', 'KL01AB1237', 1700, 'available'],
    ['Swift', 'Maruti', 'KL01AB1238', 1200, 'available']
  ];

  cars.forEach(car => {
    db.run(`INSERT OR IGNORE INTO cars (model, brand, license_plate, daily_rate, status) VALUES (?, ?, ?, ?, ?)`,
      car, (err) => {
        if (err) console.error('Error inserting car:', err);
      });
  });

  // Insert sample users
  const users = [
    ['admin', 'admin@example.com', bcrypt.hashSync('admin123', 10)],
    ['john_doe', 'john@example.com', bcrypt.hashSync('password', 10)],
    ['jane_smith', 'jane@example.com', bcrypt.hashSync('password', 10)]
  ];

  users.forEach(user => {
    db.run(`INSERT OR IGNORE INTO users (username, email, password) VALUES (?, ?, ?)`,
      user, (err) => {
        if (err) console.error('Error inserting user:', err);
      });
  });

  // Insert sample bookings
  const bookings = [
    [1, 1, '2025-01-01', '2025-01-05', 8000, 'completed'],
    [2, 2, '2025-01-02', '2025-01-07', 9000, 'active'],
    [1, 3, '2024-12-15', '2024-12-20', 7500, 'completed']
  ];

  bookings.forEach(booking => {
    db.run(`INSERT OR IGNORE INTO bookings (user_id, car_id, start_date, end_date, total_price, status) VALUES (?, ?, ?, ?, ?, ?)`,
      booking, (err) => {
        if (err) console.error('Error inserting booking:', err);
      });
  });
}

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// Routes

// Signup
app.post('/auth/signup', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(`INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
      [username, email, hashedPassword],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Username or email already exists' });
          }
          return res.status(500).json({ error: 'Database error' });
        }

        const token = jwt.sign({ id: this.lastID, username }, JWT_SECRET);
        res.status(201).json({ message: 'User created successfully', token });
      });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  db.get(`SELECT * FROM users WHERE username = ?`, [username], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
    res.json(token);
  });
});

// Dashboard stats
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  const queries = {
    availableCars: `SELECT COUNT(*) as count FROM cars WHERE status = 'available'`,
    activeBookings: `SELECT COUNT(*) as count FROM bookings WHERE status = 'active'`,
    registeredUsers: `SELECT COUNT(*) as count FROM users`,
    revenue: `SELECT COALESCE(SUM(total_price), 0) as total FROM bookings WHERE status = 'completed'`
  };

  const stats = {};
  let completed = 0;
  const total = Object.keys(queries).length;

  Object.entries(queries).forEach(([key, query]) => {
    db.get(query, (err, row) => {
      if (err) {
        console.error(`Error getting ${key}:`, err);
        stats[key] = 0;
      } else {
        stats[key] = row.count || row.total || 0;
      }

      completed++;
      if (completed === total) {
        res.json(stats);
      }
    });
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Car Rental Backend Server running on port ${PORT}`);
  console.log(`📊 Dashboard API: http://localhost:${PORT}/api/dashboard/stats`);
  console.log(`🔐 Auth API: http://localhost:${PORT}/auth/login`);
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});