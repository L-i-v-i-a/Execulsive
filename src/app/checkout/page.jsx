"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HomeNavbar from "../components/HomeNavbar";
import Footer from "../components/Footer";

/**
 * The CheckoutPage component handles the user's checkout process,
 * including selecting an address, adding a new one, and confirming the order.
 * It also prepares the data to be sent to the payment page.
 */
const CheckoutPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [checkoutId, setCheckoutId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkoutResult, setCheckoutResult] = useState(null);
  const router = useRouter();

  // Helper function to get the JWT token from local storage
  const getToken = () => localStorage.getItem("token");

  /**
   * Fetches all addresses for the logged-in user.
   */
  const fetchAddresses = async () => {
    try {
      const response = await fetch("https://customer-behaviour-app.onrender.com/address", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await response.json();
      setAddresses(Array.isArray(data.addresses) ? data.addresses : []);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };

  /**
   * Adds a new address for the user.
   */
  const handleAddAddress = async () => {
    try {
      const response = await fetch("https://customer-behaviour-app.onrender.com/address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ address: newAddress, contact_details: contactEmail }),
      });
      if (!response.ok) throw new Error("Failed to add address");
      setNewAddress("");
      setContactEmail("");
      fetchAddresses();
    } catch (error) {
      console.error("Error adding address:", error);
    }
  };

  /**
   * Initiates the checkout process, creating a checkout history entry.
   */
  const handleCheckout = async () => {
    try {
      const response = await fetch("https://customer-behaviour-app.onrender.com/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          address_id: selectedAddressId,
          contact_details: { phone, email },
        }),
      });
      if (!response.ok) throw new Error("Checkout failed");

      const result = await response.json();
      setCheckoutId(result.checkout_id);

      const historyRes = await fetch("https://customer-behaviour-app.onrender.com/checkout", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const historyData = await historyRes.json();
      const matchingCheckout = historyData.checkout_history?.find(
        (item) => item.checkout_id === result.checkout_id
      );
      setCheckoutResult(matchingCheckout || null);
    } catch (error) {
      console.error("Error during checkout:", error);
    }
  };

  /**
   * Confirms the order and navigates to the payment page with the order_id.
   * This function has been updated to correctly get and pass the order_id.
   */
  const handleConfirmOrder = async () => {
    try {
      const response = await fetch("https://customer-behaviour-app.onrender.com/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ checkout_id: checkoutId }),
      });

      if (!response.ok) {
        throw new Error("Order confirmation failed");
      }

      // Get the order_id from the response
      const result = await response.json();
      const orderId = result.order_id;
      
      // Navigate to the payment page, passing the order_id as a query parameter
      if (orderId) {
        router.push(`/payment?order_id=${orderId}`);
      } else {
        throw new Error("Order ID was not returned from the server.");
      }
    } catch (error) {
      console.error("Error confirming order:", error);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  return (
    <>
      <HomeNavbar />
      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div>
          <h1 className="text-3xl font-bold mb-6">Checkout</h1>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Select Address</h2>
            {addresses.length === 0 ? (
              <p className="text-gray-500">No addresses available.</p>
            ) : (
              <ul className="space-y-3">
                {addresses.map((addr) => (
                  <li key={addr.address_id}>
                    <label className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="address"
                        value={addr.address_id}
                        checked={selectedAddressId === addr.address_id}
                        onChange={() => setSelectedAddressId(addr.address_id)}
                        className="accent-purple-600"
                      />
                      <span className="text-gray-700">
                        {addr.address} ({addr.contact_details})
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-6">
            <h2 className="text-lg font-semibold mb-3">Add New Address</h2>
            <input
              type="text"
              placeholder="Address"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="email"
              placeholder="Contact Email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />
            <button onClick={handleAddAddress} className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
              Add Address
            </button>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-3">Contact Info</h2>
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="sticky top-4">
          <div className="bg-white shadow-lg rounded-lg p-6 border">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            {checkoutResult ? (
              <div className="space-y-3">
                <p className="text-gray-700">
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(checkoutResult.checkout_date).toLocaleString()}
                </p>

                <ul className="divide-y divide-gray-200">
                  {checkoutResult.items.map((item, idx) => (
                    <li key={idx} className="py-2">
                      <p className="font-medium">{item.product_title}</p>
                      <p className="text-sm text-gray-600">
                        {item.quantity} × ₦{item.price_per_unit.toLocaleString()} = ₦{item.total_price.toLocaleString()}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="text-gray-700">
                  <span className="font-medium">Delivery Fee:</span> ₦{checkoutResult.delivery_fee}
                </p>

                <p className="text-gray-900 font-bold text-lg">
                  Total: ₦{checkoutResult.total_amount.toLocaleString()}
                </p>

                <button onClick={handleConfirmOrder} className="w-full mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700">
                  Confirm Order
                </button>
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                disabled={!selectedAddressId || !phone || !email}
                className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:opacity-50"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutPage;
