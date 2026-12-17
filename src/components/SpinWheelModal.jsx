import React, { useState } from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { SPIN_REWARDS } from "../data/productsData";

export default function SpinWheelModal() {
  const {
    showSpinModal,
    setShowSpinModal,
    hasSpunWheel,
    claimSpinReward
  } = useStore();

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonReward, setWonReward] = useState(null);

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const chosenIndex = Math.floor(Math.random() * SPIN_REWARDS.length);
    const sliceDeg = 360 / SPIN_REWARDS.length;
    const extraSpins = 360 * 5;
    const targetRotation =
      rotation + extraSpins + (360 - chosenIndex * sliceDeg - sliceDeg / 2);

    setRotation(targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = SPIN_REWARDS[chosenIndex];
      setWonReward(prize);
      claimSpinReward(prize);
    }, 4100);
  };

  return (
    <Modal show={showSpinModal} onHide={() => setShowSpinModal(false)} centered>
      <Modal.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Modal.Title className="brand-serif fw-bold">
          🎡 BlushBerry Bonus Spin Wheel
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center p-4 magic-view-switch">
        <p className="text-muted small mb-4">
          Spin the wheel to unlock instant discount coupons or bonus Berry Points!
        </p>

        <div className="wheel-container mb-4">
          <div className="wheel-pointer" />
          <div
            className="wheel-disc d-flex align-items-center justify-content-center"
            style={{
              transform: `rotate(${rotation}deg)`,
              background:
                "conic-gradient(#ff758f 0deg 60deg, #ffb3c1 60deg 120deg, #ff4d6d 120deg 180deg, #ff8fa3 180deg 240deg, #c9184a 240deg 300deg, #ffccd5 300deg 360deg)"
            }}
          >
            {SPIN_REWARDS.map((item, idx) => {
              const angle = idx * 60 + 30;
              return (
                <div
                  key={item.label}
                  className="position-absolute fw-bold text-white"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-80px)`,
                    fontSize: "0.78rem",
                    textShadow: "0 1px 3px rgba(0,0,0,0.45)"
                  }}
                >
                  {item.label}
                </div>
              );
            })}
            <div
              className="rounded-circle bg-white fw-bold d-flex align-items-center justify-content-center shadow"
              style={{ width: 64, height: 64, color: "#c9184a", zIndex: 2 }}
            >
              GLOW
            </div>
          </div>
        </div>

        {wonReward ? (
          <div className="p-3 rounded-4 mb-3 magic-view-switch" style={{ backgroundColor: "#fff0f5" }}>
            <h5 className="fw-bold text-danger mb-1">
              🎉 You Won: {wonReward.label}!
            </h5>
            <small className="text-muted">
              {wonReward.code
                ? `Coupon ${wonReward.code} is already applied to your bag!`
                : `${wonReward.points} Berry Points have been added to your wallet!`}
            </small>
          </div>
        ) : (
          <Button
            className="btn-berry px-5 py-2"
            onClick={handleSpin}
            disabled={isSpinning}
          >
            {isSpinning
              ? "Spinning... ✨"
              : hasSpunWheel
              ? "Spin Again for Fun 🎀"
              : "Spin Now & Win! 🎁"}
          </Button>
        )}

        <div className="mt-3">
          <Badge bg="light" text="dark" className="border">
            Tip: Redeem points at checkout for instant ₹ OFF!
          </Badge>
        </div>
      </Modal.Body>
    </Modal>
  );
}
