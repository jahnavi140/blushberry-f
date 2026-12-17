import React, { useState } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import ProductDetailModal from "./components/ProductDetailModal";
import SpinWheelModal from "./components/SpinWheelModal";
import SkinQuizModal from "./components/SkinQuizModal";
import OrdersModal from "./components/OrdersModal";
import CustomerAuthModal from "./components/CustomerAuthModal";

function StoreLayout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("shop");
  const { toastMsg } = useStore();

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-grow-1">
        <HomePage
          searchQuery={searchQuery}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </main>

      <CartDrawer />
      <CheckoutModal />
      <ProductDetailModal />
      <SpinWheelModal />
      <SkinQuizModal />
      <OrdersModal />
      <CustomerAuthModal />

      {toastMsg && (
        <div className="bb-toast" key={toastMsg.id}>
          <span>{toastMsg.icon}</span>
          <span>{toastMsg.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StoreLayout />
    </StoreProvider>
  );
}
