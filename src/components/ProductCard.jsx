import React from "react";
import { Card, Badge, Button } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { formatCurrency, calculateDiscountPercent } from "../utils/formatters";

export default function ProductCard({ product, index = 0 }) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProduct
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  return (
    <Card
      className="product-card h-100 border-0"
      style={{ animationDelay: `${Math.min(index * 60, 480)}ms` }}
    >
      <div className="product-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => setSelectedProduct(product)}
          style={{ cursor: "pointer" }}
        />
        <Badge
          bg="danger"
          className="position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1"
          style={{ backgroundColor: "#ff4d8d" }}
        >
          {product.tag}
        </Badge>
        <button
          type="button"
          className="wishlist-fab"
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle Wishlist"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
        <button
          type="button"
          className="quick-view-overlay border-0"
          onClick={() => setSelectedProduct(product)}
        >
          ✨ Quick Magic View
        </button>
      </div>

      <Card.Body className="d-flex flex-column p-3">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <small className="text-uppercase fw-semibold text-muted" style={{ fontSize: "0.72rem" }}>
            {product.category}
          </small>
          <span className="small fw-bold text-warning">
            ★ {product.rating}{" "}
            <span className="text-muted fw-normal">({product.reviewsCount})</span>
          </span>
        </div>

        <Card.Title
          className="fs-6 fw-bold mb-1"
          style={{ cursor: "pointer" }}
          onClick={() => setSelectedProduct(product)}
        >
          {product.name}
        </Card.Title>

        <div className="d-flex align-items-center gap-2 mb-2">
          <span
            className="shade-dot"
            style={{ backgroundColor: product.shade }}
          />
          <small className="text-muted">{product.shadeName}</small>
        </div>

        <p className="text-muted small mb-3 flex-grow-1" style={{ fontSize: "0.84rem" }}>
          {product.description.slice(0, 76)}...
        </p>

        <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
          <div>
            <span className="fw-bold fs-5" style={{ color: "#c9184a" }}>
              {formatCurrency(product.price)}
            </span>
            {discount > 0 && (
              <>
                <small className="text-muted text-decoration-line-through ms-2">
                  {formatCurrency(product.originalPrice)}
                </small>
                <Badge bg="success-subtle" text="success" className="ms-1">
                  {discount}% OFF
                </Badge>
              </>
            )}
          </div>
        </div>

        <div className="d-flex gap-2 mt-3">
          <Button
            className="btn-berry btn-sm flex-grow-1"
            onClick={() => addToCart(product)}
          >
            + Add to Bag
          </Button>
          <Button
            size="sm"
            className="btn-soft-pink px-3"
            onClick={() => setSelectedProduct(product)}
          >
            Reviews
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
