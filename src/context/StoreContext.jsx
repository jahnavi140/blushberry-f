import React, { createContext, useContext, useState } from "react";
import { PRODUCTS_DATA } from "../data/productsData";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { generateOrderId } from "../utils/formatters";
import { triggerSparkleConfetti, triggerMiniBurst } from "../motion/animations";

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useLocalStorage("bb_products_v2", PRODUCTS_DATA);
  const [cart, setCart] = useLocalStorage("bb_cart_v2", []);
  const [wishlist, setWishlist] = useLocalStorage("bb_wishlist_v2", [1, 2]);
  const [berryPoints, setBerryPoints] = useLocalStorage("bb_points_v2", 250);
  const [orders, setOrders] = useLocalStorage("bb_orders_v2", []);
  const [currentUser, setCurrentUser] = useLocalStorage("bb_user_v2", null);
  const [registeredUsers, setRegisteredUsers] = useLocalStorage("bb_users_db_v2", []);

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [redeemPointsUsed, setRedeemPointsUsed] = useState(false);
  const [hasSpunWheel, setHasSpunWheel] = useLocalStorage("bb_spun_v2", false);
  const [toastMsg, setToastMsg] = useState(null);
  const [activeSkinFilter, setActiveSkinFilter] = useState("All");

  // Modals & Drawers State
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showSpinModal, setShowSpinModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const showToast = (message, icon = "✨") => {
    setToastMsg({ message, icon, id: Date.now() });
    setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  };

  // Customer Registration & Login (Purely Customer-Facing — Zero Admin Roles/Details)
  const registerCustomer = ({ name, email, phone, skinType, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const exists = registeredUsers.find((u) => u.email === cleanEmail);
    if (exists) {
      return { ok: false, error: "An account with this email already exists. Please Sign In!" };
    }
    const newProfile = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      skinType: skinType || "All",
      password,
      joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    };
    setRegisteredUsers((prev) => [...prev, newProfile]);
    setCurrentUser({
      name: newProfile.name,
      email: newProfile.email,
      phone: newProfile.phone,
      skinType: newProfile.skinType,
      joinedDate: newProfile.joinedDate
    });
    setBerryPoints((prev) => prev + 100);
    triggerSparkleConfetti();
    showToast(`Welcome ${newProfile.name}! +100 Signup Bonus Berry Points 🍓`, "🎉");
    return { ok: true };
  };

  const loginCustomer = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const matched = registeredUsers.find(
      (u) => u.email === cleanEmail && u.password === password
    );
    if (!matched) {
      return { ok: false, error: "Invalid email or password. New here? Create a free account!" };
    }
    setCurrentUser({
      name: matched.name,
      email: matched.email,
      phone: matched.phone,
      skinType: matched.skinType,
      joinedDate: matched.joinedDate
    });
    triggerMiniBurst();
    showToast(`Welcome back, ${matched.name}! ✨`, "💖");
    return { ok: true };
  };

  const logoutCustomer = () => {
    setCurrentUser(null);
    showToast("Signed out safely. See you soon, glow getter!", "👋");
  };

  // Cart Actions
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`Added ${product.name} to your beauty bag!`, "🛍️");
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  // Wishlist Actions
  const toggleWishlist = (product) => {
    const exists = wishlist.includes(product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      showToast("Removed from Wishlist", "💔");
    } else {
      setWishlist((prev) => [...prev, product.id]);
      showToast(`Saved ${product.name} to Wishlist!`, "💖");
    }
  };

  // Customer Reviews Action
  const addProductReview = (productId, userName, rating, comment) => {
    const newReview = {
      id: Date.now(),
      user: userName || currentUser?.name || "Glow Lover",
      rating: Number(rating),
      date: "Just now",
      comment
    };

    setProducts((prev) =>
      prev.map((prod) => {
        if (prod.id !== productId) return prod;
        const updatedReviews = [newReview, ...prod.reviews];
        const newCount = prod.reviewsCount + 1;
        const avgRating = (
          (prod.rating * prod.reviewsCount + Number(rating)) /
          newCount
        ).toFixed(1);
        const updated = {
          ...prod,
          reviews: updatedReviews,
          reviewsCount: newCount,
          rating: Number(avgRating)
        };
        if (selectedProduct && selectedProduct.id === productId) {
          setSelectedProduct(updated);
        }
        return updated;
      })
    );
    setBerryPoints((prev) => prev + 30);
    triggerMiniBurst();
    showToast("Review posted! You earned +30 Berry Points 🌟", "🎉");
  };

  // Coupon & Points Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const couponDiscount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
    : 0;
  const maxRedeemable = Math.min(berryPoints, Math.round(subtotal * 0.3));
  const pointsDiscount = redeemPointsUsed ? maxRedeemable : 0;
  const shippingFee = subtotal >= 999 || subtotal === 0 ? 0 : 60;
  const finalTotal = Math.max(0, subtotal - couponDiscount - pointsDiscount + shippingFee);
  const pointsEarnedThisOrder = Math.round(finalTotal * 0.1);

  const applyPromoCode = (codeInput) => {
    const clean = codeInput.trim().toUpperCase();
    const validCodes = {
      BERRY15: { code: "BERRY15", discountPercent: 15 },
      GLOW20: { code: "GLOW20", discountPercent: 20 },
      PINK10: { code: "PINK10", discountPercent: 10 },
      FIRSTGLOW: { code: "FIRSTGLOW", discountPercent: 25 }
    };
    if (validCodes[clean]) {
      setAppliedCoupon(validCodes[clean]);
      triggerMiniBurst();
      showToast(`Promo ${clean} applied (${validCodes[clean].discountPercent}% OFF)!`, "🎟️");
      return true;
    }
    showToast("Invalid code! Try PINK10, BERRY15, or FIRSTGLOW", "⚠️");
    return false;
  };

  // Spin Wheel Reward Claim
  const claimSpinReward = (reward) => {
    setHasSpunWheel(true);
    triggerSparkleConfetti();
    if (reward.points > 0) {
      setBerryPoints((prev) => prev + reward.points);
      showToast(`Yay! +${reward.points} Bonus Berry Points added!`, "👑");
    } else if (reward.code) {
      setAppliedCoupon({ code: reward.code, discountPercent: reward.discountPercent });
      showToast(`Coupon ${reward.code} (${reward.discountPercent}% OFF) auto-applied!`, "🎁");
    }
  };

  // Complete Payment & Place Order
  const completeOrder = ({ customerName, address, paymentMethod, paymentDetail }) => {
    const newOrder = {
      orderId: generateOrderId(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }),
      items: [...cart],
      totalPaid: finalTotal,
      paymentMethod,
      paymentDetail,
      customerName,
      address,
      pointsEarned: pointsEarnedThisOrder,
      status: "Confirmed & Packing with Love 💖"
    };

    setOrders((prev) => [newOrder, ...prev]);
    setBerryPoints((prev) => prev - pointsDiscount + pointsEarnedThisOrder);
    setCart([]);
    setAppliedCoupon(null);
    setRedeemPointsUsed(false);
    triggerSparkleConfetti();
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        berryPoints,
        orders,
        currentUser,
        registerCustomer,
        loginCustomer,
        logoutCustomer,
        appliedCoupon,
        setAppliedCoupon,
        redeemPointsUsed,
        setRedeemPointsUsed,
        hasSpunWheel,
        toastMsg,
        activeSkinFilter,
        setActiveSkinFilter,
        showCartDrawer,
        setShowCartDrawer,
        showCheckoutModal,
        setShowCheckoutModal,
        showSpinModal,
        setShowSpinModal,
        showQuizModal,
        setShowQuizModal,
        showOrdersModal,
        setShowOrdersModal,
        showAuthModal,
        setShowAuthModal,
        selectedProduct,
        setSelectedProduct,
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        addProductReview,
        subtotal,
        couponDiscount,
        pointsDiscount,
        maxRedeemable,
        shippingFee,
        finalTotal,
        pointsEarnedThisOrder,
        applyPromoCode,
        claimSpinReward,
        completeOrder,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
