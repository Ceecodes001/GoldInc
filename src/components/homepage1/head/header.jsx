import React, { useEffect } from 'react';
 
function Header() {
  useEffect(() => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const closeBtn = document.getElementById('close-btn');

    const openMenu = () => navLinks.classList.add('active');
    const closeMenu = () => navLinks.classList.remove('active');
    const handleClickOutside = e => {
      if (navLinks.classList.contains('active') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
        navLinks.classList.remove('active');
      }
    };

    hamburger.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('click', handleClickOutside);

    return () => {
      hamburger.removeEventListener('click', openMenu);
      closeBtn.removeEventListener('click', closeMenu);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="header">
      <nav className="navbar">
        <h1>Gold Corps Inc</h1>
        <div className="hamburger" id="hamburger">
          <span></span><span></span><span></span>
        </div>
        <div className="nav-links" id="nav-links">
          <button className="close-btn" id="close-btn">&times;</button>
          <div className="search-container">
            <input placeholder="Search..." className="search-bar" type="search" />
          </div>
          <a href="#">Home</a>
          <a href="#">About us</a>
          <a href="#">Contact us</a>
          <a href="#">Our services</a>
          <a href="#">Stock prices</a>
          <a href="#">Our team</a>
          <a href="#">Pricing Plan</a>
          <a href="#">Testimonial</a>
          <a href="#">FAQ</a>
        </div>
      </nav>
    </div>
  );
}

export default Header;
