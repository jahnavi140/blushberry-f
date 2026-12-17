import React, { useState } from "react";
import { Offcanvas, Button, Form, ProgressBar } from "react-bootstrap";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../utils/formatters";

export default function CartDrawer() {
  const {
    cart,
    showCartDrawer,
    setShowCartDrawer,
    updateCartQty,
    removeFromCart,
    subtotal,
    couponDiscount,
    pointsDiscount,
    maxRedeemable,
    shippingFee,
    finalTotal,
    berryPoints,
    redeemPointsUsed,
    setRedeemPointsUsed,
    appliedCoupon,
    applyPromoCode,
    setShowCheckoutModal
  } = useStore();

  const [promoInput, setPromoInput] = useState("");

  const freeGiftThreshold = 999;
  const progressPercent = Math.min(100, Math.round((subtotal / freeGiftThreshold) * 100));
  const unlockedFreeGift = subtotal >= freeGiftThreshold;

  return (
    <Offcanvas
      show={showCartDrawer}
      onHide={() => setShowCartDrawer(false)}
      placement="end"
    >
      <Offcanvas.Header closeButton style={{ backgroundColor: "#fff0f5" }}>
        <Offcanvas.Title className="brand-serif fw-bold">
          🛍️ Your Beauty Bag ({cart.reduce((s, i) => s + i.qty, 0)})
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column">
        <div className="p-3 rounded-4 mb-3" style={{ backgroundColor: "#fff0f5" }}>
          <div className="d-flex justify-content-between small fw-semibold mb-1">
            <span>
              {unlockedFreeGift
                ? "🎁 Free Rose Quartz Mini Serum Unlocked!"
                : `Add ${formatCurrency(freeGiftThreshold - subtotal)} more for a FREE Gift!`}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <ProgressBar
            now={progressPercent}
            variant="danger"
            style={{ height: "8px", borderRadius: "10px" }}
          />
        </div>

        {cart.length === 0 ? (
          <div className="text-center my-auto py-5 magic-view-switch">
            <div className="fs-1 mb-2">💄</div>
            <h5>Your beauty bag is empty!</h5>
            <p className="text-muted small">
              Add lip tints, serums, or blushes to start earning Berry Points.
            </p>
            <Button
              className="btn-berry btn-sm"
              onClick={() => setShowCartDrawer(false)}
            >
              Start Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-grow-1 overflow-auto pe-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center gap-3 p-2 mb-2 rounded-3 border bg-white magic-view-switch"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width="62"
                    height="62"
                    className="rounded-3 object-fit-cover"
                  />
                  <div className="flex-grow-1">
                    <div className="fw-bold small">{item.name}</div>
                    <small className="text-muted">{item.shadeName}</small>
                    <div className="fw-bold text-danger small mt-1">
                      {formatCurrency(item.price * item.qty)}
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="rounded-circle px-2 py-0"
                      onClick={() => updateCartQty(item.id, -1)}
                    >
                      -
                    </Button>
                    <span className="fw-bold px-1">{item.qty}</span>
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="rounded-circle px-2 py-0"
                      onClick={() => updateCartQty(item.id, 1)}
                    >
                      +
                    </Button>
                    <Button
                      size="sm"
                      variant="link"
                      className="text-danger text-decoration-none p-1"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✕
                    </Button>
                  </div>
                </div>
              ))}

              {unlockedFreeGift && (
                <div className="d-flex align-items-center gap-2 p-2 mb-2 rounded-3 border border-success bg-success-subtle magic-view-switch">
                  <span className="fs-4">🎁</span>
                  <div className="small">
                    <strong>FREE Mini Rose Quartz Serum</strong>
                    <div className="text-success fw-semibold">Worth ₹399 • Added Automatically!</div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-top pt-3 mt-2">
              <Form
                className="d-flex gap-2 mb-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  applyPromoCode(promoInput);
                }}
              >
                <Form.Control
                  size="sm"
                  placeholder="Promo code (FIRSTGLOW / PINK10)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <Button type="submit" size="sm" className="btn-soft-pink px-3">
                  Apply
                </Button>
              </Form>

              {appliedCoupon && (
                <div className="small text-success fw-semibold mb-2">
                  ✅ Coupon {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF) active!
                </div>
              )}

              {berryPoints > 0 && maxRedeemable > 0 && (
                <Form.Check
                  type="switch"
                  id="redeem-points-switch"
                  className="small fw-semibold mb-3 text-danger"
                  label={`🍓 Redeem ${maxRedeemable} Berry Points (Save ${formatCurrency(maxRedeemable)})`}
                  checked={redeemPointsUsed}
                  onChange={(e) => setRedeemPointsUsed(e.target.checked)}
                />
              )}

              <div className="small mb-3">
                <div className="d-flex justify-content-between text-muted">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="d-flex justify-content-between text-success">
                    <span>Promo Discount</span>
                    <span>-{formatCurrency(couponDiscount)}</span>
                  </div>
                )}
                {pointsDiscount > 0 && (
                  <div className="d-flex justify-content-between text-danger">
                    <span>Berry Points Redeemed</span>
                    <span>-{formatCurrency(pointsDiscount)}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between text-muted">
                  <span>Delivery</span>
                  <span>{shippingFee === 0 ? "FREE ✨" : formatCurrency(shippingFee)}</span>
                </div>
                <div className="d-flex justify-content-between fw-bold fs-5 mt-2 pt-2 border-top">
                  <span>Total Payable</span>
                  <span style={{ color: "#c9184a" }}>{formatCurrency(finalTotal)}</span>
                </div>
              </div>

              <Button
                className="btn-berry w-100 py-2"
                onClick={() => {
                  setShowCartDrawer(false);
                  setShowCheckoutModal(true);
                }}
              >
                Proceed to Payment 💳
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
