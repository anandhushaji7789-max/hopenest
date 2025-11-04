const initSqlJs = require('sql.js');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

class DatabaseManager {
  constructor() {
    this.dbPath = process.env.DATABASE_PATH || './hopenest.db';
    this.db = null;
    this.SQL = null;
  }

  async initialize() {
    this.SQL = await initSqlJs();
    
    // Load existing database or create new one
    if (fs.existsSync(this.dbPath)) {
      const buffer = fs.readFileSync(this.dbPath);
      this.db = new this.SQL.Database(buffer);
      console.log('✅ Database loaded from file');
    } else {
      this.db = new this.SQL.Database();
      console.log('✅ New database created');
    }
    
    this.initializeTables();
    this.saveDatabase();
    console.log('✅ Database initialized successfully');
  }

  saveDatabase() {
    const data = this.db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(this.dbPath, buffer);
  }

  initializeTables() {
    // Users table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('donor', 'user', 'admin')),
        address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Donations table (for donors to list food donations)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS donations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        donor_id INTEGER NOT NULL,
        food_type TEXT NOT NULL,
        quantity TEXT NOT NULL,
        expiry_date TEXT,
        pickup_location TEXT NOT NULL,
        status TEXT DEFAULT 'available' CHECK(status IN ('available', 'claimed', 'completed')),
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (donor_id) REFERENCES users(id)
      )
    `);

    // Requests table (for users to claim donations)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        donation_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
        requested_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (donation_id) REFERENCES donations(id),
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    console.log('✅ Database tables created/verified');
  }

  // User Operations
  createUser(name, email, phone, password, role, address = '') {
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    try {
      this.db.run(
        `INSERT INTO users (name, email, phone, password, role, address) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, phone, hashedPassword, role, address]
      );
      
      const result = this.db.exec('SELECT last_insert_rowid() as id');
      const id = result[0].values[0][0];
      this.saveDatabase();
      
      return { id, name, email, phone, role, address };
    } catch (error) {
      if (error.message && error.message.includes('UNIQUE constraint failed')) {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  getUserByEmail(email) {
    const result = this.db.exec('SELECT * FROM users WHERE email = ?', [email]);
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const values = result[0].values[0];
    const user = {};
    columns.forEach((col, idx) => {
      user[col] = values[idx];
    });
    return user;
  }

  getUserById(id) {
    const result = this.db.exec('SELECT id, name, email, phone, role, address, created_at FROM users WHERE id = ?', [id]);
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const values = result[0].values[0];
    const user = {};
    columns.forEach((col, idx) => {
      user[col] = values[idx];
    });
    return user;
  }

  verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  // Donation Operations
  createDonation(donorId, foodType, quantity, expiryDate, pickupLocation, description = '') {
    this.db.run(
      `INSERT INTO donations (donor_id, food_type, quantity, expiry_date, pickup_location, description) VALUES (?, ?, ?, ?, ?, ?)`,
      [donorId, foodType, quantity, expiryDate, pickupLocation, description]
    );
    
    const result = this.db.exec('SELECT last_insert_rowid() as id');
    const id = result[0].values[0][0];
    this.saveDatabase();
    
    return { id };
  }

  getDonationsByDonor(donorId) {
    const result = this.db.exec('SELECT * FROM donations WHERE donor_id = ? ORDER BY created_at DESC', [donorId]);
    return this.resultToArray(result);
  }

  getAvailableDonations() {
    const result = this.db.exec(`
      SELECT d.*, u.name as donor_name, u.phone as donor_phone
      FROM donations d
      JOIN users u ON d.donor_id = u.id
      WHERE d.status = 'available'
      ORDER BY d.created_at DESC
    `);
    return this.resultToArray(result);
  }

  getDonationById(id) {
    const result = this.db.exec(`
      SELECT d.*, u.name as donor_name, u.phone as donor_phone, u.email as donor_email
      FROM donations d
      JOIN users u ON d.donor_id = u.id
      WHERE d.id = ?
    `, [id]);
    
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const values = result[0].values[0];
    const donation = {};
    columns.forEach((col, idx) => {
      donation[col] = values[idx];
    });
    return donation;
  }

  updateDonationStatus(id, status) {
    this.db.run('UPDATE donations SET status = ? WHERE id = ?', [status, id]);
    this.saveDatabase();
    return true;
  }

  // Request Operations
  createRequest(donationId, userId) {
    this.db.run(`INSERT INTO requests (donation_id, user_id) VALUES (?, ?)`, [donationId, userId]);
    
    const result = this.db.exec('SELECT last_insert_rowid() as id');
    const id = result[0].values[0][0];
    this.saveDatabase();
    
    return { id };
  }

  getRequestsByUser(userId) {
    const result = this.db.exec(`
      SELECT r.*, d.food_type, d.quantity, d.pickup_location, u.name as donor_name, u.phone as donor_phone
      FROM requests r
      JOIN donations d ON r.donation_id = d.id
      JOIN users u ON d.donor_id = u.id
      WHERE r.user_id = ?
      ORDER BY r.requested_at DESC
    `, [userId]);
    return this.resultToArray(result);
  }

  getRequestsByDonation(donationId) {
    const result = this.db.exec(`
      SELECT r.*, u.name as user_name, u.phone as user_phone, u.email as user_email
      FROM requests r
      JOIN users u ON r.user_id = u.id
      WHERE r.donation_id = ?
      ORDER BY r.requested_at DESC
    `, [donationId]);
    return this.resultToArray(result);
  }

  updateRequestStatus(id, status) {
    this.db.run('UPDATE requests SET status = ? WHERE id = ?', [status, id]);
    this.saveDatabase();
    return true;
  }

  // Admin Operations
  getAllUsers() {
    const result = this.db.exec('SELECT id, name, email, phone, role, address, created_at FROM users ORDER BY created_at DESC');
    return this.resultToArray(result);
  }

  getAllDonations() {
    const result = this.db.exec(`
      SELECT d.*, u.name as donor_name, u.email as donor_email
      FROM donations d
      JOIN users u ON d.donor_id = u.id
      ORDER BY d.created_at DESC
    `);
    return this.resultToArray(result);
  }

  getAllRequests() {
    const result = this.db.exec(`
      SELECT r.*, 
             d.food_type, d.pickup_location,
             donor.name as donor_name,
             requester.name as user_name
      FROM requests r
      JOIN donations d ON r.donation_id = d.id
      JOIN users donor ON d.donor_id = donor.id
      JOIN users requester ON r.user_id = requester.id
      ORDER BY r.requested_at DESC
    `);
    return this.resultToArray(result);
  }

  // Statistics
  getStats() {
    const getCount = (query) => {
      const result = this.db.exec(query);
      if (result.length === 0 || result[0].values.length === 0) return 0;
      return result[0].values[0][0];
    };

    return {
      totalUsers: getCount('SELECT COUNT(*) as count FROM users WHERE role != "admin"'),
      totalDonations: getCount('SELECT COUNT(*) as count FROM donations'),
      activeDonations: getCount('SELECT COUNT(*) as count FROM donations WHERE status = "available"'),
      completedDonations: getCount('SELECT COUNT(*) as count FROM donations WHERE status = "completed"'),
      totalRequests: getCount('SELECT COUNT(*) as count FROM requests')
    };
  }

  // Helper function to convert sql.js result to array of objects
  resultToArray(result) {
    if (result.length === 0 || result[0].values.length === 0) return [];
    
    const columns = result[0].columns;
    return result[0].values.map(row => {
      const obj = {};
      columns.forEach((col, idx) => {
        obj[col] = row[idx];
      });
      return obj;
    });
  }

  close() {
    this.saveDatabase();
    this.db.close();
  }
}

module.exports = DatabaseManager;
