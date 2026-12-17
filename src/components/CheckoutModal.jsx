import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Row, Col, Badge } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatters";

const PAYMENT_METHODS = [
  { id: "UPI", title: "UPI (GPay / PhonePe / Paytm)", icon: "📱", badge: "Instant" },
  { id: "CARD", title: "Credit / Debit Card", icon: "💳", badge: "Visa / RuPay" },
  { id: "NETBANKING", title: "Net Banking", icon: "🏦", badge: "All Banks" },
  { id: "WALLET", title: "Paytm / Amazon Pay Wallet", icon: "👛", badge: "Cashback" },
  { id: "BNPL", title: "Simpl / LazyPay (Pay Later)", icon: "✨", badge: "0% Interest" },
  { id: "COD", title: "Cash on Delivery (COD)", icon: "💵", badge: "Pay at Door" }
];

export default function CheckoutModal() {
  const {
    showCheckoutModal,
    setShowCheckoutModal,
    finalTotal,
    pointsEarnedThisOrder,
    completeOrder,
    currentUser
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("glowgirl@okaxis");
  const [cardNumber, setCardNumber] = useState("4532 •••• •••• 8891");
  const [bankName, setBankName] = useState("HDFC Bank");
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (currentUser) {
      setCustomerName(currentUser.name || "");
      setPhone(currentUser.phone || "");
    }
  }, [currentUser]);

  const handleClose = () => {
    setConfirmedOrder(null);
    setIsProcessing(false);
    setShowCheckoutModal(false);
  };

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const detailMap = {
        UPI: `UPI (${upiId || "Verified UPI"})`,
        CARD: `Card ending in ${cardNumber.slice(-4) || "8891"}`,
        NETBANKING: `${bankName} NetBanking`,
        WALLET: "Digital Beauty Wallet",
        BNPL: "Pay Later (0% EMI)",
        COD: "Cash on Delivery"
      };

      const order = completeOrder({
        customerName: customerName || "BlushBerry Customer",
        address: `${address} (${phone})`,
        paymentMethod: selectedMethod,
        paymentDetail: detailMap[selectedMethod]
      });

      setIsProcessing(false);
      setConfirmedOrder(order);
    }, 1100);
  };

  return (
    <Modal show={showCheckoutModal} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Modal.Title className="brand-serif fw-bold">
          {confirmedOrder ? "🎉 Payment Successful!" : "💳 Express Glam Checkout"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        {confirmedOrder ? (
          <div className="text-center py-3 magic-view-switch">
            <div className="success-checkmark-circle mb-3">✓</div>
            <h3 className="fw-bold text-success mb-1">Payment Successful!</h3>
            <p className="text-muted mb-3">
              Thank you, <strong>{confirmedOrder.customerName}</strong>! Your BlushBerry order is confirmed.
            </p>

            <div
              className="p-3 rounded-4 mx-auto text-start mb-4"
              style={{ maxWidth: "460px", backgroundColor: "#fff0f5", border: "1px dashed #ff4d8d" }}
            >
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted small">Order ID:</span>
                <strong className="small">{confirmedOrder.orderId}</strong>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted small">Payment Method:</span>
                <strong className="small text-success">
                  {confirmedOrder.paymentDetail} • PAID
                </strong>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted small">Amount Paid:</span>
                <strong className="small">{formatCurrency(confirmedOrder.totalPaid)}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted small">Bonus Points Earned:</span>
                <Badge bg="warning" text="dark">
                  +{confirmedOrder.pointsEarned} Berry Points 🍓
                </Badge>
              </div>
            </div>

            <Button className="btn-berry px-5" onClick={handleClose}>
              Continue Shopping ✨
            </Button>
          </div>
        ) : (
          <Form onSubmit={handlePayNow} className="magic-view-switch">
            <Row className="g-4">
              <Col md={6}>
                <h6 className="fw-bold mb-3">1. Delivery Details</h6>
                <Form.Group className="mb-2">
                  <Form.Label className="small fw-semibold">Full Name</Form.Label>
                  <Form.Control
                    size="sm"
                    placeholder="Enter your name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label className="small fw-semibold">Mobile Number</Form.Label>
                  <Form.Control
                    size="sm"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold">Delivery Address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    size="sm"
                    placeholder="Flat / Street / City / Pincode"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="p-3 rounded-4" style={{ backgroundColor: "#fff0f5" }}>
                  <div className="d-flex justify-content-between fw-bold">
                    <span>Total Amount:</span>
                    <span className="fs-5" style={{ color: "#c9184a" }}>
                      {formatCurrency(finalTotal)}
                    </span>
                  </div>
                  <small className="text-success fw-semibold">
                    🍓 You will earn +{pointsEarnedThisOrder} Berry Bonus Points!
                  </small>
                </div>
              </Col>

              <Col md={6}>
                <h6 className="fw-bold mb-3">2. Choose Any Payment Method</h6>
                <div className="d-flex flex-column gap-2 mb-3">
                  {PAYMENT_METHODS.map((pm) => (
                    <div
                      key={pm.id}
                      className={`payment-option-card d-flex align-items-center justify-content-between ${
                        selectedMethod === pm.id ? "selected" : ""
                      }`}
                      onClick={() => setSelectedMethod(pm.id)}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <span className="fs-5">{pm.icon}</span>
                        <span className="small fw-semibold">{pm.title}</span>
                      </div>
                      <Badge bg="light" text="danger" className="border">
                        {pm.badge}
                      </Badge>
                    </div>
                  ))}
                </div>

                {selectedMethod === "UPI" && (
                  <Form.Group className="mb-3 magic-view-switch">
                    <Form.Control
                      size="sm"
                      placeholder="Enter UPI ID (e.g. name@upi)"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </Form.Group>
                )}
                {selectedMethod === "CARD" && (
                  <Row className="g-2 mb-3 magic-view-switch">
                    <Col xs={8}>
                      <Form.Control
                        size="sm"
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </Col>
                    <Col xs={4}>
                      <Form.Control size="sm" placeholder="CVV" defaultValue="429" />
                    </Col>
                  </Row>
                )}
                {selectedMethod === "NETBANKING" && (
                  <Form.Select
                    size="sm"
                    className="mb-3 magic-view-switch"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                  >
                    <option>HDFC Bank</option>
                    <option>SBI NetBanking</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                  </Form.Select>
                )}

                <Button
                  type="submit"
                  className="btn-berry w-100 py-2"
                  disabled={isProcessing}
                >
                  {isProcessing
                    ? "Verifying Payment... ✨"
                    : `Pay ${formatCurrency(finalTotal)} & Place Order`}
                </Button>
              </Col>
            </Row>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
}
