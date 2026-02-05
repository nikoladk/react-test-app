import React, { useState } from 'react';

function App() {
  const [view, setView] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showLogoutMessage, setShowLogoutMessage] = useState(false);

  const VALID_USERNAME = 'admin';
  const VALID_PASSWORD = 'password123';
  const MAX_ATTEMPTS = 3;

  const handleLogin = () => {
    setUsernameError('');
    setPasswordError('');
    setLoginError('');

    let hasError = false;

    if (!username.trim()) {
      setUsernameError('Username is required.');
      hasError = true;
    }

    if (!password.trim()) {
      setPasswordError('Password is required.');
      hasError = true;
    }

    if (hasError) {
      return;
    }

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setView('dashboard');
      setShowLogoutMessage(false);
      setSelectedCategory('');
    } else {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);
      
      if (newAttempts >= MAX_ATTEMPTS) {
        setIsLocked(true);
        setLoginError('');
      } else {
        setLoginError('Try again.');
      }
    }
  };

  const handleLogout = () => {
    setShowLogoutMessage(true);
    setView('login');
    setUsername('');
    setPassword('');
    setUsernameError('');
    setPasswordError('');
    setLoginError('');
    setFailedAttempts(0);
    setIsLocked(false);
    setSelectedCategory('');
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const getCategoryMessage = () => {
    switch (selectedCategory) {
      case 'shoes':
        return 'Welcome to Shoes section.';
      case 'clothes':
        return 'Welcome to Clothes section.';
      case 'accessories':
        return 'Welcome to Accessories section.';
      default:
        return '';
    }
  };

  if (view === 'dashboard') {
    return (
      <div className="container">
        <div data-testid="success-message" className="success-message">
          You made it!
        </div>
        
        <div className="category-buttons">
          <button
            data-testid="shoes-button"
            className="btn-category"
            onClick={() => handleCategoryClick('shoes')}
          >
            Shoes
          </button>
          <button
            data-testid="clothes-button"
            className="btn-category"
            onClick={() => handleCategoryClick('clothes')}
          >
            Clothes
          </button>
          <button
            data-testid="accessories-button"
            className="btn-category"
            onClick={() => handleCategoryClick('accessories')}
          >
            Accessories
          </button>
        </div>

        {selectedCategory && (
          <div data-testid="category-message" className="section-message">
            {getCategoryMessage()}
          </div>
        )}

        <button
          data-testid="logout-button"
          className="btn-secondary"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Login</h1>
      
      {showLogoutMessage && (
        <div data-testid="logout-message" className="logout-message">
          GoodBuy.
        </div>
      )}

      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          data-testid="username-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />
        {usernameError && (
          <div data-testid="username-error" className="error-message">
            {usernameError}
          </div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          data-testid="password-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />
        {passwordError && (
          <div data-testid="password-error" className="error-message">
            {passwordError}
          </div>
        )}
      </div>

      {loginError && (
        <div data-testid="login-error" className="error-message">
          {loginError}
        </div>
      )}

      {isLocked && (
        <div data-testid="locked-message" className="locked-message">
          Account locked.
        </div>
      )}

      <button
        data-testid="login-button"
        className="btn-primary"
        onClick={handleLogin}
        disabled={isLocked}
      >
        Login
      </button>
    </div>
  );
}

export default App;
