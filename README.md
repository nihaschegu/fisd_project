# HomeStay & Tourism Platform

A comprehensive React-based platform that connects travelers with homestay options and provides information about nearby tourist attractions.

## Features

### For Admin
- Manage platform content and user interactions
- Monitor homestay listings and bookings
- View user accounts and platform statistics
- Manage reviews and ratings

### For Homestay Hosts
- List and manage homestays
- Accept/reject bookings
- Interact with guests through messages
- Track analytics and bookings
- Manage availability

### For Tourists
- Search and filter homestays
- Book homestays with flexible dates
- Explore local attractions
- Save favorite properties
- Manage bookings

### For Local Guides
- List and manage local attractions
- Create and manage guided tours
- Provide insights and recommendations
- Manage tour bookings

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js
│   ├── Sidebar.js
│   ├── Footer.js
│   ├── Layout.js
│   ├── Login.js
│   ├── Register.js
│   ├── ProtectedRoute.js
│   ├── AdminDashboard.js
│   ├── AdminUsers.js
│   ├── AdminHomestays.js
│   ├── AdminBookings.js
│   ├── HostDashboard.js
│   ├── HostHomestays.js
│   ├── HostBookings.js
│   ├── HostMessages.js
│   ├── TouristDashboard.js
│   ├── TouristBookings.js
│   ├── HomestaySearch.js
│   ├── HomestayDetail.js
│   ├── AttractionExplorer.js
│   ├── GuideDashboard.js
│   ├── GuideAttractions.js
│   └── GuideTours.js
├── context/             # State management
│   ├── UserContext.js
│   └── DataContext.js
├── hooks/               # Custom hooks
│   ├── useAuth.js
│   └── useData.js
├── services/            # API and external services
│   └── api.js
├── styles/              # CSS stylesheets
│   ├── Global.css
│   ├── Header.css
│   ├── Sidebar.css
│   ├── Footer.css
│   ├── Layout.css
│   ├── Auth.css
│   ├── Admin.css
│   ├── HostDashboard.css
│   ├── HostHomestays.css
│   ├── HostBookings.css
│   ├── HostMessages.css
│   ├── TouristDashboard.css
│   ├── TouristBookings.css
│   ├── HomestaySearch.css
│   ├── HomestayDetail.css
│   ├── AttractionExplorer.css
│   ├── GuideDashboard.css
│   ├── GuideAttractions.css
│   └── GuideTours.css
├── utils/               # Utility functions
│   └── helpers.js
├── App.js               # Main app component
└── index.js             # Entry point
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Running

1. Navigate to the project directory:
```bash
cd "fsid project"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will automatically open at [http://localhost:3000](http://localhost:3000)

## Demo Credentials

The app comes pre-loaded with demo accounts for testing:

- **Admin**: `admin@test.com` / `password123`
- **Host**: `host@test.com` / `password123`
- **Tourist**: `tourist@test.com` / `password123`
- **Local Guide**: `guide@test.com` / `password123`

## Core Technologies

- **React** - UI library
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS** - Styling

## State Management

The application uses React Context API for state management:

### UserContext
- Manages user authentication
- Stores user information
- Handles login/logout operations

### DataContext
- Manages all application data (homestays, bookings, attractions, users, tours)
- Uses localStorage for persistence
- Provides CRUD operations for all data types

## Routing

Routes are protected based on user roles:
- Public routes: Login, Register, Home
- Tourist routes: Protected, require 'tourist' role
- Host routes: Protected, require 'homestay-host' role
- Admin routes: Protected, require 'admin' role
- Guide routes: Protected, require 'local-guide' role

## Data Persistence

Currently, the app uses browser localStorage for data persistence. To connect to a backend:

1. Update the API endpoints in `src/services/api.js`
2. Replace localStorage calls with actual API calls in context files
3. Configure environment variables for API URL

## Features in Detail

### Homestay Search
- Filter by location, price range, and bedroom count
- View detailed information
- Book with date selection
- Calculate total price

### Booking Management
- Create, view, and cancel bookings
- Track booking status (Pending, Confirmed, Completed, Cancelled)
- View booking history

### Attraction Discovery
- Browse local attractions
- Filter by category and location
- View details and entry information
- Connect with local guides

### Host Management
- List new homestays
- Manage existing listings
- Track and respond to bookings
- View analytics

## Styling

The application uses a modern gradient color scheme:
- Primary: `#667eea` to `#764ba2` (purple gradient)
- Accent: `#f5576c` (pink)
- Success: `#2ecc71` (green)
- Warning: `#f39c12` (orange)
- Error: `#e74c3c` (red)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Payment gateway integration
- Real-time notifications
- User reviews and ratings system
- Image upload for listings
- Advanced analytics dashboard
- Search suggestions
- Favorites/wishlist system
- Chat system for real-time messaging

## License

This project is open source and available under the MIT License.

## Support

For support or inquiries, please contact info@homestayapp.com
