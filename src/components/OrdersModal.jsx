import React from "react";
import { Modal, Badge, Button } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatters";

export default function OrdersModal() {
  const { showOrdersModal, setShowOrdersModal, orders } = useStore();

  return (
    <Modal show={showOrdersModal} onHide={() => setShowOrdersModal(false)} size="lg" centered>
      <Modal.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Modal.Title className="brand-serif fw-bold">
          📦 My BlushBerry Orders
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4 magic-view-switch">
        {orders.length === 0 ? (
          <div className="text-center py-4">
            <div className="fs-1 mb-2">🛍️</div>
            <h5>No orders yet!</h5>
            <p className="text-muted small">
              Once you complete checkout, your order receipt &amp; earned points appear here.
            </p>
            <Button className="btn-berry btn-sm" onClick={() => setShowOrdersModal(false)}>
              Explore Products
            </Button>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {orders.map((ord) => (
              <div
                key={ord.orderId}
                className="p-3 rounded-4 border"
                style={{ backgroundColor: "#fff9fb" }}
              >
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                  <div>
                    <strong className="text-danger">{ord.orderId}</strong>
                    <span className="text-muted small ms-2">• {ord.date}</span>
                  </div>
                  <Badge bg="success">{ord.status}</Badge>
                </div>

                <div className="small text-muted mb-2">
                  <strong>Paid via:</strong> {ord.paymentDetail} •{" "}
                  <strong>Total:</strong> {formatCurrency(ord.totalPaid)} •{" "}
                  <span className="text-danger fw-semibold">
                    +{ord.pointsEarned} Berry Pts Earned
                  </span>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  {ord.items.map((item) => (
                    <Badge key={item.id} bg="light" text="dark" className="border py-2 px-3">
                      {item.name} × {item.qty}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
