import React, { useState } from "react";
import { Navbar as BsNavbar, Container, Badge, Button, Dropdown } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { BRAND_LOGO_SVG } from "../assets/beautyImages";

export default function Navbar({ searchQuery, setSearchQuery, activeTab, setActiveTab }) {
  const {
    cart,
    wishlist,
    berryPoints,
    orders,
    currentUser,
    logoutCustomer,
    setShowCartDrawer,
    setShowSpinModal,
    setShowQuizModal,
    setShowOrdersModal,
    setShowAuthModal
  } = useStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <div className="promo-ticker py-2 text-center px-3">
        COMPLIMENTARY BEAUTY DELIVERY OVER ₹999 • USE CODE <strong>FIRSTGLOW</strong> FOR 25% OFF • EARN BERRY POINTS
      </div>

      <BsNavbar expand="lg" sticky="top" className="bb-navbar py-3">
        <Container fluid="xxl" className="px-3 px-lg-5">
          {/* Left: Brand Logo */}
          <BsNavbar.Brand
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("shop");
            }}
            className="d-flex align-items-center gap-2 me-4 text-nowrap"
          >
            <img src={BRAND_LOGO_SVG} alt="BlushBerry" width="32" height="32" />
            <div className="d-flex flex-column lh-1">
              <span className="brand-serif fs-5 fw-bold tracking-wide" style={{ color: "#2b121b", letterSpacing: "0.14em" }}>
                BLUSHBERRY
              </span>
              <span style={{ fontSize: "0.62rem", letterSpacing: "0.18em", color: "#8c6272" }}>
                WEAR YOUR OWN GLOW
              </span>
            </div>
          </BsNavbar.Brand>

          <BsNavbar.Toggle aria-controls="bb-nav" className="border-0 shadow-none" />

          <BsNavbar.Collapse id="bb-nav">
            {/* Center: Clean Editorial Navigation Links */}
            <nav className="mx-auto d-flex flex-column flex-lg-row align-items-lg-center gap-3 gap-xl-4 my-3 my-lg-0">
              <button
                type="button"
                className={`editorial-nav-link ${activeTab === "shop" ? "active" : ""}`}
                onClick={() => setActiveTab("shop")}
              >
                SHOP ALL
              </button>
              <button
                type="button"
                className="editorial-nav-link"
                onClick={() => {
                  setActiveTab("shop");
                  setSearchQuery("Serum");
                }}
              >
                SKINCARE
              </button>
              <button
                type="button"
                className="editorial-nav-link"
                onClick={() => {
                  setActiveTab("shop");
                  setSearchQuery("Lip");
                }}
              >
                LIP &amp; CHEEK
              </button>
              <button
                type="button"
                className="editorial-nav-link"
                onClick={() => setShowQuizModal(true)}
              >
                SKIN QUIZ
              </button>
              <button
                type="button"
                className="editorial-nav-link"
                onClick={() => setShowSpinModal(true)}
              >
                SPIN &amp; WIN
              </button>
              <button
                type="button"
                className="editorial-nav-link"
                onClick={() => setShowOrdersModal(true)}
              >
                ORDERS{orders.length > 0 ? ` (${orders.length})` : ""}
              </button>
            </nav>

            {/* Right: Minimal Icon Cluster (Search, Wishlist, Account/Login, Bag) */}
            <div className="d-flex align-items-center justify-content-end gap-3">
              {searchOpen && (
                <input
                  type="search"
                  className="form-control form-control-sm editorial-search-input"
                  placeholder="Search products..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveTab("shop");
                  }}
                />
              )}

              <button
                type="button"
                className="header-icon-btn"
                title="Search products"
                aria-label="Search"
                onClick={() => setSearchOpen((prev) => !prev)}
              >
                🔍
              </button>

              <button
                type="button"
                className={`header-icon-btn position-relative ${activeTab === "wishlist" ? "active-icon" : ""}`}
                title="Wishlist"
                aria-label="Wishlist"
                onClick={() => setActiveTab(activeTab === "wishlist" ? "shop" : "wishlist")}
              >
                ♡
                {wishlist.length > 0 && (
                  <span className="header-dot-badge">{wishlist.length}</span>
                )}
              </button>

              {currentUser ? (
                <Dropdown align="end">
                  <Dropdown.Toggle
                    as="button"
                    type="button"
                    className="header-icon-btn dropdown-toggle-clean"
                    title={`${currentUser.name} • ${berryPoints} Pts`}
                  >
                    👤
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="shadow border-0 rounded-4 p-2">
                    <div className="px-3 py-1 small text-muted">
                      <strong>{currentUser.name}</strong>
                      <div style={{ fontSize: "0.75rem" }}>🍓 {berryPoints} Berry Points</div>
                    </div>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={() => setShowOrdersModal(true)}>
                      Orders ({orders.length})
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setActiveTab("wishlist")}>
                      Wishlist ({wishlist.length})
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item className="text-danger" onClick={logoutCustomer}>
                      Sign Out
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              ) : (
                <button
                  type="button"
                  className="header-icon-btn"
                  title="Sign In / Register"
                  aria-label="Sign In or Register"
                  onClick={() => setShowAuthModal(true)}
                >
                  👤
                </button>
              )}

              <button
                type="button"
                className="header-icon-btn position-relative"
                title="Shopping Bag"
                aria-label="Bag"
                onClick={() => setShowCartDrawer(true)}
              >
                🛍
                {totalCartItems > 0 && (
                  <span className="header-dot-badge">{totalCartItems}</span>
                )}
              </button>
            </div>
          </BsNavbar.Collapse>
        </Container>
      </BsNavbar>
    </>
  );
}
