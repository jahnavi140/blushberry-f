import React, { useState } from "react";
import { Modal, Form, Button, Alert, Nav } from "react-bootstrap";
import { useStore } from "../context/StoreContext";

export default function CustomerAuthModal() {
  const {
    showAuthModal,
    setShowAuthModal,
    registerCustomer,
    loginCustomer
  } = useStore();

  const [mode, setMode] = useState("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skinType, setSkinType] = useState("Dry");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const resetFields = () => {
    setErrorMsg("");
    setPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (mode === "register") {
      const res = registerCustomer({ name, email, phone, skinType, password });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      setShowAuthModal(false);
    } else {
      const res = loginCustomer({ email, password });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      setShowAuthModal(false);
    }
  };

  return (
    <Modal
      show={showAuthModal}
      onHide={() => setShowAuthModal(false)}
      centered
    >
      <Modal.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Modal.Title className="brand-serif fw-bold">
          {mode === "register" ? "🌸 Join BlushBerry Club" : "💖 Welcome Back"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4 magic-view-switch" key={mode}>
        <Nav variant="pills" className="nav-justified gap-2 mb-4">
          <Nav.Item>
            <Button
              className={`w-100 btn-soft-pink ${mode === "register" ? "active" : ""}`}
              onClick={() => {
                setMode("register");
                resetFields();
              }}
            >
              Create Account (+100 Pts)
            </Button>
          </Nav.Item>
          <Nav.Item>
            <Button
              className={`w-100 btn-soft-pink ${mode === "login" ? "active" : ""}`}
              onClick={() => {
                setMode("login");
                resetFields();
              }}
            >
              Member Sign In
            </Button>
          </Nav.Item>
        </Nav>

        {errorMsg && (
          <Alert variant="danger" className="py-2 small rounded-3">
            {errorMsg}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          {mode === "register" && (
            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold">Full Name</Form.Label>
              <Form.Control
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label className="small fw-semibold">Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          {mode === "register" && (
            <>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold">Mobile Number</Form.Label>
                <Form.Control
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold">Your Skin Type</Form.Label>
                <Form.Select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                >
                  <option value="Dry">Dry Skin</option>
                  <option value="Oily">Oily Skin</option>
                  <option value="Combination">Combination Skin</option>
                  <option value="Sensitive">Sensitive Skin</option>
                  <option value="Dull">Dull / Uneven Tone</option>
                </Form.Select>
              </Form.Group>
            </>
          )}

          <Form.Group className="mb-4">
            <Form.Label className="small fw-semibold">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Create or enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" className="btn-berry w-100 py-2">
            {mode === "register"
              ? "Register & Claim +100 Berry Points 🍓"
              : "Sign In to My Beauty Bag ✨"}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
