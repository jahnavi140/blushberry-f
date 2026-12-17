import React, { useState, useRef } from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { CATEGORIES } from "../data/productsData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";

export default function HomePage({ searchQuery, activeTab, setActiveTab }) {
  const {
    products,
    wishlist,
    activeSkinFilter,
    setActiveSkinFilter,
    setShowSpinModal
  } = useStore();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const catalogRef = useRef(null);
  const [perksRef, perksVisible] = useScrollReveal(0.1);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  let displayedProducts = products.filter((prod) => {
    if (activeTab === "wishlist" && !wishlist.includes(prod.id)) return false;
    if (selectedCategory !== "All" && prod.category !== selectedCategory) return false;
    if (activeSkinFilter !== "All" && !prod.skinType.includes(activeSkinFilter)) return false;
    if (
      searchQuery.trim() &&
      !prod.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !prod.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  if (sortBy === "price-low") {
    displayedProducts = [...displayedProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    displayedProducts = [...displayedProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    displayedProducts = [...displayedProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="magic-view-switch" key={activeTab}>
      {activeTab === "shop" && <HeroBanner onExploreClick={scrollToCatalog} />}

      {/* Interactive Bonus Perks Strip with Scroll Reveal */}
      <Container
        ref={perksRef}
        className={`my-4 reveal-section ${perksVisible ? "is-visible" : ""}`}
      >
        <Row className="g-3">
          <Col xs={12} md={4}>
            <div
              className="p-3 rounded-4 d-flex align-items-center gap-3 h-100"
              style={{ backgroundColor: "#ffe5ec", cursor: "pointer" }}
              onClick={() => setShowSpinModal(true)}
            >
              <span className="fs-2">🎡</span>
              <div>
                <h6 className="fw-bold mb-0">Daily Bonus Wheel</h6>
                <small className="text-muted">Win up to 250 Berry Points or 20% OFF</small>
              </div>
            </div>
          </Col>
          <Col xs={12} md={4}>
            <div
              className="p-3 rounded-4 d-flex align-items-center gap-3 h-100"
              style={{ backgroundColor: "#fff0f5", border: "1px solid #ffccd5" }}
            >
              <span className="fs-2">🍓</span>
              <div>
                <h6 className="fw-bold mb-0">10% Back in Berry Points</h6>
                <small className="text-muted">1 Berry Point = ₹1 discount on future orders</small>
              </div>
            </div>
          </Col>
          <Col xs={12} md={4}>
            <div
              className="p-3 rounded-4 d-flex align-items-center gap-3 h-100"
              style={{ backgroundColor: "#ffe5ec" }}
            >
              <span className="fs-2">🎁</span>
              <div>
                <h6 className="fw-bold mb-0">Free Rose Serum Gift</h6>
                <small className="text-muted">Automatically added on orders above ₹999</small>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Main Product Catalog Section */}
      <Container className="my-5" ref={catalogRef}>
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div>
            <h2 className="fw-bold mb-1">
              {activeTab === "wishlist"
                ? "💖 Your Saved Beauty Wishlist"
                : "✨ Curated Beauty & Skincare"}
            </h2>
            <p className="text-muted small mb-0">
              Showing {displayedProducts.length} products
              {activeSkinFilter !== "All" && (
                <Badge
                  bg="danger"
                  className="ms-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveSkinFilter("All")}
                >
                  Skin: {activeSkinFilter} ✕
                </Badge>
              )}
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {activeTab === "wishlist" && (
              <Button
                size="sm"
                className="btn-soft-pink"
                onClick={() => setActiveTab("shop")}
              >
                ← Back to All Products
              </Button>
            )}
            <select
              className="form-select form-select-sm rounded-pill px-3"
              style={{ width: "180px", borderColor: "#ffb3c6" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating">Top Rated ★</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              className={`btn-soft-pink px-4 py-2 ${
                selectedCategory === cat ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Keyed by category & skin filter so cards magically appear/disappear on every switch */}
        {displayedProducts.length === 0 ? (
          <div className="text-center py-5 rounded-4 bg-white border magic-view-switch">
            <div className="fs-1 mb-2">🌸</div>
            <h5>No beauty products matched your filter</h5>
            <Button
              className="btn-berry btn-sm mt-2"
              onClick={() => {
                setSelectedCategory("All");
                setActiveSkinFilter("All");
                setActiveTab("shop");
              }}
            >
              Reset All Filters
            </Button>
          </div>
        ) : (
          <Row
            className="g-4 magic-view-switch"
            key={`${selectedCategory}-${activeSkinFilter}-${sortBy}-${searchQuery}`}
          >
            {displayedProducts.map((product, idx) => (
              <Col key={product.id} xs={12} sm={6} lg={4}>
                <ProductCard product={product} index={idx} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Pure Customer-Facing Footer (Zero Admin Links) */}
      <footer
        className="py-5 mt-5 border-top"
        style={{ backgroundColor: "#ffe5ec" }}
      >
        <Container>
          <Row className="g-4">
            <Col md={5}>
              <h4 className="brand-serif fw-bold" style={{ color: "#c9184a" }}>
                BlushBerry Beauty Store
              </h4>
              <p className="small text-muted">
                Your dreamy online destination for organic skincare, velvet lip tints, and luminous foundations. 100% cruelty-free &amp; dermatologically tested.
              </p>
            </Col>
            <Col md={4}>
              <h6 className="fw-bold">Customer Care</h6>
              <ul className="list-unstyled small text-muted">
                <li>Free Express Delivery above ₹999</li>
                <li>7-Day Easy Shade Exchange</li>
                <li>support@blushberry.beauty</li>
              </ul>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold">Bonus Codes</h6>
              <div className="d-flex flex-wrap gap-1">
                <Badge bg="danger">FIRSTGLOW (25% OFF)</Badge>
                <Badge bg="dark">BERRY15 (15% OFF)</Badge>
                <Badge bg="secondary">PINK10 (10% OFF)</Badge>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
}
