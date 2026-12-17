import React, { useState } from "react";
import { Modal, Row, Col, Button, Badge, Form } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatters";

export default function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    addProductReview,
    currentUser
  } = useStore();

  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  if (!selectedProduct) return null;

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addProductReview(
      selectedProduct.id,
      reviewerName || currentUser?.name,
      rating,
      comment
    );
    setReviewerName("");
    setComment("");
    setRating(5);
  };

  return (
    <Modal
      show={!!selectedProduct}
      onHide={() => setSelectedProduct(null)}
      size="lg"
      centered
    >
      <Modal.Header closeButton className="border-0 pb-0">
        <Badge bg="danger" className="rounded-pill px-3">
          {selectedProduct.tag}
        </Badge>
      </Modal.Header>
      <Modal.Body className="p-4 magic-view-switch">
        <Row className="g-4">
          <Col md={5}>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-100 rounded-4 object-fit-cover shadow-sm"
              style={{ height: "280px" }}
            />
          </Col>
          <Col md={7}>
            <small className="text-uppercase text-muted fw-bold">
              {selectedProduct.brand} • {selectedProduct.category}
            </small>
            <h3 className="fw-bold mt-1">{selectedProduct.name}</h3>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="text-warning fw-bold">
                ★ {selectedProduct.rating} / 5.0
              </span>
              <span className="text-muted small">
                ({selectedProduct.reviewsCount} verified ratings)
              </span>
            </div>

            <div className="d-flex align-items-center gap-2 my-3">
              <span
                className="shade-dot"
                style={{ backgroundColor: selectedProduct.shade, width: 22, height: 22 }}
              />
              <span className="fw-semibold">Shade: {selectedProduct.shadeName}</span>
            </div>

            <p className="text-muted">{selectedProduct.description}</p>

            <div className="d-flex flex-wrap align-items-baseline gap-2 mb-3">
              <h3 className="fw-bold mb-0" style={{ color: "#c9184a" }}>
                {formatCurrency(selectedProduct.price)}
              </h3>
              <span className="text-muted text-decoration-line-through">
                {formatCurrency(selectedProduct.originalPrice)}
              </span>
              <Badge bg="warning" text="dark">
                Earn +{Math.round(selectedProduct.price * 0.1)} Berry Pts
              </Badge>
            </div>

            <Button
              className="btn-berry w-100 py-2"
              onClick={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null);
              }}
            >
              🛍️ Add to Beauty Bag
            </Button>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row className="g-4">
          <Col md={6}>
            <h5 className="fw-bold mb-3">
              Customer Reviews ({selectedProduct.reviews.length})
            </h5>
            <div style={{ maxHeight: "230px", overflowY: "auto" }}>
              {selectedProduct.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-3 mb-2 rounded-3"
                  style={{ backgroundColor: "#fff0f5" }}
                >
                  <div className="d-flex justify-content-between">
                    <strong className="small">{rev.user}</strong>
                    <span className="text-warning small">
                      {"★".repeat(rev.rating)}
                    </span>
                  </div>
                  <p className="small mb-1 mt-1">{rev.comment}</p>
                  <small className="text-muted" style={{ fontSize: "0.72rem" }}>
                    {rev.date}
                  </small>
                </div>
              ))}
            </div>
          </Col>

          <Col md={6}>
            <div className="p-3 rounded-4 border" style={{ backgroundColor: "#fff9fb" }}>
              <h6 className="fw-bold mb-1">Write a Review &amp; Earn +30 Bonus Pts 🌟</h6>
              <p className="small text-muted mb-3">
                Share how this product worked for your glow!
              </p>
              <Form onSubmit={handleReviewSubmit}>
                <Form.Group className="mb-2">
                  <Form.Control
                    size="sm"
                    placeholder={currentUser ? currentUser.name : "Your Name (e.g. Riya)"}
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    required={!currentUser}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Select
                    size="sm"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                  >
                    <option value={5}>★★★★★ (5 - Obsessed!)</option>
                    <option value={4}>★★★★☆ (4 - Love it)</option>
                    <option value={3}>★★★☆☆ (3 - Good)</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={2}
                    size="sm"
                    placeholder="Write your honest review..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                </Form.Group>
                <Button type="submit" className="btn-berry btn-sm w-100">
                  Post Review (+30 Pts)
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
}
