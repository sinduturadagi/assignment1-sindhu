import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import "../App.css";

export default function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Clients", path: "/clients" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const navClass = isHomePage ? "home-nav-grid" : "nav";

  return (
    <>
      <nav className={navClass}>
        <div className="nav-container">
          <div className="nav-logo">
            <img src="/images/logo.png" alt="logo" width={125} height={49} />
          </div>

          <div className="nav-menu">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className="nav-link"
                activeclassname="active"
                end
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="hamburger" onClick={() => setDrawerOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Drawer Overlay */}
      {drawerOpen && <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}></div>}

      {/* Navigation Drawer */}
      <div className={`drawer ${drawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h3>Menu</h3>
          <button className="close-btn" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>

        <div className="drawer-menu">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className="drawer-link"
              onClick={() => setDrawerOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
