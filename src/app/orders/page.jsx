"use client";
import React, { useEffect, useState } from "react";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Unauthorized: Token not found.");
          setLoading(false);
          return;
        }

        const res = await fetch("https://customer-behaviour-app.onrender.com/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch orders.");
        }

        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || "An error occurred while fetching orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadgeColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  if (loading)
    return <div className="p-6 text-center text-gray-600">Loading orders...</div>;
  if (error)
    return <div className="p-6 text-red-500 text-center">{error}</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">No orders found.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              {/* Order Meta */}
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="text-sm text-gray-500">
                    Order Date: {new Date(order.order_date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500">Order ID: {order._id}</p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold ${getStatusBadgeColor(
                    order.status
                  )}`}
                >
                  {order.status ? order.status.toUpperCase() : "UNKNOWN"}
                </span>
              </div>

              {/* Items */}
              <ul className="divide-y divide-gray-200 mb-4">
                {order.items.map((item, index) => (
                  <li key={index} className="py-2 flex justify-between text-sm">
                    <div>
                      {item.quantity} x <strong>{item.product_title}</strong>
                    </div>
                    <div>₦{item.total_price.toLocaleString()}</div>
                  </li>
                ))}
              </ul>

              {/* Fee + Total */}
              <div className="flex justify-between text-sm font-medium">
                <span>Delivery Fee:</span>
                <span>₦{order.delivery_fee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-lg mt-1">
                <span>Total:</span>
                <span>₦{order.total_amount.toLocaleString()}</span>
              </div>

              {/* Payment */}
              <p className="mt-2 text-sm text-gray-600">
                Payment Status:{" "}
                <span
                  className={`font-semibold ${
                    order.payment_status?.toLowerCase() === "unpaid"
                      ? "text-red-500"
                      : "text-green-600"
                  }`}
                >
                  {order.payment_status?.toUpperCase()}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
