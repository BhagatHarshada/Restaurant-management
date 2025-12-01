# 🚀 Quick Start Guide

## Installation & Running

### Step 1: Install Dependencies
```powershell
cd "c:\Users\userp\Downloads\intership project (2)\RESORT"
npm install
```

### Step 2: Start the Server
```powershell
npm start
```

You should see:
```
Server running on http://localhost:3000
```

### Step 3: Open in Browser
- Home: http://localhost:3000
- Bookings: http://localhost:3000/rooms.html
- Contact: http://localhost:3000/contact.html
- Feedback: http://localhost:3000/feedback.html
- Admin Dashboard: http://localhost:3000/admin.html

---

## Features Overview

### 🏨 **Home Page**
Main landing page with resort information, services, testimonials, and gallery.

### 📅 **Room Bookings**
- Browse available rooms
- Click "Book Now" button
- Fill in guest details, check-in/out dates
- System stores booking automatically

### 📧 **Contact Us**
- Send inquiries and messages
- Fields: Name, Email, Phone, Subject, Message
- All messages stored in database
- Can be viewed in Admin Dashboard

### ⭐ **Guest Feedback**
- Submit your experience rating (1-5 stars)
- Select room type (optional)
- Write detailed feedback
- Average ratings calculated in Admin Dashboard

### 🔧 **Admin Dashboard**
- **Bookings Tab**: View all guest bookings
- **Contacts Tab**: View all contact messages with status
- **Feedback Tab**: View all feedback with ratings and statistics

---

## Important API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/bookings | Create room booking |
| GET | /api/bookings | Get all bookings |
| POST | /api/contact | Submit contact form |
| GET | /api/contact | Get all contacts |
| POST | /api/feedback | Submit feedback |
| GET | /api/feedback | Get all feedback |

---

## Data Storage

The system automatically stores data in:
- **SQLite**: `bookings.db` (preferred)
- **JSON**: `bookings.json` (fallback if SQLite unavailable)

Both are automatically managed by the application.

---

## Validation

### Contact Form
- All fields except phone are required
- Email must be valid format
- Message must be at least 10 characters

### Feedback Form
- Rating must be selected (1-5)
- Feedback text must be at least 10 characters
- Email must be valid format

### Booking Form
- All fields required
- Check-out date must be after check-in
- Email must be valid format

---

## Troubleshooting

### Issue: Port 3000 already in use
**Solution**: Change port in server.js or kill the process using port 3000

### Issue: npm install fails
**Solution**: 
```powershell
npm cache clean --force
npm install
```

### Issue: SQLite not available
**Solution**: The system automatically falls back to JSON storage

### Issue: Database file not found
**Solution**: Restart the server - it will be created automatically

---

## File Structure

```
RESORT/
├── index.html (Home)
├── rooms.html (Bookings)
├── amenities.html (Amenities)
├── events.html (Events)
├── contact.html (Contact Form)
├── feedback.html (Feedback)
├── admin.html (Admin Dashboard)
├── server.js (Backend API)
├── db.js (Database)
├── bookings.json (Data Fallback)
├── package.json (Dependencies)
├── README.md (Documentation)
├── IMPROVEMENTS.md (What's New)
├── VERIFICATION.md (Checklist)
├── QUICKSTART.md (This File)
├── css/
│   └── style.css (Styling)
├── js/
│   └── main.js (Frontend Logic)
└── images/ (Images)
```

---

## Next Steps

1. ✅ Start the server
2. ✅ Test all pages
3. ✅ Submit test booking
4. ✅ Submit test contact message
5. ✅ Submit test feedback
6. ✅ Check Admin Dashboard

---

## Features Added in This Update

✨ **New**
- Contact form page
- Admin dashboard with multi-tab interface
- Enhanced feedback form
- Contact and feedback storage

🔧 **Enhanced**
- Better form validation
- Professional styling
- Responsive design
- Error handling
- Database schema

📊 **Admin Dashboard**
- View all bookings
- View all contacts
- View all feedback
- Real-time statistics
- Average rating calculation

---

## Support & Documentation

- 📖 Full documentation: `README.md`
- 📋 What's new: `IMPROVEMENTS.md`
- ✓ Verification: `VERIFICATION.md`
- 🚀 Quick start: `QUICKSTART.md` (this file)

---

## Security Notes

⚠️ For production deployment:
- Add authentication to admin panel
- Implement HTTPS
- Add rate limiting
- Use environment variables
- Move to managed database
- Add CORS restrictions
- Implement input sanitization

See `README.md` for more details.

