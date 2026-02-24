import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { user } = useContext(UserContext);
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  if (!user) return null;

  const getMenuItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { label: 'Dashboard', href: '/admin' },
          { label: 'Users', href: '/admin/users' },
          { label: 'Homestays', href: '/admin/homestays' },
          { label: 'Bookings', href: '/admin/bookings' },
          { label: 'Reports', href: '/admin/reports' },
        ];
      case 'homestay-host':
        return [
          { label: 'Dashboard', href: '/host-dashboard' },
          { label: 'My Homestays', href: '/host/homestays' },
          { label: 'Bookings', href: '/host/bookings' },
          { label: 'Messages', href: '/host/messages' },
          { label: 'Analytics', href: '/host/analytics' },
        ];
      case 'tourist':
        return [
          { label: 'Dashboard', href: '/tourist-dashboard' },
          { label: 'Search Homestays', href: '/homestays' },
          { label: 'My Bookings', href: '/tourist/bookings' },
          { label: 'Saved Properties', href: '/tourist/saved' },
          { label: 'Messages', href: '/tourist/messages' },
        ];
      case 'local-guide':
        return [
          { label: 'Dashboard', href: '/guide-dashboard' },
          { label: 'Attractions', href: '/guide/attractions' },
          { label: 'Tours', href: '/guide/tours' },
          { label: 'Reviews', href: '/guide/reviews' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {isOpen ? '✕' : '☰'}
      </button>
      
      {isOpen && (
        <nav className="sidebar-menu">
          <h3 className="sidebar-title">Menu</h3>
          <ul>
            {menuItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
};

export default Sidebar;
