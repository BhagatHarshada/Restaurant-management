const path = require('path');
const fs = require('fs');

// Try to use better-sqlite3 if available; otherwise fall back to a JSON file store.
let createBooking, listBookings, createContact, listContacts, createFeedback, listFeedback;

try {
  const Database = require('better-sqlite3');
  const DB_PATH = path.join(__dirname, 'bookings.db');
  const db = new Database(DB_PATH);

  // Initialize tables
  db.prepare(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      roomType TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      checkin TEXT NOT NULL,
      checkout TEXT NOT NULL,
      guests TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'new',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guestName TEXT NOT NULL,
      email TEXT NOT NULL,
      roomType TEXT,
      rating INTEGER CHECK(rating >= 1 AND rating <= 5),
      feedbackText TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  createBooking = (booking) => {
    const stmt = db.prepare(`INSERT INTO bookings (roomType, name, email, checkin, checkout, guests) VALUES (?, ?, ?, ?, ?, ?)`);
    const info = stmt.run(booking.roomType, booking.name, booking.email, booking.checkin, booking.checkout, booking.guests);
    return info.lastInsertRowid;
  };

  listBookings = () => db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();

  createContact = (contact) => {
    const stmt = db.prepare(`INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)`);
    const info = stmt.run(contact.name, contact.email, contact.phone, contact.subject, contact.message);
    return info.lastInsertRowid;
  };
  listContacts = () => db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();

  createFeedback = (feedback) => {
    const stmt = db.prepare(`INSERT INTO feedback (guestName, email, roomType, rating, feedbackText) VALUES (?, ?, ?, ?, ?)`);
    const info = stmt.run(feedback.guestName, feedback.email, feedback.roomType, feedback.rating, feedback.feedbackText);
    return info.lastInsertRowid;
  };

  listFeedback = () => db.prepare('SELECT * FROM feedback ORDER BY created_at DESC').all();

  console.log('Using better-sqlite3 for bookings storage.');

} catch (err) {
  // fallback to JSON file store
  const JSON_PATH = path.join(__dirname, 'bookings.json');
  console.warn('better-sqlite3 not available, falling back to JSON store. To use SQLite, install better-sqlite3 or add build tools.');

  // ensure file exists
  if (!fs.existsSync(JSON_PATH)) fs.writeFileSync(JSON_PATH, JSON.stringify({ lastId: 0, bookings: [] }, null, 2));

  const read = () => JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
  const write = (data) => fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2));

  createBooking = (booking) => {
    const db = read();
    const id = (db.lastId || 0) + 1;
    const entry = {
      id,
      roomType: booking.roomType,
      name: booking.name,
      email: booking.email,
      checkin: booking.checkin,
      checkout: booking.checkout,
      guests: booking.guests,
      created_at: new Date().toISOString()
    };
    db.bookings.unshift(entry);
    db.lastId = id;
    write(db);
    return id;
  };

  listBookings = () => {
    const db = read();
    return db.bookings;
  };

  createContact = (contact) => {
    const db = read();
    const id = (db.lastContactId || 0) + 1;
    const entry = {
      id,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      subject: contact.subject,
      message: contact.message,
      status: 'new',
      created_at: new Date().toISOString()
    };
    db.contacts = db.contacts || [];
    db.contacts.unshift(entry);
    db.lastContactId = id;
    write(db);
    return id;
  };

  listContacts = () => {
    const db = read();
    return db.contacts || [];
  };

  createFeedback = (feedback) => {
    const db = read();
    const id = (db.lastFeedbackId || 0) + 1;
    const entry = {
      id,
      guestName: feedback.guestName,
      email: feedback.email,
      roomType: feedback.roomType,
      rating: feedback.rating,
      feedbackText: feedback.feedbackText,
      created_at: new Date().toISOString()
    };
    db.feedback = db.feedback || [];
    db.feedback.unshift(entry);
    db.lastFeedbackId = id;
    write(db);
    return id;
  };

  listFeedback = () => {
    const db = read();
    return db.feedback || [];
  };
}

module.exports = { createBooking, listBookings, createContact, listContacts, createFeedback, listFeedback };
