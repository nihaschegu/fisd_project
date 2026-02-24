import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { UserProvider } from './context/UserContext';
import { DataProvider } from './context/DataContext';
import './styles/Global.css';

// Initialize with demo data
const initializeDemoData = () => {
  const users = localStorage.getItem('users');
  if (!users) {
    const demoUsers = [
      {
        id: 1,
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'password123',
        role: 'admin',
        phone: '+1-800-000-0001',
        verified: true,
        createdAt: new Date(),
      },
      {
        id: 2,
        name: 'John Host',
        email: 'host@test.com',
        password: 'password123',
        role: 'homestay-host',
        phone: '+1-800-000-0002',
        verified: true,
        createdAt: new Date(),
      },
      {
        id: 3,
        name: 'Jane Tourist',
        email: 'tourist@test.com',
        password: 'password123',
        role: 'tourist',
        phone: '+1-800-000-0003',
        verified: true,
        createdAt: new Date(),
      },
      {
        id: 4,
        name: 'Local Guide',
        email: 'guide@test.com',
        password: 'password123',
        role: 'local-guide',
        phone: '+1-800-000-0004',
        verified: true,
        createdAt: new Date(),
      },
    ];
    localStorage.setItem('users', JSON.stringify(demoUsers));
  }

  const homestays = localStorage.getItem('homestays');
  if (!homestays) {
    const demoHomestays = [
      {
        id: 1,
        title: 'Cozy Apartment in Paris',
        description: 'Beautiful 2-bedroom apartment in the heart of Paris with a stunning view of the city.',
        location: 'Paris, France',
        pricePerNight: 120,
        bedrooms: 2,
        bathrooms: 1,
        amenities: 'WiFi, Kitchen, AC, Washing Machine',
        hostId: 2,
        hostName: 'John Host',
        status: 'active',
        rating: 4.8,
        reviews: [],
        createdAt: new Date(),
      },
      {
        id: 2,
        title: 'Beach Villa in Bali',
        description: 'Luxury villa with private pool overlooking the beautiful beaches of Bali.',
        location: 'Bali, Indonesia',
        pricePerNight: 200,
        bedrooms: 3,
        bathrooms: 2,
        amenities: 'Pool, Kitchen, WiFi, AC, Beach Access',
        hostId: 2,
        hostName: 'John Host',
        status: 'active',
        rating: 4.9,
        reviews: [],
        createdAt: new Date(),
      },
      {
        id: 3,
        title: 'Tokyo Modern Apartment',
        description: 'Spacious modern apartment in Shibuya with easy access to public transportation.',
        location: 'Tokyo, Japan',
        pricePerNight: 150,
        bedrooms: 2,
        bathrooms: 1,
        amenities: 'WiFi, Kitchen, Washer, AC',
        hostId: 2,
        hostName: 'John Host',
        status: 'active',
        rating: 4.7,
        reviews: [],
        createdAt: new Date(),
      },
    ];
    localStorage.setItem('homestays', JSON.stringify(demoHomestays));
  }

  const attractions = localStorage.getItem('attractions');
  if (!attractions) {
    const demoAttractions = [
      {
        id: 1,
        name: 'Eiffel Tower',
        description: 'Iconic iron lattice tower in Paris, offering panoramic views of the city.',
        location: 'Paris, France',
        category: 'Monument',
        entryFee: 25,
        hours: '9:00 AM - 12:45 AM',
        guideId: 4,
        guideName: 'Local Guide',
        createdAt: new Date(),
      },
      {
        id: 2,
        name: 'Mount Fuji',
        description: 'Japan\'s highest mountain, famous for its snow-capped peak and spiritual significance.',
        location: 'Tokyo, Japan',
        category: 'Nature',
        entryFee: 0,
        hours: 'Open 24/7',
        guideId: 4,
        guideName: 'Local Guide',
        createdAt: new Date(),
      },
      {
        id: 3,
        name: 'Bali Temples',
        description: 'Ancient temples with intricate architecture and spiritual significance.',
        location: 'Bali, Indonesia',
        category: 'Monument',
        entryFee: 30,
        hours: '6:00 AM - 6:00 PM',
        guideId: 4,
        guideName: 'Local Guide',
        createdAt: new Date(),
      },
    ];
    localStorage.setItem('attractions', JSON.stringify(demoAttractions));
  }
};

initializeDemoData();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <UserProvider>
      <DataProvider>
        <App />
      </DataProvider>
    </UserProvider>
  </React.StrictMode>
);
