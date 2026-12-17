import React, { useState } from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { useStore } from "../context/StoreContext";

export default function SkinQuizModal() {
  const {
    showQuizModal,
    setShowQuizModal,
    products,
    addToCart,
    setActiveSkinFilter,
    showToast
  } = useStore();

  const [selectedSkin, setSelectedSkin] = useState("Dry");
  const [selectedGoal, setSelectedGoal] = useState("Glass-Skin Glow");

  const recommended = products.filter(
    (p) => p.skinType.includes(selectedSkin) || p.skinType.includes("All")
  ).slice(0, 3);

  const handleApplyToShop = () => {
    setActiveSkinFilter(selectedSkin);
    setShowQuizModal(false);
    showToast(`Filtered store for ${selectedSkin} Skin!`, "🪄");
  };

  return (
    <Modal show={showQuizModal} onHide={() => setShowQuizModal(false)} size="lg" centered>
      <Modal.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Modal.Title className="brand-serif fw-bold">
          🪄 BlushBerry Glow Routine Matcher
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4 magic-view-switch">
        <div className="mb-3">
          <label className="fw-bold small mb-2 d-block">
            1. What is your skin type?
          </label>
          <div className="d-flex flex-wrap gap-2">
            {["Dry", "Oily", "Combination", "Sensitive", "Dull"].map((skin) => (
              <Button
                key={skin}
                size="sm"
                className={`btn-soft-pink px-3 ${selectedSkin === skin ? "active" : ""}`}
                onClick={() => setSelectedSkin(skin)}
              >
                {skin} Skin
              </Button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="fw-bold small mb-2 d-block">
            2. Pick your primary beauty goal:
          </label>
          <div className="d-flex flex-wrap gap-2">
            {["Glass-Skin Glow", "Soft Everyday Glam", "Hydration & Barrier", "Party Shimmer"].map(
              (goal) => (
                <Button
                  key={goal}
                  size="sm"
                  className={`btn-soft-pink px-3 ${selectedGoal === goal ? "active" : ""}`}
                  onClick={() => setSelectedGoal(goal)}
                >
                  {goal}
                </Button>
              )
            )}
          </div>
        </div>

        <div
          className="p-3 rounded-4 mb-3 magic-view-switch"
          key={`${selectedSkin}-${selectedGoal}`}
          style={{ backgroundColor: "#fff0f5" }}
        >
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0">
              ✨ Custom Routine for {selectedSkin} Skin ({selectedGoal})
            </h6>
            <Badge bg="danger">Top 3 Matches</Badge>
          </div>

          <div className="row g-3">
            {recommended.map((item) => (
              <div key={item.id} className="col-md-4">
                <div className="bg-white p-2 rounded-3 border h-100 d-flex flex-column">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-100 rounded-2 object-fit-cover mb-2"
                    style={{ height: "110px" }}
                  />
                  <div className="fw-bold small">{item.name}</div>
                  <small className="text-muted mb-2">{item.category}</small>
                  <Button
                    size="sm"
                    className="btn-berry mt-auto"
                    onClick={() => addToCart(item)}
                  >
                    + Add (₹{item.price})
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-end">
          <Button className="btn-berry" onClick={handleApplyToShop}>
            Show All {selectedSkin} Skin Products in Store →
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
