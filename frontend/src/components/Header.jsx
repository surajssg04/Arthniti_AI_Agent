import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';
import '../styles/header.css';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.pathname);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const [user, setUser] = useState(null);
  const profileMenuRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef({});

  // Fetch user data on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };

    const token = localStorage.getItem('token');
    if (token) {
      fetchUser();
    }
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update underline position when active tab changes
  useEffect(() => {
    const updateUnderline = () => {
      const activeTabElement = tabRefs.current[activeTab];
      if (activeTabElement && navRef.current) {
        const navRect = navRef.current.getBoundingClientRect();
        const tabRect = activeTabElement.getBoundingClientRect();
        
        setUnderlineStyle({
          width: `${tabRect.width}px`,
          left: `${tabRect.left - navRect.left}px`,
        });
      }
    };

    updateUnderline();
    window.addEventListener('resize', updateUnderline);
    return () => window.removeEventListener('resize', updateUnderline);
  }, [activeTab]);

  // Handle click outside to close profile menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  const handleTabClick = (path) => {
    setActiveTab(path);
    navigate(path);
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleMenuItemClick = async (action) => {
    setShowProfileMenu(false);
    
    switch(action) {
      case 'profile':
        navigate('/profile');
        break;
      case 'settings':
        navigate('/settings');
        break;
      case 'help':
        navigate('/help');
        break;
      case 'logout':
        try {
          await api.post('/auth/logout');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/');
        } catch (error) {
          console.error('Logout error:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/');
        }
        break;
      default:
        break;
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="header-logo" onClick={() => handleTabClick('/home')}>
          <div className="logo-wrapper">
            <img src="/logo.png" alt="ArthNiti Logo" />
          </div>
          <span className="header-logo-text">ArthNiti</span>
        </div>

        {/* Navigation */}
        <nav className="header-nav" ref={navRef}>
          <button
            ref={(el) => (tabRefs.current['/home'] = el)}
            className={`nav-tab ${activeTab === '/home' ? 'active' : ''}`}
            onClick={() => handleTabClick('/home')}
          >
            Home
          </button>
          <button
            ref={(el) => (tabRefs.current['/score'] = el)}
            className={`nav-tab ${activeTab === '/score' ? 'active' : ''}`}
            onClick={() => handleTabClick('/score')}
          >
            Score Details
          </button>
          <button
            ref={(el) => (tabRefs.current['/loan'] = el)}
            className={`nav-tab ${activeTab === '/loan' ? 'active' : ''}`}
            onClick={() => handleTabClick('/loan')}
          >
            Loans
          </button>
          <button
            ref={(el) => (tabRefs.current['/help'] = el)}
            className={`nav-tab ${activeTab === '/help' ? 'active' : ''}`}
            onClick={() => handleTabClick('/help')}
          >
            Help
          </button>
          
          {/* Animated Underline */}
          <div className="nav-underline" style={underlineStyle}></div>
        </nav>

        {/* Right Section - Profile */}
        <div className="header-profile">
          {/* Profile Avatar with Dropdown */}
          <div ref={profileMenuRef}>
            <div className="profile-avatar" onClick={toggleProfileMenu}>
              <img 
                src="/default-avatar.png" 
                alt="Profile" 
                onError={(e) => {
                  e.target.style.display = 'none';
                }} 
              />
              <span className="profile-icon">👤</span>
              <span className="profile-status"></span>
            </div>

            {/* Profile Dropdown Menu */}
            <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
              <div className="profile-menu-header">
                <div className="profile-menu-name">{user?.name || 'Loading...'}</div>
                <div className="profile-menu-email">{user?.email || 'Loading...'}</div>
              </div>

              <div className="profile-menu-items">
                <button 
                  className="profile-menu-item"
                  onClick={() => handleMenuItemClick('profile')}
                >
                  <span className="profile-menu-item-icon">👤</span>
                  <span>My Profile</span>
                </button>

                <button 
                  className="profile-menu-item"
                  onClick={() => handleMenuItemClick('settings')}
                >
                  <span className="profile-menu-item-icon">⚙️</span>
                  <span>Settings</span>
                </button>

                <button 
                  className="profile-menu-item"
                  onClick={() => handleMenuItemClick('help')}
                >
                  <span className="profile-menu-item-icon">❓</span>
                  <span>Help & Support</span>
                </button>

                <div className="profile-menu-divider"></div>

                <button 
                  className="profile-menu-item logout"
                  onClick={() => handleMenuItemClick('logout')}
                >
                  <span className="profile-menu-item-icon">🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;