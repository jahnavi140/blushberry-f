import React from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { HERO_BANNER_IMG, HERO_SERUM_IMG, HERO_CREAM_IMG } from "../assets/beautyImages";

export default function HeroBanner({ onExploreClick }) {
  const {
    setShowSpinModal,
    setShowQuizModal,
    setShowAuthModal,
    currentUser,
    berryPoints
  } = useStore();

  return (
    <Container className="my-4">
      <div className="hero-section p-4 p-md-5">
        {/* Floating ambient sparkles that appear & pulse softly */}
        <span className="magic-sparkle" style={{ top: "14%", left: "46%", animationDelay: "0s" }}>✨</span>
        <span className="magic-sparkle" style={{ top: "72%", left: "42%", animationDelay: "1.4s" }}>🌸</span>
        <span className="magic-sparkle" style={{ top: "18%", right: "10%", animationDelay: "2.2s" }}>💖</span>

        <Row className="align-items-center g-4">
          <Col lg={6}>
            <Badge
              bg="light"
              text="danger"
              className="border border-danger-subtle rounded-pill px-3 py-2 mb-3 fw-semibold"
            >
              🌸 100% Cruelty-Free &amp; Organic Botanicals
            </Badge>
            <h1 className="display-5 display-md-4 fw-bold mb-3" style={{ lineHeight: 1.12 }}>
              {currentUser ? `Hey ${currentUser.name.split(" ")[0]}, ` : ""}
              Beauty, Cosmetics <br />
              <span style={{ color: "#ff4d8d" }}>&amp; Dewy Serums</span>
            </h1>
            <p className="lead text-muted mb-4" style={{ fontSize: "1.02rem" }}>
              Discover 15+ dreamy lip tints, glass-skin rose serums, and velvet blushes crafted for your everyday glow. Earn <strong>Berry Bonus Points</strong> on every glam haul!
            </p>

            <div className="d-flex flex-wrap gap-2 gap-sm-3 mb-4">
              <Button className="btn-berry px-4 py-2" onClick={onExploreClick}>
                Explore Collection ✨
              </Button>
              <Button
                className="btn-soft-pink px-4 py-2"
                onClick={() => setShowQuizModal(true)}
              >
                Find Your Shade 🪄
              </Button>
              {!currentUser && (
                <Button
                  variant="outline-danger"
                  className="rounded-pill px-4 py-2 fw-semibold"
                  onClick={() => setShowAuthModal(true)}
                >
                  Join &amp; Get +100 Pts 🍓
                </Button>
              )}
            </div>

            <div className="d-flex flex-wrap gap-3 gap-sm-4 pt-2">
              <div>
                <h4 className="fw-bold mb-0" style={{ color: "#c9184a" }}>4.9 ★</h4>
                <small className="text-muted">12k+ Happy Glow Girls</small>
              </div>
              <div className="vr opacity-25" />
              <div>
                <h4 className="fw-bold mb-0" style={{ color: "#c9184a" }}>15+</h4>
                <small className="text-muted">Clean Beauty Essentials</small>
              </div>
              <div className="vr opacity-25" />
              <div>
                <h4 className="fw-bold mb-0" style={{ color: "#c9184a" }}>{berryPoints} Pts</h4>
                <small className="text-muted">Your Bonus Balance</small>
              </div>
            </div>
          </Col>

          <Col lg={6} className="text-center position-relative">
            <img
              src={HERO_BANNER_IMG}
              alt="BlushBerry Cosmetics Collection"
              className="hero-circle-frame"
            />

            <div
              className="hero-floating-card p-2 px-3 d-none d-sm-flex align-items-center gap-2 position-absolute"
              style={{ top: "10%", left: "4%", cursor: "pointer" }}
              onClick={() => setShowSpinModal(true)}
            >
              <img
                src={HERO_SERUM_IMG}
                alt="Serum"
                width="44"
                height="44"
                className="rounded-circle object-fit-cover"
              />
              <div className="text-start">
                <div className="fw-bold small text-danger">Spin &amp; Win Bonus!</div>
                <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                  Tap for up to 250 Pts 🎡
                </div>
              </div>
            </div>

            <div
              className="hero-floating-card p-2 px-3 d-none d-sm-flex align-items-center gap-2 position-absolute"
              style={{ bottom: "8%", right: "4%" }}
            >
              <img
                src={HERO_CREAM_IMG}
                alt="Cream"
                width="44"
                height="44"
                className="rounded-circle object-fit-cover"
              />
              <div className="text-start">
                <div className="fw-bold small">Free Gift Unlocked</div>
                <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                  On orders above ₹999 🎁
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
}
