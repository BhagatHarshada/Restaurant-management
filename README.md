# Paradise Resort - Full Stack

A complete resort management system with frontend, backend, database, and admin panel. This Node.js + Express server includes SQLite/JSON persistence for bookings, contact messages, and guest feedback.

## Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Usage](#usage)

## Features

✅ **Booking System** - Guest room booking with validation
✅ **Contact Form** - Capture inquiries and messages
✅ **Feedback System** - Guest ratings and reviews
✅ **Admin Dashboard** - View all bookings, contacts, and feedback
✅ **Form Validation** - Client-side and server-side validation
✅ **Responsive Design** - Mobile-friendly interface
✅ **Error Handling** - Comprehensive error messages
✅ **Data Persistence** - SQLite database (or JSON fallback)

## Prerequisites

- Node.js (14+ recommended)
- npm (comes with Node.js)

## Setup

### 1. Install Dependencies

```powershell
cd "c:\Users\userp\Downloads\intership project (2)\RESORT"
npm install
```

### 2. Start the Server

```powershell
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on **http://localhost:3000**

## API Endpoints

### Bookings

**POST /api/bookings** - Create a new booking
```json
{
  "roomType": "Ocean View Suite",
  "name": "John Doe",
  "email": "john@example.com",
  "checkin": "2025-12-15",
  "checkout": "2025-12-18",
  "guests": "2"
}
```
Response: `{ "success": true, "id": 1 }`

**GET /api/bookings** - Get all bookings
Response: `{ "success": true, "bookings": [...] }`

### Contact Form

**POST /api/contact** - Submit a contact form
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 98765 XXXXX",
  "subject": "Inquiry about events",
  "message": "I would like to inquire about hosting an event at your resort."
}
```
Response: `{ "success": true, "id": 1, "message": "Thank you for contacting us..." }`

**GET /api/contact** - Get all contact submissions (Admin)
Response: `{ "success": true, "contacts": [...] }`

### Feedback

**POST /api/feedback** - Submit feedback
```json
{
  "guestName": "Alice Brown",
  "email": "alice@example.com",
  "roomType": "Deluxe Garden Room",
  "rating": 5,
  "feedbackText": "Excellent experience! Beautiful views and wonderful staff."
}
```
Response: `{ "success": true, "id": 1, "message": "Thank you for your feedback..." }`

**GET /api/feedback** - Get all feedback (Admin)
Response: `{ "success": true, "feedback": [...] }`

## Project Structure

```
RESORT/
├── index.html              # Home page
├── rooms.html              # Room booking page
├── amenities.html          # Amenities page
├── events.html             # Events page
├── contact.html            # Contact form page ✨ NEW
├── feedback.html           # Feedback form page (Enhanced)
├── admin.html              # Admin dashboard ✨ NEW
├── server.js               # Express server (Enhanced)
├── db.js                   # Database layer (Enhanced)
├── package.json            # Dependencies
├── bookings.json           # Data file (fallback)
├── css/
│   └── style.css           # Styling (Enhanced)
├── js/
│   ├── main.js             # Frontend logic
│   └── admin.js            # Admin panel logic (Optional)
└── images/                 # Images folder
```

## Usage

### 1. **Home Page** (`index.html`)
- Overview of Paradise Resort
- Links to booking, amenities, events, feedback, and contact pages

### 2. **Room Booking** (`rooms.html`)
- Browse available rooms
- Click "Book Now" to open booking modal
- Enter guest details and dates
- Submit booking (stored in database)

### 3. **Contact Us** (`contact.html`)
- Send inquiries and messages
- Full form validation
- Confirmation message on success

### 4. **Guest Feedback** (`feedback.html`)
- Submit ratings (1-5 stars)
- Write detailed feedback
- Optional room type selection

### 5. **Admin Dashboard** (`admin.html`)
- View all bookings with dates and guest info
- Monitor contact messages with status tracking
- Review guest feedback with ratings and statistics
- Real-time statistics (total count, average ratings, etc.)

## Form Validation

### Server-side Validation
- Email format validation
- Phone number validation (7+ digits)
- Required field checking
- Message length validation (minimum 10 characters)
- Date validation (checkout after check-in)

### Client-side Validation
- Real-time field error display
- HTML5 input type validation
- Focus management on errors
- User-friendly error messages

## Data Storage

### SQLite (Preferred)
- Automatic table creation
- Persistent data storage
- Organized schema with timestamps

### JSON Fallback
- Used when SQLite is not available
- Stores data in `bookings.json`
- Automatic file creation

## Styling

- **Color Scheme**: Teal (#0a9396) and ocean blue (#005f73)
- **Font**: Poppins (Google Fonts)
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions and hover effects

## Example Requests (PowerShell)

**Create Booking:**
```powershell
$body = @{
  roomType = 'Ocean View Suite'
  name = 'John Doe'
  email = 'john@example.com'
  checkin = '2025-12-15'
  checkout = '2025-12-18'
  guests = '2'
} | ConvertTo-Json

curl -Method POST -Uri http://localhost:3000/api/bookings `
  -Body $body -ContentType 'application/json'
```

**Submit Contact:**
```powershell
$body = @{
  name = 'Jane Smith'
  email = 'jane@example.com'
  subject = 'Inquiry'
  message = 'I would like to inquire about your resort.'
} | ConvertTo-Json

curl -Method POST -Uri http://localhost:3000/api/contact `
  -Body $body -ContentType 'application/json'
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Security Notes

⚠️ **For Production Use:**
- Add authentication to admin panel
- Implement HTTPS
- Add rate limiting
- Use environment variables for configuration
- Implement CORS restrictions
- Add input sanitization
- Move to managed database (PostgreSQL, MongoDB)

## Future Enhancements

- Email notifications
- Payment integration
- Guest login system
- Room availability calendar
- SMS notifications
- Analytics dashboard
- Multi-language support

## License

This project is open for educational purposes.
