import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useContext(UserContext);
  const { users } = useContext(DataContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Check if user exists in the users list
      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (foundUser) {
        // Remove password from stored user
        const { password, ...userWithoutPassword } = foundUser;
        login(userWithoutPassword);
        navigate('/');
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login</h1>
        <p className="subtitle">Welcome back to HomeStay & Tourism</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-link">
          Don't have an account? <a href="/register">Register here</a>
        </p>

        <div className="demo-credentials">
          <p>Demo Credentials:</p>
          <ul>
            <li>Admin: admin@test.com / password123</li>
            <li>Host: host@test.com / password123</li>
            <li>Tourist: tourist@test.com / password123</li>
            <li>Guide: guide@test.com / password123</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
