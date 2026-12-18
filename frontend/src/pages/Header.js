import { useState } from "react";
import { Link } from "react-router-dom";

const NAV_COLOR = "#042954";
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/download", label: "Download" },
  { to: "/contact", label: "Contact" },
];
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header>
        <div className="header-sticky">
          <div className="header-main">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-xxl-9 col-xl-9 col-lg-9 d-flex align-items-center col-md-6 col-sm-4 col-6">
                  <div className="sasup-logo mr-35 d-inline-block">
                    <Link to="/">
                      <img
                        src="/assets/img/logo/edu.PNG"
                        className="logo-1"
                        alt="Edu Pro logo"
                        style={{ width: "100px", height: "25px" }}
                      />
                    </Link>
                    <Link to="/">
                      <img
                        src="/assets/img/logo/edu.PNG"
                        className="logo-2"
                        alt="Edu Pro logo"
                        style={{ width: "100px", height: "25px" }}
                      />
                    </Link>
                  </div>

                  <div className="sasup-header d-none d-lg-inline-block">
                    <nav id="mobile-menu">
                      <ul>
                        <li>
                          <Link to="/" style={{ color: NAV_COLOR }}>Home</Link>
                        </li>
                        <li>
                          <Link to="/about" style={{ color: NAV_COLOR }}>About</Link>
                        </li>
                        <li>
                          <Link to="/services" style={{ color: NAV_COLOR }}>Services</Link>
                        </li>
                        <li>
                          <Link to="/download" style={{ color: NAV_COLOR }}>Download</Link>
                        </li>
                        <li>
                          <Link to="/contact" style={{ color: NAV_COLOR }}>Contact</Link>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>

                <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-8 col-sm-8 col-6">
                  <div className="sasup-header-action-btn">
                    <span
                      className="sasup-transparent-btn sasup-transparent-btn-2"
                      style={{ color: NAV_COLOR }}
                    >
                      +234 703 841 2640
                    </span>

                    <Link
                      to="/login"
                      className="sasup-theme-btn sasup-broder-btn-space-3 ml-25 d-none d-sm-block"
                      style={{ color: NAV_COLOR, backgroundColor: "#ffc107" }}
                    >
                      Login
                    </Link>

                    <button
                      type="button"
                      className="mobile-bar-control d-inline-block d-lg-none"
                      aria-label="Open menu"
                      aria-expanded={menuOpen}
                      onClick={() => setMenuOpen(true)}
                      style={{ background: "none", border: "none", padding: 0 }}
                    >
                      <div className="line" style={{ backgroundColor: NAV_COLOR }} />
                      <div className="line" style={{ backgroundColor: NAV_COLOR }} />
                      <div className="line" style={{ backgroundColor: NAV_COLOR }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

          {/* Mobile sidebar */}
      <div
        className={`responsive-sidebar d-block d-lg-none ${
          menuOpen ? "responsive-sidebar-visible" : ""
        }`}
      >
        <div className="responsive-sidebar-inner">
          <div className="logo mb-30">
            <div className="row">
              <div className="col-6">
                <img src="/assets/img/logo/edu.PNG" alt="Edu Pro logo" />
              </div>
              <div className="col-6">
                <div className="text-end">
                  <button
                    type="button"
                    className="responsive-sidebar-close"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="fal fa-times" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="resposive-sidebar-menu mb-50">
            <nav className="mean-nav">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      style={{ color: NAV_COLOR }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="responsive-sidebar-actions">
            <Link
              to="/login"
              className="sasup-border-btn d-block sasup-broder-btn-space-3 ms-0 text-center mb-2"
              style={{ color: NAV_COLOR }}
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;