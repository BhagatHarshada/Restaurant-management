const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const { createBooking, listBookings, createContact, listContacts, createFeedback, listFeedback } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Validation helpers
const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
const validatePhone = (phone) => /^[0-9\-\+\s\(\)]{7,}$/.test(phone);

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// API to create a booking
app.post('/api/bookings', (req, res) => {
  try {
    const { roomType, name, email, checkin, checkout, guests } = req.body;
    const errors = {};
    if (!roomType || !roomType.trim()) errors.roomType = 'Room type is required.';
    if (!name || !name.trim()) errors.name = 'Full name is required.';
    if (!email || !email.trim()) errors.email = 'Email is required.';
    else if (!validateEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!checkin) errors.checkin = 'Check-in date is required.';
    if (!checkout) errors.checkout = 'Check-out date is required.';
    if (checkin && checkout && new Date(checkout) <= new Date(checkin)) errors.checkout = 'Check-out must be after check-in.';

    if (Object.keys(errors).length) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const id = createBooking({ roomType, name, email, checkin, checkout, guests });
    res.json({ success: true, id });
  } catch (err) {
    console.error('Error creating booking', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin: list bookings (simple, no auth) - for demo only
app.get('/api/bookings', (req, res) => {
  try {
    const rows = listBookings();
    res.json({ success: true, bookings: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const errors = {};
    
    if (!name || !name.trim()) errors.name = 'Full name is required.';
    if (!email || !email.trim()) errors.email = 'Email is required.';
    else if (!validateEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!subject || !subject.trim()) errors.subject = 'Subject is required.';
    if (!message || !message.trim()) errors.message = 'Message is required.';
    if (message && message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
    if (phone && !validatePhone(phone)) errors.phone = 'Please enter a valid phone number.';

    if (Object.keys(errors).length) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const id = createContact({ name, email, phone: phone || '', subject, message });
    res.json({ success: true, id, message: 'Thank you for contacting us. We will get back to you soon!' });
  } catch (err) {
    console.error('Error creating contact', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all contacts (admin endpoint)
app.get('/api/contact', (req, res) => {
  try {
    const contacts = listContacts();
    res.json({ success: true, contacts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Feedback submission
app.post('/api/feedback', (req, res) => {
  try {
    const { guestName, email, roomType, rating, feedbackText } = req.body;
    const errors = {};
    
    if (!guestName || !guestName.trim()) errors.guestName = 'Guest name is required.';
    if (!email || !email.trim()) errors.email = 'Email is required.';
    else if (!validateEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!rating || rating < 1 || rating > 5) errors.rating = 'Please select a rating between 1 and 5.';
    if (!feedbackText || feedbackText.trim().length < 10) errors.feedbackText = 'Feedback must be at least 10 characters.';

    if (Object.keys(errors).length) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const id = createFeedback({ guestName, email, roomType: roomType || '', rating, feedbackText });
    res.json({ success: true, id, message: 'Thank you for your feedback! We appreciate your input.' });
  } catch (err) {
    console.error('Error creating feedback', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all feedback (admin endpoint)
app.get('/api/feedback', (req, res) => {
  try {
    const feedback = listFeedback();
    res.json({ success: true, feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
