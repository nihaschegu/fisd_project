import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [homestays, setHomestays] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from localStorage
    const storedHomestays = localStorage.getItem('homestays');
    const storedAttractions = localStorage.getItem('attractions');
    const storedBookings = localStorage.getItem('bookings');
    const storedUsers = localStorage.getItem('users');
    const storedTours = localStorage.getItem('tours');

    if (storedHomestays) setHomestays(JSON.parse(storedHomestays));
    if (storedAttractions) setAttractions(JSON.parse(storedAttractions));
    if (storedBookings) setBookings(JSON.parse(storedBookings));
    if (storedUsers) setUsers(JSON.parse(storedUsers));
    if (storedTours) setTours(JSON.parse(storedTours));
    
    setLoading(false);
  }, []);

  // Homestay functions
  const addHomestay = (homestay) => {
    const newHomestay = {
      id: Date.now(),
      createdAt: new Date(),
      ...homestay,
    };
    const updatedHomestays = [...homestays, newHomestay];
    setHomestays(updatedHomestays);
    localStorage.setItem('homestays', JSON.stringify(updatedHomestays));
    return newHomestay;
  };

  const updateHomestay = (id, updatedData) => {
    const updatedHomestays = homestays.map(h =>
      h.id === id ? { ...h, ...updatedData } : h
    );
    setHomestays(updatedHomestays);
    localStorage.setItem('homestays', JSON.stringify(updatedHomestays));
  };

  const deleteHomestay = (id) => {
    const updatedHomestays = homestays.filter(h => h.id !== id);
    setHomestays(updatedHomestays);
    localStorage.setItem('homestays', JSON.stringify(updatedHomestays));
  };

  // Attraction functions
  const addAttraction = (attraction) => {
    const newAttraction = {
      id: Date.now(),
      createdAt: new Date(),
      ...attraction,
    };
    const updatedAttractions = [...attractions, newAttraction];
    setAttractions(updatedAttractions);
    localStorage.setItem('attractions', JSON.stringify(updatedAttractions));
    return newAttraction;
  };

  const updateAttraction = (id, updatedData) => {
    const updatedAttractions = attractions.map(a =>
      a.id === id ? { ...a, ...updatedData } : a
    );
    setAttractions(updatedAttractions);
    localStorage.setItem('attractions', JSON.stringify(updatedAttractions));
  };

  const deleteAttraction = (id) => {
    const updatedAttractions = attractions.filter(a => a.id !== id);
    setAttractions(updatedAttractions);
    localStorage.setItem('attractions', JSON.stringify(updatedAttractions));
  };

  // Booking functions
  const addBooking = (booking) => {
    const newBooking = {
      id: Date.now(),
      createdAt: new Date(),
      status: 'pending',
      ...booking,
    };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    return newBooking;
  };

  const updateBooking = (id, updatedData) => {
    const updatedBookings = bookings.map(b =>
      b.id === id ? { ...b, ...updatedData } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  const deleteBooking = (id) => {
    const updatedBookings = bookings.filter(b => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  // User functions
  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      createdAt: new Date(),
      ...userData,
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return newUser;
  };

  const updateUserData = (id, updatedData) => {
    const updatedUsers = users.map(u =>
      u.id === id ? { ...u, ...updatedData } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const deleteUser = (id) => {
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  // Tour functions
  const addTour = (tour) => {
    const newTour = {
      id: Date.now(),
      createdAt: new Date(),
      ...tour,
    };
    const updatedTours = [...tours, newTour];
    setTours(updatedTours);
    localStorage.setItem('tours', JSON.stringify(updatedTours));
    return newTour;
  };

  const updateTour = (id, updatedData) => {
    const updatedTours = tours.map(t =>
      t.id === id ? { ...t, ...updatedData } : t
    );
    setTours(updatedTours);
    localStorage.setItem('tours', JSON.stringify(updatedTours));
  };

  const deleteTour = (id) => {
    const updatedTours = tours.filter(t => t.id !== id);
    setTours(updatedTours);
    localStorage.setItem('tours', JSON.stringify(updatedTours));
  };

  const value = {
    homestays,
    attractions,
    bookings,
    users,
    tours,
    loading,
    addHomestay,
    updateHomestay,
    deleteHomestay,
    addAttraction,
    updateAttraction,
    deleteAttraction,
    addBooking,
    updateBooking,
    deleteBooking,
    addUser,
    updateUserData,
    deleteUser,
    addTour,
    updateTour,
    deleteTour,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
