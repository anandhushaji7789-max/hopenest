require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const DatabaseManager = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'hopenest_secret_key';

// Initialize database
const db = new DatabaseManager();
let isDbReady = false;

// Middleware
app.use(cors());
app.use(express.json());

// Database ready middleware
app.use((req, res, next) => {
  if (!isDbReady && !req.path.includes('/health')) {
    return res.status(503).json({ error: 'Database is initializing, please wait...' });
  }
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Authentication middlewares
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Role-based authorization middleware
const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    next();
  };
};

// ============= AUTH ROUTES =============

// Signup
app.post('/api/auth/signup', (req, res) => {
  try {
    const { name, email, phone, password, role, address } = req.body;

    // Validation
    if (!name || !email || !phone || !password || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!['donor', 'user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Create user
    const user = db.createUser(name, email, phone, password, role, address || '');

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    if (error.message === 'Email already exists') {
      return res.status(409).json({ error: error.message });
    }
    res.status(500).json({ error: 'Server error during signup' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user
    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Verify password
    if (!db.verifyPassword(password, user.password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Get current user profile
app.get('/api/auth/me', authenticateToken, (req, res) => {
  try {
    const user = db.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============= DONATION ROUTES =============

// Create donation (Donor only)
app.post('/api/donations', authenticateToken, authorizeRole('donor'), (req, res) => {
  try {
    const { foodType, quantity, expiryDate, pickupLocation, description } = req.body;

    if (!foodType || !quantity || !pickupLocation) {
      return res.status(400).json({ error: 'Food type, quantity, and pickup location are required' });
    }

    const donation = db.createDonation(
      req.user.id,
      foodType,
      quantity,
      expiryDate || null,
      pickupLocation,
      description || ''
    );

    res.status(201).json({
      message: 'Donation created successfully',
      donation
    });
  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({ error: 'Server error creating donation' });
  }
});

// Get donor's own donations
app.get('/api/donations/my', authenticateToken, authorizeRole('donor'), (req, res) => {
  try {
    const donations = db.getDonationsByDonor(req.user.id);
    res.json({ donations });
  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all available donations (for users)
app.get('/api/donations/available', authenticateToken, authorizeRole('user'), (req, res) => {
  try {
    const donations = db.getAvailableDonations();
    res.json({ donations });
  } catch (error) {
    console.error('Get available donations error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific donation details
app.get('/api/donations/:id', authenticateToken, (req, res) => {
  try {
    const donation = db.getDonationById(req.params.id);
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }
    res.json({ donation });
  } catch (error) {
    console.error('Get donation error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update donation status (Donor only)
app.patch('/api/donations/:id/status', authenticateToken, authorizeRole('donor'), (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['available', 'claimed', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const donation = db.getDonationById(req.params.id);
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    if (donation.donor_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this donation' });
    }

    db.updateDonationStatus(req.params.id, status);
    res.json({ message: 'Donation status updated successfully' });
  } catch (error) {
    console.error('Update donation status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============= REQUEST ROUTES =============

// Create request (User claims a donation)
app.post('/api/requests', authenticateToken, authorizeRole('user'), (req, res) => {
  try {
    const { donationId } = req.body;

    if (!donationId) {
      return res.status(400).json({ error: 'Donation ID is required' });
    }

    const donation = db.getDonationById(donationId);
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    if (donation.status !== 'available') {
      return res.status(400).json({ error: 'Donation is no longer available' });
    }

    const request = db.createRequest(donationId, req.user.id);
    
    // Update donation status to claimed
    db.updateDonationStatus(donationId, 'claimed');

    res.status(201).json({
      message: 'Request created successfully',
      request
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ error: 'Server error creating request' });
  }
});

// Get user's own requests
app.get('/api/requests/my', authenticateToken, authorizeRole('user'), (req, res) => {
  try {
    const requests = db.getRequestsByUser(req.user.id);
    res.json({ requests });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get requests for a specific donation (Donor only)
app.get('/api/donations/:id/requests', authenticateToken, authorizeRole('donor'), (req, res) => {
  try {
    const donation = db.getDonationById(req.params.id);
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    if (donation.donor_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const requests = db.getRequestsByDonation(req.params.id);
    res.json({ requests });
  } catch (error) {
    console.error('Get donation requests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============= ADMIN ROUTES =============

// Get all users (Admin only)
app.get('/api/admin/users', authenticateToken, authorizeRole('admin'), (req, res) => {
  try {
    const users = db.getAllUsers();
    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all donations (Admin only)
app.get('/api/admin/donations', authenticateToken, authorizeRole('admin'), (req, res) => {
  try {
    const donations = db.getAllDonations();
    res.json({ donations });
  } catch (error) {
    console.error('Get all donations error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all requests (Admin only)
app.get('/api/admin/requests', authenticateToken, authorizeRole('admin'), (req, res) => {
  try {
    const requests = db.getAllRequests();
    res.json({ requests });
  } catch (error) {
    console.error('Get all requests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get statistics (Admin only)
app.get('/api/admin/stats', authenticateToken, authorizeRole('admin'), (req, res) => {
  try {
    const stats = db.getStats();
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============= HEALTH CHECK =============

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Hopenest API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Hopenest API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        signup: 'POST /api/auth/signup',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/me'
      },
      donations: {
        create: 'POST /api/donations',
        myDonations: 'GET /api/donations/my',
        available: 'GET /api/donations/available',
        details: 'GET /api/donations/:id'
      },
      requests: {
        create: 'POST /api/requests',
        myRequests: 'GET /api/requests/my'
      },
      admin: {
        users: 'GET /api/admin/users',
        donations: 'GET /api/admin/donations',
        requests: 'GET /api/admin/requests',
        stats: 'GET /api/admin/stats'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
async function startServer() {
  try {
    // Initialize database first
    await db.initialize();
    isDbReady = true;
    
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════════╗
║                                                ║
║   🌟 HOPENEST API SERVER                      ║
║                                                ║
║   ✅ Server running on port ${PORT}              ║
║   ✅ Database initialized                      ║
║   ✅ CORS enabled                              ║
║                                                ║
║   📡 API URL: http://localhost:${PORT}           ║
║   📚 Docs: http://localhost:${PORT}/              ║
║                                                ║
╚════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down gracefully...');
  db.close();
  process.exit(0);
});
